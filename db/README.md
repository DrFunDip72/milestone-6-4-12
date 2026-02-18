# Database Scripts

Run these scripts **in order** in the Supabase SQL Editor:

1. **01_schema.sql** — Creates tables: County, User, Topic, User_Subscription, Article
2. **02_seed.sql** — Inserts sample data (counties, topics, articles)
3. **03_fix-rls-and-county.sql** — Enables Sign Up and County lookups (required)
4. **04_migration-allow-guest.sql** — Only if you ran an older schema before; skip if running fresh setup
