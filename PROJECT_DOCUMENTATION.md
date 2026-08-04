# SysArc US INC - Technical Documentation & Configuration Guide

---

## 1. Project Overview

**SysArc US INC Website** is a modern, high-performance single-page web application engineered for enterprise IT services, AI solution architecture, and cloud infrastructure consulting. 

The website is derived from a high-fidelity Figma design and built with a component-driven React architecture using **Vite**, **TypeScript**, **Tailwind CSS v4**, **Motion (Framer Motion)**, and **Radix UI / shadcn** design primitives.

---

## 2. Technology Stack & Core Dependencies

| Category | Technology / Library | Description |
|---|---|---|
| **Core Framework** | React 18 & TypeScript | Component-based UI with strict static typing |
| **Build Tooling** | Vite 6 | Lightning-fast module bundler & dev server |
| **Styling Engine** | Tailwind CSS v4 & PostCSS | Utility-first CSS with CSS variables (`oklch` palette) |
| **UI Components** | Radix UI primitives / shadcn | Accessible, unstyled UI primitives |
| **Icons** | Lucide React & MUI Icons | Crisp vector icons for enterprise tech aesthetics |
| **Animations** | Motion (`motion`) | Smooth scroll-triggered & micro-interactions |
| **Charts & Graphics**| Recharts & Canvas Confetti | Interactive data visualization and dynamic visual effects |
| **Deployment** | `gh-pages` | Static site hosting automation for GitHub Pages |

---

## 3. Directory & Project Structure

```
sysarcusinc/
├── .gitignore              # Configured Git exclusion rules (node_modules, dist, etc.)
├── CNAME                   # Custom domain mapping (sysarcusinc.com)
├── index.html              # HTML5 entry point with React root element
├── package.json            # NPM dependencies, build & deployment scripts
├── postcss.config.mjs      # PostCSS configuration for Tailwind v4
├── README.md               # Quickstart guide
├── vite.config.ts          # Vite build options & custom Figma asset plugin
├── dist/                   # Production build output (generated via `npm run build`)
└── src/
    ├── main.tsx            # React application mounting entry point
    ├── app/
    │   ├── App.tsx         # Primary application layout & section composition
    │   └── components/
    │       ├── Navbar.tsx                # Fixed header with logo & navigation links
    │       ├── Hero.tsx                  # Animated hero section with key value propositions
    │       ├── LogoCloud.tsx             # Enterprise client/partner logos banner
    │       ├── Features.tsx              # Core services highlight grid
    │       ├── UseCases.tsx              # Industry applications & customer success cases
    │       ├── Capabilities.tsx          # Technical expertise & service offerings
    │       ├── ProductsPlatforms.tsx     # Enterprise product platforms & solutions
    │       ├── WorkflowArchitecture.tsx  # End-to-end service delivery lifecycle
    │       ├── WhySysArc.tsx             # Competitive differentiators & metrics
    │       ├── Testimonial.tsx           # Client testimonials & reviews
    │       ├── CtaSection.tsx            # Conversion-focused Call To Action section
    │       ├── Footer.tsx                # Footer links, contact info, & social links
    │       ├── figma/                    # Figma design helper utilities (`ImageWithFallback.tsx`)
    │       └── ui/                       # 48+ shadcn / Radix UI base components
    ├── imports/                          # Static media assets imported from design tools
    └── styles/
        ├── index.css                 # Base stylesheet importing fonts & Tailwind
        ├── fonts.css                 # Font declarations
        ├── tailwind.css              # `@import "tailwindcss";` entry
        └── theme.css                 # CSS variable definitions (colors, radius, dark mode)
```

---

## 4. Technical Configuration Details

### A. Vite Configuration (`vite.config.ts`)
- **Figma Asset Resolver Plugin**: Resolves virtual `figma:asset/*` module specifiers to local physical files inside `src/assets`.
- **Path Aliases**: Alias `@` resolves to the `./src` folder for clean imports.
- **Assets Include**: Configured raw file support for `.svg` and `.csv` files.

### B. Tailwind CSS v4 & Theme System (`src/styles/theme.css`)
- Leverages Tailwind CSS v4 `@theme inline` directive mapping custom properties to OKLCH color palettes.
- Implements CSS variables for background, foreground, primary (`#030213`), card surfaces, borders, and sidebar states.
- Fully supports light and dark theme classes (`.dark`).

### C. Build & Script Configuration (`package.json`)
- `npm run dev`: Launches Vite dev server with Hot Module Replacement (HMR).
- `npm run build`: Bundles production assets into `dist/`.
- `npm run predeploy`: Automatically builds the project prior to deployment.
- `npm run deploy`: Deploys the built `dist/` directory directly to GitHub Pages via `gh-pages`.

---

## 5. How to Host & Deploy to GitHub

### Step 1: Initialize & Commit Changes locally
In your terminal, navigate to the repository directory and run:

```bash
# 1. Stage all project files (including .gitignore and updated package.json)
git add .

# 2. Commit the changes
git commit -m "Configure GitHub deployment, add .gitignore and project documentation"

# 3. Ensure branch name is main and push to GitHub remote
git branch -M main
git push -u origin main
```

---

### Step 2: Option A - Hosting via GitHub Pages (`gh-pages`)

1. **Deploy to GitHub Pages with one command:**
   ```bash
   npm run deploy
   ```
   *(This automatically builds your site into `dist/` and pushes the `dist/` folder to the `gh-pages` branch).*

2. **Enable GitHub Pages in Repository Settings:**
   - Open your repository on GitHub: `https://github.com/sysarc-svn/sysarcusinc`
   - Go to **Settings** > **Pages**.
   - Under **Build and deployment** > **Source**, select **Deploy from a branch**.
   - Choose Branch: `gh-pages` / `/ (root)` and click **Save**.

3. **Custom Domain (`sysarcusinc.com`):**
   - The repository already contains a `CNAME` file configured for `sysarcusinc.com`.
   - In GitHub **Settings** > **Pages**, verify `sysarcusinc.com` is listed under **Custom domain**.
   - Check the **Enforce HTTPS** box once DNS record propagation completes.

---

### Step 3: Option B - Hosting via GitHub Actions (Alternative Modern Setup)

If you prefer building directly on GitHub's infrastructure using GitHub Actions:

1. Create a file `.github/workflows/deploy.yml` in your project with the following content:

```yaml
name: Deploy SysArc Website to GitHub Pages

on:
  push:
    branches: [ main ]

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: 'pages'
  cancel-in-progress: true

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build site
        run: npm run build

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

2. Commit and push this workflow file to `main`.
3. In GitHub Repository **Settings** > **Pages**, set **Source** to **GitHub Actions**.

---

## 6. Local Development Workflow

```bash
# Clone the repository
git clone https://github.com/sysarc-svn/sysarcusinc.git
cd sysarcusinc

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---
*Documentation maintained by SysArc US INC Engineering Team.*
