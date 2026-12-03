# TalentBridge — Recruitment & Applicant Tracking System

A frontend-only React + Vite internship project. It demonstrates job discovery, API integration, React Router, reusable components, forms, LocalStorage persistence and an HR-style demo workspace.

## 1. Requirements
- Node.js 18+ (LTS recommended)
- npm
- VS Code

## 2. Install and run
1. Extract `TalentBridge.zip`.
2. Open the extracted `talentbridge` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## 3. API integration
The project calls `https://www.arbeitnow.com/api/job-board-api?page=1` with Fetch API. The response was inspected before implementation. It contains:
- `data`: array of job objects
- `links`: pagination URLs including `next` and `prev`
- `meta`: pagination information such as `current_page` and `per_page`

Fields used from each job object: `slug`, `company_name`, `title`, `description`, `remote`, `url`, `tags`, `job_types`, `location`, `created_at`.

The app uses the provider's `?page=` pagination and its `links.next` / `links.prev` values to decide whether the controls are enabled. Search, location, tag, remote and job-type filters run in the browser against the currently loaded API page. Job descriptions are supplied as HTML by the provider and displayed as such. Listings link to the original job source for applying. Arbeitnow attribution is included in the interface; see https://www.arbeitnow.com and its API terms before any commercial use.

If the API cannot be reached on the first page, a small set of explicitly labelled demo listings is shown. They are not presented as live vacancies. If a later page request fails, the current page remains visible and an error can be retried.

## 4. Demo-only behavior and limitations
- Applications and their statuses are saved in the browser's LocalStorage.
- HR dashboard statistics use LocalStorage application records; job counts use the currently loaded API page.
- Demo login and registration only create a local browser session. They are not secure authentication.
- Resume selection is only a browser file-picker demonstration. The file is not uploaded or stored; only its filename is kept with a demo application.
- The public job API is read-only in this project. HR users can browse external listings but cannot create, edit or delete employer jobs.
- LocalStorage is device/browser-specific and is not a shared company database. A real multi-user ATS requires a secure backend, database, authentication, file storage and authorization.

## 5. Main routes
- `/` — landing page
- `/jobs` — search and filter listings
- `/jobs/:slug` — job details
- `/jobs/:slug/apply` — demo application form
- `/my-applications` — candidate's locally stored applications
- `/login` and `/register` — demo auth screens
- `/admin` — HR dashboard
- `/admin/applications` — demo candidate pipeline and status updates
- `/admin/jobs` — read-only public job feed

## 6. Folder structure
```text
src/
  components/       Reusable UI components
  context/          Shared job, application and demo-user state
  layouts/          Public site and HR dashboard layouts
  pages/            Route-level page components
  services/         Arbeitnow API service
  styles/           Global responsive stylesheet
  utils/            LocalStorage helpers
  App.jsx
  main.jsx
```

## 7. Testing checklist
- Open Home, Jobs, job details, Apply, My Applications, Login, Register and all HR routes.
- Try search, location, tag, remote and job type filters; change sorting and pagination.
- Submit a demo application and confirm it appears in My Applications and HR Applications.
- Change its status in HR Applications, then refresh and confirm the status persists.
- Try the app at desktop and mobile widths.
- Run `npm run build` before submission.

## Attribution
Live job listing data is provided by [Arbeitnow](https://www.arbeitnow.com). TalentBridge is a sample project and is not affiliated with Arbeitnow.

## Role-based access (demo)
- Job seekers log in (or register) and land on **My Applications**; HR logs in via the **HR / Admin** tab and lands on the **HR Dashboard** (`/admin`).
- `src/components/ProtectedRoute.jsx` guards routes by role: logged-out visitors are sent to `/login`, and a user opening another role's route is redirected to their own dashboard.
- The session and role live in LocalStorage (`talentbridge_user_v1`) and survive refresh; logout clears it. Demo only, not production security.
