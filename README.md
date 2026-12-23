# Kirtika Agrawal – Personal Portfolio

Built with Next.js, Tailwind CSS and TypeScript. Dark/light theme, typing animation, scroll-reveal effects.

## Run locally
```bash
npm install
npm run dev        # open http://localhost:3000
```

## Edit your content
Everything (name, projects, skills, experience) lives in `lib/data.ts`.
Add your email there to show a "Get in touch" button.

## Project structure
- `app/page.tsx`: the page and its sections
- `app/globals.css`: theme colours and animations
- `components/`: ThemeToggle, Typing, Reveal, Projects
- `lib/data.ts`: all your content

## Deploy
Push to GitHub, then import the repo on [vercel.com](https://vercel.com) (free).
