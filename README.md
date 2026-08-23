# BlogSphere — Full-Stack Editorial Blog

A polished MERN-style blogging platform built for a full-stack project submission. The UI uses a **Charcoal + Cream + Orange** editorial visual system and the app includes authentication, publishing, discovery, engagement, author tools and moderation.

## ⭐ Feature checklist

- Premium responsive editorial homepage
- Featured + trending stories
- Global live search with debounce
- Category and tag filtering
- JWT authentication + bcrypt password hashing
- Protected routes
- Blog create / read / update / delete
- Draft and published workflow
- Owner-only editing and deletion enforced by the backend
- SEO-friendly blog slugs
- Safe slug lookup without MongoDB ObjectId cast errors
- Owner **Edit story** action on blog details
- Likes and saved stories
- Comments and nested replies
- Author profiles and follow system
- Reading history
- Reading time + view counter
- Notifications
- Author dashboard + statistics
- Admin moderation + reports
- Rich writing editor: headings, bold, italic, underline, lists, quotes, links and images
- Cover images + inline image URLs
- Dark mode
- Empty states, loading states and API error/retry states
- Mobile-friendly responsive layout

## Tech stack

**Frontend:** React 18, Vite, React Router, Tailwind CSS, Axios, Lucide React

**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs

## Requirements

- Node.js 18+
- MongoDB local installation or MongoDB Atlas

## 1. Backend setup

```bash
cd backend
copy .env.example .env
npm install
npm run dev
```

Set a strong `JWT_SECRET` in `.env`.

Backend: `http://localhost:5000`

## 2. Frontend setup

Open a second terminal:

```bash
cd frontend
copy .env.example .env
npm install
npm run dev
```

Frontend: `http://localhost:5173`

## Admin access

Create a normal account first. For local development, change that user's `role` in MongoDB from `user` to `admin`, then log out and log in again.

## Important project fixes

- Blog detail routes accept SEO slugs and only use ObjectId queries when the URL value is actually a valid ObjectId.
- Drafts are loaded through an authenticated `/blogs/:id/edit` endpoint and are restricted to the owner/admin.
- The blog detail page displays **Edit story** only to the owner/admin.
- The editor validates headline/content before saving and shows saving/publishing states.
- My Stories includes summary counters, retry handling, edit/delete actions and an empty state.
- Home discovery has API error recovery instead of getting stuck on an infinite loading screen.

## Environment files

Never commit real `.env` files or secrets. Use the included `.env.example` files as templates.

## Submission note

This package is intended as a ready-to-run academic project. Before presenting, start MongoDB, run the backend and frontend, create a demo account, publish 2–3 stories and demonstrate search, filters, edit, delete, likes, comments, saved stories and the dashboard.
