# RJK Construction & Interiors — website V2

An independent React/Vite site built from the existing RJK website’s confirmed content and supplied photographs. The original `react-app` is not modified by this project.

## Run locally

```sh
npm install
npm run dev
```

Create and preview a production build with `npm run build` and `npm run preview`.

## Structure and content

- `/` — company story, 11 services, selected projects, service area, existing FAQs, contact.
- `/projects` — all eight listed projects with category filters.
- `/projects/:slug` — reusable project detail and lightbox gallery routes.
- `src/data` — company, services, FAQs, navigation, and project records.
- `public/images/projects` — copied project photos. Service and brand assets are in `src/assets/images`.
- `src/components/three/BuildingViewer.jsx` — optional viewer, rendered only when given a real model URL. There are no GLB/GLTF models in the supplied assets, so it is not shown publicly.

The testimonial data stays empty because no verified testimonials were in the source. Project status and dimensions appear only where supplied. The contact form prepares WhatsApp or email drafts; it has no server-side delivery endpoint and never reports a server-confirmed submission.

## Deployment notes

The Vite app needs a host configured to serve `index.html` for client-side routes. Check that the deployment supports direct requests to `/projects/:slug`. `public/robots.txt` and `public/sitemap.xml` use the current RJK domain; review them if the V2 launch hostname or URL mapping changes. Retain redirects from the existing `.html` project URLs to the new `/projects/:slug` routes when switching production traffic. Do not replace the existing live site until that migration is reviewed and approved.

## Source mapping and unresolved inputs

The app preserves source home, project archive, eight case studies, 11 services, FAQs, contact details and local areas. The five older case studies have only their source cover photos. No customer testimonial feed, social URLs, 3D model, or form backend endpoint was found in the current app. Font files load from Google Fonts when online; system fallbacks remain available.
