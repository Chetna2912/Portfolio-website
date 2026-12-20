# Chetna Nagar — Portfolio

A React and Vite portfolio for Chetna Nagar, Data Science student at IIT Madras.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Local development

```bash
npm ci
npm run dev -- --host 127.0.0.1
```

Vite prints the local URL when the development server starts.

## Production build

```bash
npm run build
npm run preview
```

The static production output is written to `dist/`.

## Deployment

The project is configured for Vercel's standard Vite deployment: connect the repository, use `npm run build`, and set `dist` as the output directory. No environment variables or paid services are required.

## Updating portfolio content

Profile details, project case studies, skills, experience, education, certifications, and achievements are maintained in `src/data.js`.

The resume download is currently omitted. In `src/data.js`, set `profile.showPhone` to `true` to display the configured phone number in the contact section; it is hidden by default.
