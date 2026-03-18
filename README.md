# Community Impact Reporting Hub

Community Impact Reporting Hub is a demo web app for not-for-profit reporting teams. It ingests CSV exports from a legacy CRM and turns them into operational, management, executive, and board-ready reporting without any database.

## Demo highlights

- CSV ingestion with drag-and-drop multi-file upload
- In-browser data validation and transformation (no backend required)
- Seeded demo mode with realistic synthetic data
- Operations dashboard with KPI cards, charts, filters, and tables
- Executive/board dashboard with high-signal strategic summaries
- Dedicated report pages:
  - Operational Performance Report
  - Program Impact Report
  - Executive Summary Report
  - Board Governance Report
- Export report views to PDF (client-side)
- Demo role switching with route/view restrictions:
  - Admin
  - Operations Manager
  - Executive
  - Board Member

## Technology stack

- React + Vite + TypeScript
- Tailwind CSS
- Recharts
- Papa Parse
- html2canvas + jsPDF
- Browser memory/state + localStorage persistence

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Run lint:

```bash
npm run lint
```

## Data and import assets

- Seed dataset: `public/data/demo-dataset.json`
- CSV templates: `public/csv/templates/`
- Sample CSV files: `public/csv/samples/`

Use **Load demo dataset** from the header to initialise data instantly.

## Deployment - Azure Static Website (Storage Account)

This app is static-first and deploys cleanly to Azure Storage static website hosting.

1. Build static assets:

```bash
npm run build
```

2. Create or use an Azure Storage Account.
3. Enable **Static website** in Storage settings.
4. Set index document to `index.html`.
5. Upload the contents of `dist/` to the `$web` container.
6. Configure a fallback rewrite to `index.html` (for SPA routes), typically via Azure CDN/Front Door rules if needed.

## Deployment - Azure App Service

Use App Service when you prefer standard web app hosting workflows.

1. Build the app:

```bash
npm run build
```

2. Deploy project to an App Service (Linux, Node runtime).
3. Serve the `dist/` folder via a lightweight static server (for example `npx serve dist`) or your existing pipeline/tooling.
4. Ensure route fallback to `index.html` for client-side routing.

## Static hosting vs app hosting limitations

- Static hosting is ideal for this demo and has lowest setup complexity.
- PDF export is client-side; output quality depends on browser rendering.
- There is no real authentication backend (demo role switching only).
- There is no persistent shared server datastore; data persistence is browser-local only.

## Future extension points

The project structure isolates types, import pipeline, metrics, and storage so a real API/backend can be introduced later with minimal UI changes.
