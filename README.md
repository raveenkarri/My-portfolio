# Portfolio Builder (Full-Stack SaaS)

A full-stack portfolio builder built with Next.js App Router, MongoDB, JWT auth, Multer image uploads (local or Cloudinary), Tailwind CSS, and Framer Motion.

## Tech Stack

- Next.js 16 (App Router + API routes)
- React 19 (JavaScript)
- MongoDB + Mongoose
- JWT + HTTP-only cookies
- Multer for uploads (local disk fallback + optional Cloudinary)
- Tailwind CSS v4
- Framer Motion
- Zod validation
- React Hot Toast notifications

## Features

- User registration, login, and logout
- Bcrypt password hashing
- Secure JWT cookie auth
- Protected dashboard route (`/dashboard`)
- Per-user portfolio CRUD
- Unique public URL (`/portfolio/[username]`)
- Image uploads for profile and projects
- Theme customization (background/text/accent/font)
- Responsive SaaS-style dashboard UI
- Public portfolio SEO metadata
- Skeleton loading states and error handling

## Project Structure

```txt
src/
  app/
    dashboard/
    login/
    register/
    portfolio/[username]/
  components/
    auth/
    dashboard/
    landing/
    portfolio/
    providers/
    ui/
  lib/
    api/auth/
  models/
  pages/api/
    auth/
    portfolio/
    upload.js
public/uploads/
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
cp .env.example .env.local
```

3. Update environment values in `.env.local`:

- `MONGODB_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN` (optional)
- `CLOUDINARY_CLOUD_NAME` (optional)
- `CLOUDINARY_API_KEY` (optional)
- `CLOUDINARY_API_SECRET` (optional)
- `CLOUDINARY_UPLOAD_FOLDER` (optional)

4. Run development server:

```bash
npm run dev
```

5. Open `http://localhost:3000`

## Testing

Run API test suite:

```bash
npm test
```

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/portfolio/me`
- `PUT /api/portfolio/me`
- `GET /api/portfolio/[username]`
- `POST /api/upload`

## Notes

- If Cloudinary env vars are set, uploads are stored in Cloudinary.
- If Cloudinary env vars are not set, uploads are stored locally under `public/uploads`.
- Max upload size is 2MB.
- Allowed image types: JPG, JPEG, PNG, WEBP.
- For production, use a strong `JWT_SECRET` and a managed MongoDB deployment.

