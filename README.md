# Nikhil Wagh — Developer Portfolio

A dark, minimal, responsive developer portfolio built with Next.js App Router, React, Tailwind CSS v4 and TypeScript.

## Features
- Responsive portfolio homepage
- Featured project cards and static project case-study routes
- Experience, education, skills, certifications and achievements
- Contact links, GitHub / LinkedIn links and downloadable resume
- CSS-built project visuals (no external image dependencies)
- Centralised content in `lib/data.ts`

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel
1. Push this folder to a new GitHub repository.
2. Import the repository into Vercel.
3. Keep the default Next.js build settings.
4. Deploy.

## Personalise before publishing
- Check every project repository URL in `lib/data.ts`. The LostLink and Gym Management System entries currently point to the GitHub profile because a verified repository URL was not provided.
- Confirm the CycleAudit repository is still public at the configured URL.
- Add your deployed domain to `metadataBase` in `app/layout.tsx` if you want absolute canonical / social metadata URLs.
- Replace the resume PDF in `public/` whenever your resume changes.
- If you want a working form instead of the email link, connect a form endpoint or email service.
