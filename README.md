# AI Automate Website

A professional multi-page website for AI Automate — an AI consultancy building automation workflows, AI agents, and vibe-coded systems.

## Live Site

Domain: https://aiautomate.in

## Pages

- Home
- Services
- How It Works
- Case Studies
- Pricing
- About
- Contact
- Thank You

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Lucide React icons

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output is exported to the `dist/` folder as static HTML.

## Deployment

This project is configured for static export. Deploy the `dist/` folder to any static host:

- Vercel
- Netlify
- Cloudflare Pages
- GitHub Pages

### Vercel Deploy

1. Push this repo to GitHub
2. Import the repo in Vercel
3. Set framework preset to "Next.js"
4. Deploy
5. Add your domain `aiautomate.in` in project settings

## Contact Form

The contact form uses FormSubmit.co and sends messages to **ashishsmithai@gmail.com**.
Update the form action in `app/contact/page.tsx` if needed.

## Calendly Link

The "Book on Calendly" button links to `https://calendly.com/ashishsmithai`.
Update this to your actual Calendly username in `app/contact/page.tsx`.

## License

MIT License - Copyright (c) 2026 Rajesh Kumar
