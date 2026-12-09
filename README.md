# BlueCollar Jobs

A direct hiring platform where skilled blue-collar workers can browse and apply for trade jobs, and employers can post job openings and manage applicants.

## Features

- **Find Jobs (Worker Portal):**
  - Search and filter openings by trade category, employment type, location, or urgent hiring status.
  - View pay rates, tool requirements, experience, and required certifications (e.g., TESDA, driver's licenses).
  - Submit job applications directly with trade experience, certifications, tool ownership, and availability.
- **My Applications:**
  - Track submitted applications and status updates (`Pending Review`, `Shortlisted`, `For Interview`, `Hired`, `Declined`).
  - Withdraw applications at any time.
- **Employer Portal:**
  - Post new skilled trade jobs with pay range, pay period, tools, certifications, and urgent flag.
  - Open/close or delete job postings.
  - Review applicants per job and update their hiring status (`Shortlist`, `Interview`, `Hire`, `Decline`).
- **Local Persistence:**
  - Demo data and user actions persist in `localStorage` (`blue_collar_jobs_v1`), with a **Reset Demo** button in the header.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- `lucide-react`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
