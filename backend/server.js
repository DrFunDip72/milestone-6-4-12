require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { createClient } = require("@supabase/supabase-js");

const app = express();
const PORT = process.env.PORT || 3001;

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("Missing SUPABASE_URL or SUPABASE_ANON_KEY in .env");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

app.use(cors({ origin: true }));
app.use(express.json());

// POST /api/signup
app.post("/api/signup", async (req, res) => {
  try {
    const { firstName, surname, email, password, county } = req.body;
    let countyId = null;
    if (county) {
      const { data: countyRow } = await supabase
        .from("county")
        .select("county_id")
        .eq("county_name", county)
        .maybeSingle();
      countyId = countyRow?.county_id ?? null;
    }
    const name = [firstName, surname].filter(Boolean).join(" ").trim() || null;
    const userId = require("crypto").randomUUID();
    const { error } = await supabase.from("User").insert({
      user_id: userId,
      name,
      email: email?.trim() || null,
      password: password || null,
      county_id: countyId,
    });
    if (error) {
      return res.status(400).json({ error: error.message });
    }
    res.status(201).json({ user_id: userId });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ error: "Sign up failed" });
  }
});

// POST /api/login
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const { data, error } = await supabase
      .from("User")
      .select("user_id, password")
      .eq("email", email?.trim())
      .maybeSingle();
    if (error) {
      return res.status(500).json({ error: error.message });
    }
    if (!data) {
      return res.status(401).json({ error: "No account found with that email." });
    }
    if (password !== (data.password ?? "")) {
      return res.status(401).json({ error: "Incorrect password." });
    }
    res.json({ user_id: data.user_id });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Login failed" });
  }
});

// GET /api/users/:userId
app.get("/api/users/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const { data: user, error: userError } = await supabase
      .from("User")
      .select("user_id, name, email, dob, county_id")
      .eq("user_id", userId)
      .maybeSingle();
    if (userError) {
      return res.status(500).json({ error: userError.message });
    }
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    let countyName = null;
    if (user.county_id) {
      const { data: countyRow } = await supabase
        .from("county")
        .select("county_name")
        .eq("county_id", user.county_id)
        .single();
      countyName = countyRow?.county_name ?? null;
    }
    res.json({ ...user, county_name: countyName });
  } catch (err) {
    console.error("Get profile error:", err);
    res.status(500).json({ error: "Failed to fetch profile" });
  }
});

// PUT /api/users/:userId
app.put("/api/users/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const { name, email, dob, county, password } = req.body;
    let countyId = undefined;
    if (county !== undefined) {
      if (!county) {
        countyId = null;
      } else {
        const { data: countyRow } = await supabase
          .from("county")
          .select("county_id")
          .eq("county_name", county)
          .maybeSingle();
        countyId = countyRow?.county_id ?? null;
      }
    }
    const updates = {
      ...(name !== undefined && { name: name || null }),
      ...(email !== undefined && { email: email || null }),
      ...(dob !== undefined && { dob: dob || null }),
      ...(countyId !== undefined && { county_id: countyId }),
      ...(password !== undefined && password !== "" && { password }),
      updated_at: new Date().toISOString(),
    };
    const { data, error } = await supabase
      .from("User")
      .update(updates)
      .eq("user_id", userId)
      .select()
      .single();
    if (error) {
      return res.status(400).json({ error: error.message });
    }
    res.json(data);
  } catch (err) {
    console.error("Update profile error:", err);
    res.status(500).json({ error: "Failed to update profile" });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
