# Vercel Deployment Guide

## Prerequisites

1. A Vercel account (free at [vercel.com](https://vercel.com))
2. A PostgreSQL database (recommended options below)
3. Git repository (GitHub, GitLab, or Bitbucket)

## Step 1: Set Up PostgreSQL Database

### Option A: Vercel Postgres (Recommended)
1. Go to your Vercel dashboard
2. Navigate to your project settings
3. Click "Storage" → "Create Database"
4. Select "Postgres"
5. Follow the setup wizard
6. Copy the `DATABASE_URL` from the database settings

### Option B: Supabase (Free)
1. Create an account at [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings → Database
4. Copy the connection string (use "URI" format)
5. Add `?sslmode=require` to the end of the connection string

### Option C: Neon (Free)
1. Create an account at [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string
4. Add `?sslmode=require` to the end

## Step 2: Update Local Environment

1. Update your local `.env` file with your PostgreSQL connection string:
```env
DATABASE_URL="postgresql://user:password@host:port/database?sslmode=require"
```

2. Run the migration to set up your database:
```bash
npx prisma migrate dev --name init
```

3. Generate Prisma Client:
```bash
npx prisma generate
```

4. (Optional) Seed the database:
```bash
npm run seed
```

## Step 3: Push to Git

1. Commit your changes:
```bash
git add .
git commit -m "Switch to PostgreSQL for Vercel deployment"
```

2. Push to your Git repository:
```bash
git push origin main
```

## Step 4: Deploy to Vercel

### Using Vercel CLI (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Follow the prompts:
   - Link to existing project or create new one
   - Add environment variables (especially `DATABASE_URL`)
   - Confirm deployment

### Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New" → "Project"
3. Import your Git repository
4. Configure the project:
   - Framework Preset: Next.js
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `.next`
5. Add environment variables:
   - `DATABASE_URL`: Your PostgreSQL connection string
   - `NODE_ENV`: `production`
6. Click "Deploy"

## Step 5: Run Database Migration on Vercel

After deployment, you need to run the migration on your production database:

1. Go to your Vercel project dashboard
2. Click "Settings" → "Environment Variables"
3. Add `DATABASE_URL` if not already added
4. In your local terminal, run:
```bash
vercel env pull .env.production
```
5. Run the migration:
```bash
DATABASE_URL=$(grep DATABASE_URL .env.production | cut -d '=' -f2) npx prisma migrate deploy
```

Or use the Vercel Postgres dashboard to run migrations automatically.

## Step 6: Verify Deployment

1. Visit your deployed URL (e.g., `https://your-project.vercel.app`)
2. Test the login functionality
3. Create a test student
4. Verify all features work correctly

## Troubleshooting

### Database Connection Errors
- Ensure `DATABASE_URL` is correctly set in Vercel environment variables
- Verify the connection string includes `?sslmode=require`
- Check that your database allows connections from Vercel's IP addresses

### Build Errors
- Ensure all dependencies are in `package.json`
- Check that `prisma generate` runs during build
- Verify the build command is `npm run build`

### Migration Issues
- Use `npx prisma migrate deploy` for production
- Ensure the database schema matches the Prisma schema
- Check that Prisma Client is generated after migration

## Environment Variables

Required for production:
- `DATABASE_URL`: PostgreSQL connection string
- `NODE_ENV`: `production`

Optional:
- `NEXT_PUBLIC_APP_URL`: Your deployed URL (auto-set by Vercel)

## Post-Deployment

1. Set up custom domain (optional)
2. Configure analytics (optional)
3. Set up monitoring (optional)
4. Enable auto-deploys from Git (recommended)

## Local Development After Deployment

To continue local development with PostgreSQL:

1. Keep your local `.env` file with your local PostgreSQL connection
2. Run `npx prisma migrate dev` for local schema changes
3. Test locally before pushing to production
4. Use `npx prisma migrate deploy` for production migrations
