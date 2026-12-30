# Lakshmipathi Rupa Sri — Resume-based Developer Portfolio

This project is based on the uploaded one-page resume. It includes Education, Skills, Experience, Projects, Certifications, and Contact.

## Run locally

1. Install Node.js LTS from https://nodejs.org/
2. Extract this ZIP and open the folder in VS Code.
3. Open Terminal → New Terminal and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite, usually `http://localhost:5173`.

## Add your photo and resume

Place your photo in `public/` as `profile.jpg`.
Place your PDF resume in `public/` as `Rupa-Sri-Resume.pdf`.

## Personalize links

Edit `src/data.js`. Your resume only displayed generic GitHub/LinkedIn labels and a LeetCode display name, so replace the LinkedIn and LeetCode URLs with the exact public profile URLs. GitHub is prefilled from the known username; verify it before publishing.

Project repository URLs are intentionally blank because the resume does not provide them. Add each verified URL in `src/data.js` when ready.

## Build and deploy

Run `npm run build` to test. Then push the folder to a GitHub repository and import it at https://vercel.com/ as a Vite project. Build command: `npm run build`; output directory: `dist`.

## Accuracy note

Project names, descriptions, skills, internship, dates, education, and certifications reflect the supplied resume. Review the text before publishing and only claim features you personally implemented. The resume does not provide project repository URLs or certificate URLs, so those are not invented here.
