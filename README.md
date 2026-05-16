# John Cadungog Portfolio

Premium one-page portfolio built with Next.js App Router, React, TypeScript, Tailwind CSS v4, Framer Motion, and reusable UI primitives.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion
- `lucide-react`
- `class-variance-authority`, `clsx`, and `tailwind-merge`

## Project Structure

```text
app/
components/
  forms/
  motion/
  navigation/
  ui/
  visual/
data/
lib/
public/
  documents/
sections/
styles/
types/
```

## Development

```bash
npm install
npm run dev
```

Useful scripts:

```bash
npm run lint
npm run typecheck
npm run build
```

## Content Updates

- Portfolio copy and structured content live in `data/site-content.ts`.
- The downloadable resume file is stored at `public/documents/john-cadungog-cv.pdf`.
- Global theme tokens and shared surface styles live in `styles/theme.css` and `styles/utilities.css`.

## Notes

- The contact form opens a pre-filled email draft for direct outreach.
- The project is static and ready for deployment on Vercel or any Next.js-compatible hosting platform.
