# Utah Nexus

Repository layout: `frontend/` (React app), `backend/` (Express API), `db/` (schema and seed SQL).

## App Summary

Utah residents often receive fragmented, sometimes biased local news from multiple outlets. Utah Nexus solves this by aggregating Utah local news from multiple sources and presenting it in a balanced, easy-to-digest format. The primary user is a Utah resident who wants to stay informed about local issues—housing, the Great Salt Lake, education, air quality, tech growth, and public lands—without wading through conflicting narratives. Utah Nexus provides AI-generated summaries that highlight shared facts across sources, surfaces divergent narratives, and enables side-by-side comparison of coverage from Salt Lake Tribune, Deseret News, KSL, and Utah Policy. The product helps users form their own informed opinions by seeing the full picture.

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 19, Vite 7, TypeScript 5.9, Tailwind CSS, Radix UI, React Router |
| **Backend** | Express (Node.js), talks to Supabase for data |
| **Database** | PostgreSQL (hosted on Supabase) |
| **Authentication** | Email/password stored in User table, session in localStorage |
| **External Services** | Supabase (database only; frontend does not call Supabase directly) |

## Architecture Diagram

```mermaid
flowchart LR
    subgraph Client
        User[User]
        Frontend[React Frontend]
    end

    subgraph Backend
        API[Express API]
    end

    subgraph Supabase
        DB[(PostgreSQL)]
    end

    User -->|HTTPS| Frontend
    Frontend -->|REST/HTTPS| API
    API -->|Supabase client| DB
```

## Prerequisites

- **Node.js** 18+ — [Official installation](https://nodejs.org/)
- **npm** — included with Node.js
- **Supabase account** — [Sign up](https://supabase.com/) (database is hosted; no local PostgreSQL required)

Verify installation:

```bash
node -v   # v18.x or higher
npm -v    # 9.x or higher
```

## Installation and Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/DrFunDip72/milestone-6-4-12.git
   cd milestone-6-4-12
   ```

2. **Create Supabase project** (if not already done)

   - Go to [Supabase Dashboard](https://supabase.com/dashboard)
   - Create a new project
   - Note your project URL and anon (public) key

3. **Create the database**

   - In Supabase Dashboard, go to **SQL Editor**
   - Run the contents of `db/01_schema.sql` (creates tables)
   - Run the contents of `db/02_seed.sql` (populates sample data)
   - Run the contents of `db/03_fix-rls-and-county.sql` (enables Sign Up and County lookups)
   - If you use guest users, run `db/04_migration-allow-guest.sql`

4. **Backend (Express API)**

   ```bash
   cd backend
   npm install
   cp .env.example .env
   ```

   Edit `backend/.env` and set:

   ```
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_ANON_KEY=your_anon_key
   PORT=3001
   ```

5. **Frontend**

   ```bash
   cd frontend
   npm install
   cp .env.example .env
   ```

   Edit `frontend/.env` and set:

   ```
   VITE_API_URL=http://localhost:3001
   ```

   (Use the same port as `PORT` in the backend.)

## Running the Application

Start the **backend** first, then the frontend.

**Terminal 1 — Backend**

```bash
cd backend
npm run dev
```

Backend runs at [http://localhost:3001](http://localhost:3001).

**Terminal 2 — Frontend**

```bash
cd frontend
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Verifying the Vertical Slice

The **Sign Up** and **Profile Save Changes** flow demonstrates the full stack: frontend → backend API → Supabase → UI.

1. Click **Sign Up** in the header.
2. Fill in First Name, Surname, Email, Password, and County; click **Sign Up** — you should be redirected to Profile.
3. **Confirm the database was updated:** In Supabase Dashboard → **Table Editor** → `User`, verify your new row exists.
4. Click **Logout**, then **Login** with your email and password.
5. You should see your Profile with saved data.
6. Edit a field (e.g., Name) and click **Save Changes**.
7. **Verify persistence:** Refresh the page — your changes should still be visible.

This confirms: frontend → backend API → Supabase → return updated value → show in UI → change persists after refresh.

---

## Repo

- **Clone:** `https://github.com/DrFunDip72/milestone-6-4-12.git`
- **README:** [https://github.com/DrFunDip72/milestone-6-4-12/blob/main/README.md](https://github.com/DrFunDip72/milestone-6-4-12/blob/main/README.md)

Add collaborators under **Settings** → **Collaborators** (e.g. invite your team and **taforlauracutler**). **Deliverable:** Share the repo and paste the README link in your submission.
