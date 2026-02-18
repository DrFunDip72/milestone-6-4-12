# Utah Nexus

Repository layout: `frontend/` (React app), `backend/` (Supabase), `db/` (schema and seed SQL).

## App Summary

Utah residents often receive fragmented, sometimes biased local news from multiple outlets. Utah Nexus solves this by aggregating Utah local news from multiple sources and presenting it in a balanced, easy-to-digest format. The primary user is a Utah resident who wants to stay informed about local issues—housing, the Great Salt Lake, education, air quality, tech growth, and public lands—without wading through conflicting narratives. Utah Nexus provides AI-generated summaries that highlight shared facts across sources, surfaces divergent narratives, and enables side-by-side comparison of coverage from Salt Lake Tribune, Deseret News, KSL, and Utah Policy. The product helps users form their own informed opinions by seeing the full picture.

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 19, Vite 7, TypeScript 5.9, Tailwind CSS, Radix UI, React Router |
| **Backend** | Supabase (PostgREST API) |
| **Database** | PostgreSQL (hosted on Supabase) |
| **Authentication** | Email/password stored in User table, session in localStorage |
| **External Services** | Supabase |

## Architecture Diagram

```mermaid
flowchart LR
    subgraph Client
        User[User]
        Frontend[React Frontend]
    end
    
    subgraph Supabase
        API[PostgREST API]
        DB[(PostgreSQL)]
    end
    
    User -->|HTTPS| Frontend
    Frontend -->|REST/HTTPS| API
    API -->|SQL| DB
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
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
   cd YOUR_REPO
   ```

   Replace with your team’s repo URL.

2. **Install dependencies**

   ```bash
   cd frontend
   npm install
   ```

3. **Create Supabase project** (if not already done)

   - Go to [Supabase Dashboard](https://supabase.com/dashboard)
   - Create a new project
   - Note your project URL and anon (public) key

4. **Configure environment variables**

   ```bash
   cd frontend
   cp .env.example .env
   ```

   Edit `frontend/.env` and set:

   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your_anon_key
   ```

5. **Create the database**

   - In Supabase Dashboard, go to **SQL Editor**
   - Run the contents of `db/01_schema.sql` (creates tables)
   - Run the contents of `db/02_seed.sql` (populates sample data)
   - Run the contents of `db/03_fix-rls-and-county.sql` (enables Sign Up and County lookups)

## Running the Application

Start the frontend (Supabase serves as the backend; no separate server to run):

```bash
cd frontend
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Verifying the Vertical Slice

The **Sign Up** and **Profile Save Changes** flow demonstrates the full backend: frontend connects to the backend (Supabase), updates the database, and reflects changes in the UI.

1. Click **Sign Up** in the header.
2. Fill in First Name, Surname, Email, Password, and County; click **Sign Up** — you should be redirected to Profile.
3. **Confirm the database was updated:** In Supabase Dashboard → **Table Editor** → `User`, verify your new row exists.
4. Click **Logout**, then **Login** with your email and password.
5. You should see your Profile with saved data.
6. Edit a field (e.g., Name) and click **Save Changes**.
7. **Verify persistence:** Refresh the page — your changes should still be visible.

This confirms: connect to backend → update database → return updated value → show updated value in UI → change persists after refresh.

---

## Pushing to a new GitHub repo

1. Create a new repository on GitHub (e.g. **utah-nexus** or **401-Milestone-6**). Do not add a README, .gitignore, or license (the project already has them).
2. Add collaborators: **Settings → Collaborators → Add people** (invite your team and **taforlauracutler**).
3. From your project root (the folder containing `frontend/`, `backend/`, and `db/`):

   **If you already have a git repo** (e.g. from this project):

   ```bash
   git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git add .
   git status
   git commit -m "Backend foundation: db, Sign Up, Profile, README"
   git push -u origin main
   ```

   **If you do not have git yet:**

   ```bash
   git init
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git add .
   git commit -m "Backend foundation: db, Sign Up, Profile, README"
   git branch -M main
   git push -u origin main
   ```

   Replace `YOUR_USERNAME/YOUR_REPO` with your GitHub username and repo name.
4. **Deliverable:** Share the repo with **taforlauracutler** and paste the link to this README in your submission (e.g. `https://github.com/YourOrg/your-repo/blob/main/README.md`).
