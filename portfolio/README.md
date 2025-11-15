## Abishek Rathnakumar · Research-focused Portfolio

Next.js 13+ (App Router) site that highlights Abishek’s chemistry degree, marine research experience, science volunteering, memberships, and certifications. Tailwind CSS (v4) powers styling; content lives in simple TypeScript data files for easy edits.

### Tech stack
- Next.js 16 · React 19 · TypeScript
- Tailwind CSS v4 (Oxide)
- App Router pages for Home, About, Research, Experience, Projects, Volunteering, Publications, Certifications, Resume, Contact
- API route for the contact form (ready for future email integrations)

### Local development
```bash
npm install
npm run dev
```
Visit `http://localhost:3000`.

Additional scripts:
- `npm run build` – production build
- `npm run start` – serve production build
- `npm run lint` – run ESLint

### Content management
All structured data lives in `src/data/content.ts` (education, research, projects, volunteering, memberships, certifications, publications, skills, contact details). Update arrays there to refresh every page.

Blog-style writing currently pulls from the `publications` array; add future articles to the same list. Replace `/public/Abishek_Rathnakumar_CV.pdf` with the real CV to update the Resume download.

### Contact API
`src/app/api/contact/route.ts` accepts `POST` requests with `{ name, email, message }` and currently logs payloads server-side. Swap the placeholder logic with email, database, or automation services if needed. The frontend form is defined in `src/components/contact-form.tsx`.

### Deployment
Optimized for Vercel out of the box (`npm run build`). Add a production URL in `src/app/layout.tsx` (`openGraph.url`) and `src/app/sitemap.ts` once deployed.

### Structure
```
src/
  app/
    (routes per page)
    api/contact/route.ts
    globals.css
  components/
    container.tsx, section-heading.tsx, stat-card.tsx, etc.
  data/content.ts
public/
  Abishek_Rathnakumar_CV.pdf (placeholder)
```

Feel free to adapt the sections, copy, and cards to match future research milestones or publications. README last updated: November 2025.
