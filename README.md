# Pritish Chandak: multi-persona career portfolio

A static React + TypeScript + Vite + Tailwind portfolio driven by a single master career profile. It needs no backend or database and deploys free on GitHub Pages.

## What is included

| Area | Where |
| --- | --- |
| Home with persona selector ("Explore my experience as") | `src/pages/Home.tsx`, `src/components/hero/` |
| About, education, certifications, recognition, "Ask about Pritish" | `src/pages/About.tsx`, `src/components/assistant/` |
| Interactive career timeline (industry / technology / persona filters) | `src/components/career/` |
| Expertise explorer (search + filter, linked to roles and projects) | `src/components/expertise/` |
| Project case studies and achievements | `src/components/projects/` |
| Career perspectives and recruiter explorer ("Find my relevant experience") | `src/pages/CareerPerspectives.tsx`, `src/components/recruiter/` |
| Resume center (PDF downloads, "Coming soon" states, print-ready versions) | `src/pages/ResumeCenter.tsx`, `src/components/resumes/` |
| Five persona routes for SEO | `/product-leadership/`, `/solution-architecture/`, `/ai-leadership/`, `/digital-transformation/`, `/platform-engineering/` |
| Light and dark themes | `src/hooks/useTheme.tsx`, `src/styles/index.css` |
| **Private** job-description tailoring (local only) | `tools/owner/` |

## Getting started

Requires Node.js 20 or later.

```powershell
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # validate data, type-check, build to dist/
npm run preview    # serve dist/ locally
npm run owner      # local-only "Tailor my resume" tool on http://127.0.0.1:5174
```

If `npm install` fails with `UNABLE_TO_GET_ISSUER_CERT_LOCALLY` behind a corporate proxy, run it with `NODE_OPTIONS=--use-system-ca`.

### Try the dev site from another computer on your network

Start Vite so it listens on the network interfaces, rather than only on this computer:

```powershell
npm run dev -- --host 0.0.0.0
```

Find this computer's IPv4 address with `ipconfig`, then open `http://<IPv4-address>:5173` on the other computer. Both computers must be allowed to communicate on the same Deere network or VPN. If Windows Firewall prompts, allow the development server only on an approved private network; do not create a public firewall rule or router port-forward. Deere network policies may block device-to-device traffic, in which case contact IT rather than trying to bypass the restriction.

## The master career profile

All website content derives from the JSON files in `src/data/`. Relationships use IDs (typed in `src/types/career.ts`):

```
Person ─ HAS_EMPLOYMENT ─▶ Employment ─ INCLUDES_ROLE ─▶ Role ─ DEMONSTRATES_SKILL ─▶ Skill
Employment ─▶ Company, Industry, Technology        Responsibility ─▶ Expertise
Project ─▶ Employment, Skill, Technology, Expertise    Project ─ PRODUCES_ACHIEVEMENT ─▶ Achievement
CareerPersona ─ HIGHLIGHTS_EXPERIENCE ─▶ Expertise / Skill / Project / Achievement
Resume ─ REPRESENTS_PERSONA ─▶ CareerPersona
```

| File | Contents |
| --- | --- |
| `master-profile.json` | Person, source documents, companies, industries, education, certifications |
| `experience.json` | Employments, roles, tagged responsibilities, technologies, business impact |
| `skills.json` | Skills and technologies (with aliases used for matching) |
| `projects.json` | Case studies (challenge, role, solution, impact, lessons) |
| `achievements.json` | Delivery, governance, leadership, recognition and community achievements |
| `career-personas.json` | The five perspectives (Product, Solution Architecture, AI Leadership, Digital Transformation, Platform Engineering): headline, summary, target roles, prioritised skills, featured projects |
| `expertise.json` | The ten expertise categories |
| `resumes.json` | The six resume flavours and their PDF file names |

Every employment, project, achievement and certification has a `sources` array naming the CV(s) that support it. A persona's relevant experience is **derived**: a role is relevant when its responsibilities are tagged with one of the persona's expertise ids. Nothing factual is duplicated per persona, and job titles and dates are never altered.

## Updating content

1. Edit the relevant JSON file in `src/data/`. Changes flow to every page, the printable resumes and the persona routes.
2. Run `npm run validate`. It checks that every id reference resolves and lists which resume PDFs exist.
3. Unknown values stay `null` (for example `lessonsLearned`, `businessImpact`). The site shows a clearly marked "enrichment" placeholder instead of inventing content.

Common tasks:

- **Add a project:** append to `projects.json` (use an existing `employmentId`, `expertiseIds`, `skillIds`, `technologyIds`), and optionally list its id in a persona's `featuredProjectIds`.
- **Add a role:** append to `experience.json` and tag each responsibility with `expertiseIds`.
- **Change a perspective:** edit its entry in `career-personas.json` (headline, summary, `highlightSkillIds` order, `featuredProjectIds`).
- **Add a certification:** append to `certifications` in `master-profile.json`.

Source CVs and private notes live in `reference/` (git-ignored). See `reference/README.md` and `reference/MISSING_INFORMATION.md`.

## Resume PDFs

Place approved PDFs in `public/resumes/` using the file names in `src/data/resumes.json`:

| Resume | Expected file |
| --- | --- |
| Product Leadership | `PritishChandak_ResponsibleAI_ProductLeader_SolutionArchitect.pdf` (present) |
| Solution Architecture (includes enterprise architecture) | `PritishChandak_SolutionArchitecture.pdf` |
| AI Leadership | `PritishChandak_ResponsibleAI_ProductLeader_SolutionArchitect.pdf` (present) |
| Platform Engineering | `PritishChandak_PlatformEngineering.pdf` |
| Digital Transformation | `PritishChandak_DigitalTransformation.pdf` |
| Complete Professional Profile | `PritishChandak_CompleteProfile.pdf` |

