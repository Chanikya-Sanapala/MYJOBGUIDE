# MyJobGuide 🚀

**MyJobGuide** is a premium job portal focused on delivering real-time updates for Government, IT, and Private sector opportunities across India. Designed for the modern job seeker, it provides a clean, clutter-free experience with direct application links and verified notifications.

## 🌐 Live Demo
Visit the site: [https://myjobguide.vercel.app/](https://myjobguide.vercel.app/)

## ✨ Key Features
- **Categorized Listings**: Easily find Government Jobs, IT Jobs, Service Desk, and Postgraduate roles.
- **Universal Hamburger Menu**: Optimized navigation for mobile, tablet, and desktop.
- **Real-time Notifications**: Integrated with Telegram and Instagram for instant alerts.
- **Admin Dashboard**: Effortless job posting and management for site administrators.
- **SEO Optimized**: Fully responsive design with high-performance SEO best practices.

## 🛠 Tech Stack
- **Frontend**: [Next.js 14](https://nextjs.org/) (App Router), [Tailwind CSS](https://tailwindcss.com/)
- **Backend**: [Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- **Database**: [Prisma](https://www.prisma.io/) with [Neon PostgreSQL](https://neon.tech/)
- **Email**: [Nodemailer](https://nodemailer.com/) (Gmail SMTP)
- **Deployment**: [Vercel](https://vercel.com/)

## 🚀 Getting Started

First, install dependencies:
```bash
npm install
```

Set up your environment variables:
Create a `.env` file in the root and add your database and email credentials.

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Apply click analytics

With Google Analytics configured through `NEXT_PUBLIC_GA_MEASUREMENT_ID`, using the **Apply Now** link on a job detail page records an `apply_click` event with `job_slug` and `job_category`. The link keeps its original destination and new-tab behavior even if Analytics is unavailable. No applicant details or application-link query parameters are added to the event. View the event under Reports → Events; register the two parameters as event-scoped custom dimensions for per-job and category breakdowns. Count this event as an intent to apply, not a completed application. General `click` events are separate and should not be added to `apply_click` totals. New data starts once the feature is deployed; old clicks are not backfilled.

Run the regression tests with Node.js 24: `node --test tests/*.test.mjs`.

---
© 2026 MyJobGuide. Your Path to Every Job.
