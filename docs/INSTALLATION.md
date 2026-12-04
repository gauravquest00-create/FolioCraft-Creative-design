FolioCraft — Installation Guide

Follow these steps to unzip, install, and run FolioCraft — Creative Edition on your local machine in under 2 minutes.

1. Prerequisites

Ensure the following tools are installed on your system:

Node.js 18.17+ (recommended: Node 18 LTS or 20 LTS)

npm 9+ (bundled automatically with Node.js)

Code Editor: VS Code (recommended)

Verify your versions in Terminal / PowerShell:

node -v
npm -v



If Node.js is not installed, download the latest LTS release from nodejs.org.

2. Step-by-Step Local Setup

Step 1: Unzip the Package

Extract foliocraft-creative-edition.zip into your workspace directory.

Open the extracted folder and verify that package.json, postcss.config.js, and src/app/page.js sit directly inside it:

foliocraft-creative-edition/
├── package.json
├── postcss.config.js
├── next.config.mjs
├── public/
└── src/
    └── app/
        └── page.js



Windows tip: If extracting created a double-nested folder (foliocraft-creative-edition/foliocraft-creative-edition/), open the inner folder before running commands.

Step 2: Open Terminal in the Project Root

cd foliocraft-creative-edition



Step 3: Install Dependencies

npm install



This installs next, react, react-dom, lucide-react, and ESLint development dependencies.

Step 4: Start the Development Server

npm run dev



Open http://localhost:3000 in your browser. Any changes inside src/ reload automatically.

(If port 3000 is already in use, run npm run dev -- -p 3001 and open http://localhost:3001.)

Step 5: Test the Production Build

Before deploying, verify that the production bundle compiles with zero errors:

npm run build
npm run start



3. Available Scripts

Command

Description

npm run dev

Starts the Next.js development server with hot reload on http://localhost:3000

npm run build

Compiles and optimizes the production build into .next/

npm run start

Serves the compiled production build locally

npm run lint

Runs Next.js ESLint checks across the codebase

4. Troubleshooting

Error: Couldn't find any pages or app directory
You are running npm run dev in the wrong folder or inside a double-nested extracted directory. Run ls src (macOS/Linux) or dir src (Windows) and make sure app is listed inside src.

Error: Your custom PostCSS configuration must export a plugins key
Ensure postcss.config.js exists in the project root with:

module.exports = {
  plugins: {},
};



Remove any leftover postcss.config.mjs or .postcssrc files in the project root, then restart npm run dev.

Port 3000 already in use (EADDRINUSE)
Stop the other running server or start FolioCraft on another port:

npm run dev -- -p 3001



5. Next Steps

Once the site is running locally:

Personalize your profile, projects, and live links using docs/CUSTOMIZATION.md.

Connect your Google Sheets contact form using docs/CONTACT-FORM-SETUP.md.

Deploy live to Vercel, Netlify, or a VPS using docs/DEPLOYMENT.md.