The files present are detected when the dev server starts or the site builds. A missing PDF automatically shows "Coming soon", never a broken link. Every flavour also offers a **print-ready version** generated from the master data (browser print dialog, "Save as PDF").

## Private job-description tailoring ("Tailor my resume")

GitHub Pages is public, so this tool is deliberately **not** part of the website and has no fake login. Run it locally with `npm run owner` (port 5174). It compares a pasted job description with the verified profile, recommends a perspective and resume, lists matching skills, projects and achievements, flags possible genuine gaps and drafts a reviewable summary. Nothing is saved or sent anywhere. `npm run build` never includes it.

## Ask about Pritish (static assistant)

`src/utils/assistant.ts` answers from structured data using predefined templates. It is a **static knowledge base, not live AI**, and says so. To add real AI later, implement the `AssistantBackend` interface and pass it to `<Assistant backend={...} />`. Call a server-side proxy; never put API keys in frontend code.

## Deploying to GitHub Pages

1. **Create the repository** on GitHub. Use `<username>.github.io` for a root site, or any name (for example `portfolio`) for a project site.
2. **Push the source:**
   ```powershell
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/<repository>.git
   git push -u origin main
   ```
3. **Enable Pages:** repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. **Run the workflow:** pushing to `main` triggers `.github/workflows/deploy.yml`, or run it manually from the **Actions** tab. It installs dependencies, validates the data, type-checks, builds and deploys `dist/`.
5. **Verify:** open the URL printed by the deploy job. Check the home page, a persona route such as `/ai-leadership/` (also refresh it), a resume download and `/sitemap.xml`.

### Base path: `username.github.io` vs `username.github.io/repository-name/`

The workflow reads the correct values from `actions/configure-pages` and passes them to the build, so nothing needs editing:

| Site type | `VITE_BASE` | `VITE_SITE_URL` |
| --- | --- | --- |
| `username.github.io` | `/` | `https://username.github.io/` |
| `username.github.io/repository-name/` | `/repository-name/` | `https://username.github.io/repository-name/` |
| Custom domain | `/` | `https://your-domain.example/` |

For a local production build of a project site: `$env:VITE_BASE="/repository-name/"; $env:VITE_SITE_URL="https://username.github.io/repository-name/"; npm run build`.

### Routing on GitHub Pages

The build prerenders a real `index.html` for every route (`/about/`, `/career/`, `/ai-leadership/`, …) with its own title, description, Open Graph tags, canonical URL and JSON-LD, so direct links and refreshes work and crawlers see unique content. A `404.html` fallback serves the app for any other path. `sitemap.xml` and `robots.txt` are generated from the same route list when `VITE_SITE_URL` is set.

### Custom domain

1. Add your domain under **Settings → Pages → Custom domain**.
2. Create the DNS records GitHub lists (an `A`/`AAAA` set for an apex domain, or a `CNAME` to `<username>.github.io` for `www`).
3. Add a file `public/CNAME` containing only the domain name, commit and push.
4. After DNS verifies, tick **Enforce HTTPS**.

No code changes are required: the workflow detects the custom domain and builds with base `/`.

## Using the portfolio in SharePoint

This is a standalone React site, not a SharePoint package. Do not upload the built `dist/` files to a document library and expect SharePoint to run them as a site.

### Fastest: host the site separately and embed it

1. Deploy the production build (`npm run build`, output in `dist/`) to an HTTPS static host such as Azure Static Web Apps. Configure the host to serve the generated route `index.html` files and set `VITE_SITE_URL` to the public site URL when building.
2. Confirm that the host allows your SharePoint tenant to display the site in an iframe. Its content-security policy must allow the tenant in `frame-ancestors`; SharePoint administrators may also need to allow the host domain for embedding.
3. In SharePoint, edit a modern page, add the **Embed** web part, and enter the hosted URL. The Embed web part supports iframe-based content, not arbitrary script tags.

If embedding is blocked or the tenant requires a fully native experience, package the experience as a SharePoint Framework (SPFx) web part instead. That requires adapting the app to SPFx and deploying its solution package through the tenant app catalog; it is not just a different Vite build command.

See Microsoft's guides for the [Embed web part](https://support.microsoft.com/en-us/sharepoint/sites-pages/add-content-to-your-page-using-the-embed-web-part) and [hosting SPFx web-part assets](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/web-parts/get-started/hosting-webpart-from-office-365-cdn).

## Accessibility and quality

Semantic landmarks, skip link, keyboard-operable controls with visible focus, `aria-expanded` / `aria-pressed` states, live regions for filtered results, reduced-motion support, and a light and dark theme with WCAG-conscious contrast. Run `npm run build` before publishing: it validates the data, type-checks and builds.

## Project structure

```
src/
  components/  layout, navigation, hero, career, expertise, projects, resumes, recruiter, assistant, common
  pages/       Home, About, Career, Expertise, Projects, CareerPerspectives, ResumeCenter, Contact, NotFound
  data/        master career JSON files
  types/       TypeScript model of the career data
  hooks/       theme, persona, print, SEO
  utils/       data access, recruiter matching, assistant, route metadata, formatting
  styles/      Tailwind entry and theme variables
tools/owner/   local-only job-description tailoring
scripts/       data validation
reference/     source CVs and notes (git-ignored)
public/        images, resumes, favicon
```
