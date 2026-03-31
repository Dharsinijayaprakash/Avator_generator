# Cartoon Avatar Generator

A modern, pastel-themed avatar studio built with Next.js App Router, Tailwind CSS, Framer Motion, and layered SVG parts.

## Features

- Live avatar preview with layered SVG rendering
- Customization panel for face, eyes, hair, outfit, and accessories
- Random avatar generator
- Reset to defaults
- Download avatar as PNG using html2canvas
- Save avatar state in localStorage
- Light/Dark mode toggle (default: light)
- Name-your-avatar input
- Smooth motion animations and responsive split layout

## Tech Stack

- Next.js (App Router)
- React (`useState`, `useEffect`, `useMemo`, `useRef`)
- Tailwind CSS
- Framer Motion
- html2canvas

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build for Production

```bash
npm run build
npm run start
```

## Project Structure

```text
app/
	globals.css
	layout.js
	page.js
components/
	AvatarPreview.jsx
	CustomizerPanel.jsx
	OptionSelector.jsx
assets/
	face/
	hair/
	eyes/
	outfit/
	accessories/
utils/
	downloadAvatar.js
	randomizeAvatar.js
```

## Deployment

Ready to deploy on Vercel:

1. Push this folder to a Git repository.
2. Import it in Vercel.
3. Use default Next.js build settings.
