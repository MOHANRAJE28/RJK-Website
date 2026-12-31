# RJK Construction & Interiors

React, Vite, Tailwind CSS, React Router, Framer Motion and Lucide migration of the existing RJK static website. Existing photos and logo are kept in `public/` with their current paths. The original static site remains in its source directory and must be retained as the rollback copy.

## Run locally

```sh
npm install
npm run dev
```

Create and preview the production bundle:

```sh
npm run build
npm run preview
```

Deploy the contents of `dist/`. The included `public/_redirects` enables SPA route fallback on Netlify and compatible hosts. Configure the host to serve `/index.html` for unmatched application routes while serving real assets normally. The app retains `/`, `/index.html`, `/project.html`, and the existing `/projects/*.html` URLs. The former `/projects/gingee-ongoing-home.html` URL resolves to the completed Gingee case study.

## Page and component map

| Existing URL | React page | Preserved sections/content |
|---|---|---|
| `/` and `/index.html` | `src/pages/HomePage.jsx` | Hero, about and value pillars, all 11 services, selected projects, Gingee/Villupuram/Thiruvannamalai service-area text, three FAQs, contact information and enquiry form, footer |
| `/project.html` | `ProjectArchive` in `src/pages/ProjectPages.jsx` | Archive hero, all seven completed project cards, location and area details, contact CTA and footer |
| `/projects/singaperumal-kovil-home.html` | `ProjectDetail` | Existing project photo, location, plot/built-up area and portions |
| `/projects/thiruvannamalai-home.html` | `ProjectDetail` | Existing project photo, location, plot/built-up area and portions |
| `/projects/gingee-home.html` | `ProjectDetail` | Existing project photo, location, plot/built-up area and portions |
| `/projects/rajakilpakkam-home.html` | `ProjectDetail` | Existing project photo, location, plot/built-up area and portions |
| `/projects/kattankulathur-home.html` | `ProjectDetail` | Existing project photo, location, plot/built-up area and portions |
| `/projects/gingee-rajesh-home.html` | `ProjectDetail` | Supplied Rajesh cover photo, ten images from `public/projectimage/rajesh/`, client name, location, status, areas and portion count |
| `/projects/gayathri-supermarket-avalurpet.html` | `ProjectDetail` | Completed exterior, three supplied interior photos, client Kumaresan E, Avalurpet, status and areas |
| `/projects/prashanth-rmk-chola-apartment.html` | `ProjectDetail` | Mr Prashanth, 2BHK interiors at RMK Chola Apartment, Thiruvadukattu; cover and ten-photo gallery from `public/projectimage/Prashanth/` |

Reusable layout and UI are in `src/components/`: loader, responsive header, footer, project card and section heading. Services, FAQs, business details and project records are in `src/data.js`. `src/styles.css` is the shared responsive visual system. The supplied design reference informed the spacious navigation, typography, image-led project cards and restrained color use; its branding, content and code were not copied.

## Form and integrations

The original form has no server endpoint. It validates in the browser and opens a WhatsApp message or a prefilled email draft; the visitor still presses Send in WhatsApp or their email app. The existing phone, map and direct email links remain. The GA4 ID was empty in the source project, so analytics are not activated.

## SEO and accessibility

Route changes update title, description, canonical, Open Graph metadata and JSON-LD. The home page uses the existing confirmed business details and service areas; the project archive uses a CollectionPage/ItemList; project routes use project-specific CreativeWork data. `public/robots.txt` and `public/sitemap.xml` are carried over. Image alt text, semantic landmarks, keyboard-operable navigation and gallery dialog close-on-Escape are included. Animation CSS observes reduced-motion preferences.

## Rollback and deployment

Keep the untouched static files and image folders in the original project directory or its dated backup. To roll back, restore that backup to the host document root. For the React deployment, publish only `dist/` and configure SPA fallback for `.html` project paths. Confirm the production domain uses HTTPS and submit the sitemap in Search Console after deployment. Ranking is not guaranteed by implementation.

## Migration audit

- The source is static HTML, CSS and vanilla JavaScript; there was no React/Vite package, server-side form endpoint, or configured GA4 ID.
- Source sections were mapped to React pages above; the desktop service track became a responsive service-card grid while retaining every service and description.
- Existing static image assets and original HTML remain available in the source project. The migration does not delete them.
- Remaining external setup: deploy `dist/` with route fallback, confirm host/domain settings, and provide a GA4 measurement ID if analytics are wanted.
