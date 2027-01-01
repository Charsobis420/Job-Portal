# JobHook Frontend (React + TypeScript)

Web application for the **JobHook** job portal built with **React 18**, **TypeScript**, **Redux Toolkit**, **Mantine UI v7**, **Tailwind CSS**, and **Axios**.

Companion backend: [JobPortal-Backend](https://github.com/Charsobis420/JobPortal-Backend).

## Features

- **Authentication**: Sign up (Applicant / Employer), JWT login with expiration checks, and OTP-based password reset with single-use reset token verification.
- **Applicants**: Browse, filter, and sort active jobs; bookmark jobs; apply with PDF resume upload (validated, max 2 MB); track Applied, Saved, Offered, and Interviewing jobs with scheduled interview times.
- **Employers**: Post, edit, save drafts, and close jobs with a rich-text editor (sanitized via DOMPurify); review applicants and PDF resumes; schedule interviews; send offers or rejections; browse talent profiles.
- **Notifications**: Unread notification badge and click-to-navigate menu synced with backend actions.
- **Role-Based Routing**: Protected routes enforce authentication, JWT expiry, and account roles with a dedicated `/unauthorized` page.

## Environment Variables

Copy `.env.example` to `.env.local` and set:

```env
REACT_APP_API_URL=http://localhost:8080
```

For production deployments (e.g., Vercel / Netlify / Render Static Site), set `REACT_APP_API_URL` to your deployed backend URL (without a trailing slash).

## Local Development

```bash
npm install
npm start
```

## Production Build

```bash
npm run build
```

## Security Highlights

- Backend URL is configured via `REACT_APP_API_URL` (no hardcoded environment drift).
- Job descriptions are sanitized with `DOMPurify`.
- External user-provided URLs are validated to allow only `http:` / `https:` schemes.
- JWT expiration is validated client-side on protected routes and cleared automatically on `401` responses.
- Resume uploads enforce `application/pdf` and a 2 MB size cap.
