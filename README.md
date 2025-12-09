# Service Reviews Project

A Nuxt 4 application for creating services and managing user reviews, powered by Supabase.

## Features

- ✅ Create and manage services
- ✅ Edit existing services
- ✅ Upload and display service images
- ✅ Submit reviews with star ratings (1-5)
- ✅ Upload multiple images per review
- ✅ View service details with all reviews
- ✅ Average rating calculation
- ✅ Responsive design with Tailwind CSS
- ✅ Real-time data with Supabase

## Setup

### 1. Install Dependencies

```bash
yarn install
# or
npm install
```

### 2. Set Up Supabase

1. Create a new project at [Supabase](https://app.supabase.com)
2. Go to Project Settings > API to get your credentials
3. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
4. Add your Supabase credentials to `.env`:
   ```
   NUXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NUXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

### 3. Set Up Database

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Run the SQL script from `supabase/schema.sql` to create the necessary tables and policies
4. Run the migration script from `supabase/migration_add_image.sql` to add the image_url column to services
5. Run the migration script from `supabase/migration_add_review_image.sql` to add the image_urls column to reviews
6. Run the migration script from `supabase/migration_add_storage_policies.sql` to set up storage bucket policies (after creating the bucket in step 4)

The schema includes:
- `services` table - stores service information with optional image
- `reviews` table - stores reviews with ratings and multiple images (JSON array)
- Row Level Security (RLS) policies for public access
- Indexes for optimized queries
- Automatic timestamp updates

### 4. Set Up Supabase Storage (for Images)

1. Go to Storage in your Supabase dashboard
2. Click "Create a new bucket"
3. Name it `service-images`
4. Make it **Public** (so images can be accessed via URL)
5. Click "Create bucket"
6. **Important:** Run the migration script from `supabase/migration_add_storage_policies.sql` in the SQL Editor to set up the necessary storage policies for uploads

**Note:** The same bucket is used for both service images and review images. They are stored in separate folders (`services/` and `reviews/`).

### 5. Run Development Server

```bash
yarn dev
# or
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your application.

## Deployment to Vercel

### Prerequisites
- A GitHub, GitLab, or Bitbucket account
- Your code pushed to a repository
- A Vercel account (sign up at [vercel.com](https://vercel.com))

### Steps to Deploy

1. **Push your code to a Git repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repository-url>
   git push -u origin main
   ```

2. **Import your project to Vercel**
   - Go to [vercel.com](https://vercel.com) and sign in
   - Click "Add New Project"
   - Import your Git repository
   - Vercel will auto-detect Nuxt.js

3. **Configure Environment Variables**
   - In the project settings, go to "Environment Variables"
   - Add the following variables:
     - `NUXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
     - `NUXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key
   - Make sure to add them for **Production**, **Preview**, and **Development** environments

4. **Deploy**
   - Click "Deploy"
   - Vercel will build and deploy your app automatically
   - Your app will be live at `https://your-project-name.vercel.app`

### Automatic Deployments
- Every push to `main` branch will trigger a production deployment
- Pull requests will create preview deployments
- You can also deploy manually from the Vercel dashboard

### Important Notes
- Make sure your Supabase project allows connections from your Vercel domain
- The storage bucket policies you set up will work with the deployed app
- Environment variables are encrypted and secure in Vercel

## Project Structure

```
app/
├── assets/
│   └── css/
│       └── tailwind.css      # Tailwind CSS configuration
├── components/
│   ├── ReviewCard.vue        # Review display component
│   ├── ReviewForm.vue        # Review submission form
│   ├── ServiceCard.vue        # Service card component
│   └── ServiceForm.vue        # Service creation form
├── composables/
│   ├── useReviews.ts         # Review data management
│   ├── useServices.ts        # Service data management
│   └── useSupabase.ts        # Supabase client
├── layouts/
│   └── default.vue           # Default layout with navigation
├── pages/
│   ├── index.vue             # Home page (services list)
│   └── services/
│       ├── create.vue        # Create service page
│       └── [id].vue          # Service detail page
├── types/
│   └── index.ts              # TypeScript interfaces
└── app.vue                   # Root component

supabase/
└── schema.sql                # Database schema
```

## Database Schema

### Services Table
- `id` (UUID, Primary Key)
- `name` (VARCHAR, Required)
- `description` (TEXT, Required)
- `category` (VARCHAR, Optional)
- `image_url` (TEXT, Optional) - URL to service image stored in Supabase Storage
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### Reviews Table
- `id` (UUID, Primary Key)
- `service_id` (UUID, Foreign Key to services)
- `author` (VARCHAR, Required)
- `rating` (INTEGER, 1-5, Required)
- `comment` (TEXT, Required)
- `image_urls` (JSONB, Optional) - Array of image URLs stored in Supabase Storage
- `created_at` (TIMESTAMP)

## Technologies

- **Nuxt 4** - Vue.js framework
- **Supabase** - Backend as a Service (Database)
- **Tailwind CSS** - Utility-first CSS framework
- **TypeScript** - Type safety
- **Vue 3** - Progressive JavaScript framework

## License

MIT
