# Nicolas Roux — Personal Portfolio

Personal portfolio website for **Nicolas Roux**, showcasing applied machine learning, data science, MLOps, and software engineering projects in a clean editorial layout.

## Overview

- **Projects (`01`)**: Filterable catalog of 20 completed projects across five categories (*Computer Vision*, *NLP & Text*, *Finance & Analytics*, *Data Engineering & Cloud*, and *Engineering & Systems*), including recent open-source repositories (**CliniGraph**, **HelixLab**, **MixLab**, **MyoPace**, and **Aethel: Epoch Architect**), each with a detail modal, methodology notes, tech stack, and repository links.
- **Capabilities (`02`)**: Six core practice areas covering machine learning, analytics, deep learning, time-series modeling, data engineering, and end-to-end delivery.
- **Profile (`03`)**: Background summary, core technical skills, downloadable plain-text CV, and education & professional credentials (including MLOps at Blent.AI and Product Owner at Hymaia).
- **Contact (`04`)**: Local message-draft form and direct links to [GitHub](https://github.com/NMRoux) and [LinkedIn](https://www.linkedin.com/in/nicolas-m-a-roux).

## Tech Stack

- **Framework**: React 19 + TypeScript 5
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Formatting**: `oxfmt`

## Project Structure

```text
.
├── index.html              # HTML entry point and page metadata
├── public/
│   ├── favicon.png
│   └── studies/            # Editorial hero and study graphics
├── src/
│   ├── App.tsx             # Page layout, category filters, project modal, and forms
│   ├── main.tsx            # React entry point
│   ├── index.css           # Tailwind CSS v4 theme tokens and typography
│   ├── data/
│   │   └── portfolio.ts    # Projects, capabilities, skills, credentials, and profile copy
│   └── assets/
│       └── images/         # Theme-toned editorial project artwork
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 20+ (or Bun)

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The development server starts on `http://localhost:3000`.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Build the production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run format` | Format source files with `oxfmt` |

## Deploying to GitHub Pages

Because this site is built with Vite, React, and TypeScript, it must be compiled to static files (`dist/`) rather than served directly from the source branch.

This repository is pre-configured for GitHub Pages:

- `vite.config.ts` uses `base: './'` so assets resolve properly on both user sites (`https://<username>.github.io/`) and project repositories (`https://<username>.github.io/<repo>/`).
- `public/.nojekyll` disables Jekyll processing on the published output.
- `.github/workflows/deploy.yml` automatically builds and deploys `dist/` on every push to `main`.

To enable deployment on GitHub:

1. Push this repository to GitHub (on the `main` branch).
2. Open **Settings → Pages** in your repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.

## Updating Portfolio Content

All projects, categories, skills, credentials, capabilities, and social links are maintained in `src/data/portfolio.ts`. Add new artwork under `src/assets/images/` and register it in `projectArt` to display additional project cards automatically.
