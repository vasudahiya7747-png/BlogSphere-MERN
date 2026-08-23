# BlogSphere — Atlas + Render + Netlify deployment

## Existing services to reuse

- Frontend: `https://blogsphere-mern.netlify.app`
- Backend: `https://blogsphere-mern-8z77.onrender.com`
- Database: MongoDB Atlas

No new GitHub repository, Render service, or Atlas cluster is required.

## 1. Render environment variables

In the existing `BlogSphere-MERN` service, set:

```env
MONGO_URI=<your MongoDB Atlas connection string>
JWT_SECRET=<your long random secret>
CLIENT_URL=https://blogsphere-mern.netlify.app
```

Render supplies `PORT`; do not hard-code a production port.

Redeploy after saving environment variables.

## 2. Netlify environment variable

In the existing Netlify site, set:

```text
VITE_API_URL=https://blogsphere-mern-8z77.onrender.com/api
```

Then trigger a new deploy.

## 3. GitHub

Commit the project changes to the existing repository. Do not commit `.env`.

## 4. SPA routing

`frontend/public/_redirects` is included so direct routes such as `/register` and `/blog/...` work on Netlify.

## 5. Quick tests

Backend health:
`https://blogsphere-mern-8z77.onrender.com/`

Expected:
```json
{"name":"Full-Stack Blog Application API","status":"ok"}
```

Frontend:
`https://blogsphere-mern.netlify.app`

Registration request should go to:
`https://blogsphere-mern-8z77.onrender.com/api/auth/register`
