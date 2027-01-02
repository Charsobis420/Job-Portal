# JobHook Frontend (React + TypeScript)

Web application for the **JobHook** job portal built with **React 18**, **TypeScript**, **Redux Toolkit**, **Mantine UI v7**, **Tailwind CSS**, and **Axios**.

Companion backend API: [JobPortal-Backend](https://github.com/Charsobis420/JobPortal-Backend)  
**Live Frontend:** [`https://job-portal-smoky-delta-12.vercel.app`](https://job-portal-smoky-delta-12.vercel.app)  
Live API Health Check: [`https://jobportal-backend-x7cl.onrender.com/health`](https://jobportal-backend-x7cl.onrender.com/health) *(Render free tier may take ~50s to wake up on the first request)*

---

## Try It Online (Demo Accounts)

Use these **public sandbox accounts** to explore both roles right away:

| Role | Name | Email | Password |
|---|---|---|---|
| **Employer** | Alex Morgan | `demo.employer@jobhook.demo` | `Demo@1234` |
| **Applicant** | Sam Taylor | `demo.applicant@jobhook.demo` | `Demo@1234` |

> **Note:** These are shared public test accounts on a sandbox database—please do **not** upload real personal resumes or sensitive information. Forgot-password OTP emails require real email addresses and are not delivered to `.demo` addresses.

### Step-by-Step Test Walkthrough

#### Option A — Test as an **Applicant** (`demo.applicant@jobhook.demo` / `Demo@1234`)
1. Open the app → click **Login** and sign in with `demo.applicant@jobhook.demo` / `Demo@1234`.
2. Notice the role-aware navbar (**Find Jobs**, **Find Talent**, **Job History** — employer routes are hidden and `/post-job/0` redirects to **Access Denied**).
3. Check the **notification bell** for unread **Interview Scheduled** alerts.
4. Click **Find Jobs** → filter by *Job Title*, *Location*, *Experience*, *Job Type*, or *Salary*, and sort by *Salary (High to Low)*.
5. Click **View Job** on any listing → bookmark it or click **Apply** (PDF resume, max 2 MB) to submit an application.
6. Click **Job History** → inspect **Applied**, **Saved**, **Offered**, and **In Progress** (with scheduled interview date/time).
7. Click your name in the top-right → **Profile** to view or edit skills, experience, certifications, and avatar.

#### Option B — Test as an **Employer** (`demo.employer@jobhook.demo` / `Demo@1234`)
1. Log out → click **Login** and sign in with `demo.employer@jobhook.demo` / `Demo@1234`.
2. Notice the role-aware navbar (**Find Jobs**, **Find Talent**, **Post Job**, **Posted Jobs** — `/job-history` redirects to **Access Denied**).
3. Click **Post Job** → fill out the form and click **Publish Job** (or **Save as Draft**).
4. Click **Posted Jobs** → browse **Active**, **Drafts**, and **Closed** jobs.
5. Select **`Full Stack Demo Engineer`** → open the **Invited** tab → click **View Application** on **Sam Taylor** to view email, portfolio link, cover letter, and sample PDF resume.
6. Use **Offer** / **Reject** (or **Schedule** on new applicants) to update application status and trigger real-time applicant notifications.
7. Click **Find Talent** to search and filter candidate profiles by role, location, skills, and experience.

---

## Run Against the Live API Locally

If you want to run the frontend on your machine using the deployed Render backend:

```bash
git clone https://github.com/Charsobis420/Job-Portal.git
cd Job-Portal
npm install
# Create .env.local with:
# REACT_APP_API_URL=https://jobportal-backend-x7cl.onrender.com
npm start
```

Open `http://localhost:3000` and sign in with either demo account above.

---

## Environment Variables

Copy `.env.example` to `.env.local`:

```env
REACT_APP_API_URL=http://localhost:8080
```

For production deployments (Vercel / Netlify / Render Static Site), set `REACT_APP_API_URL` to your backend URL (no trailing slash). `vercel.json` is included for SPA routing and security headers.

## Build for Production

```bash
npm run build
```

## Security Highlights

- Backend URL is configured via `REACT_APP_API_URL` (no hardcoded environment URLs).
- Job descriptions are sanitized with `DOMPurify`.
- External user-provided URLs are validated to allow only `http:` / `https:` schemes with `rel="noopener noreferrer"`.
- JWT expiration is validated client-side on protected routes and cleared automatically on `401` responses.
- Resume uploads enforce `application/pdf` and a 2 MB size cap.
