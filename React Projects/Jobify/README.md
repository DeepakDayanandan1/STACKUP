# Jobify — Job Search & Applicant Management Portal

Jobify is a responsive React + Vite frontend web application where users can browse remote job listings, search and filter openings, view job details, bookmark jobs, and manage demonstration applications.

> **Demo Notice:** Authentication, saved jobs, applicant profiles, and submitted applications are stored locally in `localStorage` for frontend demonstration purposes only. Jobify does not submit applications to real employers; always use the **View Original Posting** link on a job to apply externally.

## Tech Stack

- **React + Vite** — Frontend UI and fast dev/build tooling
- **React Router DOM** — Multi-page routing, URL query search, and dynamic `/jobs/:id` routes
- **Axios** — Fetching remote job listings from the public Remotive API
- **Context API (`AuthContext`, `JobContext`)** — Shared authentication, saved jobs, and application state
- **localStorage** — Client-side persistence for demo login state, saved jobs, applications, and profile info
- **Custom Responsive CSS** — Mobile, tablet, and desktop layouts

## Project Structure

```text
src/
├── components/
│   ├── Navbar.jsx           # Responsive navigation bar with auth state & counts
│   ├── Footer.jsx           # Footer with Remotive API attribution & demo note
│   ├── JobCard.jsx          # Reusable job summary card with bookmark toggle
│   ├── SearchBar.jsx        # Keyword search input component
│   ├── FilterSidebar.jsx    # Category and location filter controls
│   ├── Loading.jsx          # Accessible loading indicator
│   └── ProtectedRoute.jsx   # Route guard redirecting guests to /login
├── pages/
│   ├── Home.jsx             # Landing hero, search bar, and featured jobs
│   ├── Jobs.jsx             # Job listings, keyword search, filters, states
│   ├── JobDetails.jsx       # Full job info, original posting link, demo apply form
│   ├── SavedJobs.jsx        # Bookmarked jobs list with remove action
│   ├── MyApplications.jsx   # Protected list of submitted demo applications
│   ├── Dashboard.jsx        # Protected summary counts & recent activity
│   ├── Profile.jsx          # Protected applicant profile viewer/editor
│   ├── Login.jsx            # Validated demo login + quick Demo Applicant button
│   └── Register.jsx         # Validated demo account registration
├── context/
│   ├── AuthContext.jsx      # Demo auth state, login/register/logout, profile updates
│   └── JobContext.jsx       # Job fetching, saved jobs, and demo applications
├── services/
│   └── jobApi.js            # Axios Remotive API integration + HTML cleanup + fallback
├── data/
│   └── sampleJobs.js        # Local fallback sample jobs dataset
├── App.jsx                  # Router configuration
├── index.css                # Global & responsive styles
└── main.jsx                 # Application entry point
```

## Public API & Fallback Handling

- **Provider:** [Remotive Public Remote Jobs API](https://remotive.com/remote-jobs/api)
- **Endpoint:** `https://remotive.com/api/remote-jobs`
- If the API is unreachable or rate-limited, `src/services/jobApi.js` gracefully falls back to `src/data/sampleJobs.js` and displays a banner with a **Retry API** option.

## Getting Started

```bash
npm install
npm run dev
```

### Production Build & Lint

```bash
npm run lint
npm run build
```
