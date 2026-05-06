# Nagul Meera Shaik - Financial Data Analyst Portfolio

Modern recruiter-focused portfolio website for Financial Analyst, Financial Data Analyst, FP&A Analyst, Business Analyst, and Financial Reporting Analyst roles.

## Built With

- Next.js
- React
- Tailwind CSS
- TypeScript
- Lucide React icons

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to [Vercel](https://vercel.com).
3. Select **Add New Project**.
4. Import the GitHub repository.
5. Keep the default Next.js settings.
6. Deploy.

## Update the Resume PDF

The resume download button points to:

```text
public/resume/Nagul-Shaik-Financial-Data-Analyst-Resume.pdf
```

Replace that file with the newest resume. Keep the same file name unless you also update `src/data/profile.ts`.

## Connect a Contact Form

The site currently uses a reliable `mailto:` link so recruiters can email directly.

To add a hosted form later:

1. Create a Formspree, Netlify Forms, or custom API endpoint.
2. Replace the contact link section in `src/app/page.tsx` with a form.
3. Send submissions to the selected endpoint.
4. Test the form after deployment.

## Add a Custom Domain

In Vercel:

1. Open the project dashboard.
2. Go to **Settings** -> **Domains**.
3. Add your domain.
4. Update DNS records at your domain registrar using Vercel's instructions.
5. Wait for SSL to finish provisioning.

## SEO

SEO metadata lives in `src/app/layout.tsx`.

Current title:

```text
Nagul Meera Shaik | Financial Data Analyst Portfolio
```

Current meta description:

```text
Financial Data Analyst and Financial Analyst portfolio focused on FP&A, variance analysis, KPI reporting, SQL, Python, Power BI, Tableau, Snowflake, and financial services analytics.
```

## Content Updates

Main profile content, experience, skills, projects, education, certifications, and links are stored in:

```text
src/data/profile.ts
```

Update this file when your resume, LinkedIn, GitHub, or project list changes.
