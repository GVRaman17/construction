# BuildPro Construction Homepage

A responsive, single-page construction company homepage built with React.js, JavaScript, HTML (JSX), CSS, and Vite. The project recreates the layout and general visual style of the construction homepage reference provided in the UI development task.

## 1. Project Overview

The website is a frontend-only Single Page Application (SPA). It contains the homepage sections below:

- Header and navigation
- Hero section
- Features
- About the company
- Construction services
- Consultation banner
- Construction process
- Latest projects
- Request a quote form
- Testimonials
- Partner logos
- Footer

The page is designed to work on desktop, tablet, and mobile screen sizes.

## 2. Technology Used

- React.js
- JavaScript (ES6)
- HTML / JSX
- CSS
- Vite

## 3. Project Structure

```text
construction-homepage/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    └── style.css
```

## 4. Requirements

Install the following before running the project:

- Node.js 18 or newer
- npm
- Visual Studio Code (recommended)

Check your installed versions:

```bash
node -v
npm -v
```

## 5. Installation Instructions

Clone the GitHub repository:

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

Open the project folder:

```bash
cd construction-homepage
```

Install dependencies:

```bash
npm install
```

## 6. Development Command

Start the local development server:

```bash
npm run dev
```

Open the local URL shown in the terminal. Vite normally uses:

```text
http://localhost:5173
```

## 7. Build Command

Create the production build:

```bash
npm run build
```

The production-ready files are generated in the `dist/` folder.

To preview the production build locally:

```bash
npm run preview
```

## 8. Environment Configuration

This project currently does not require environment variables, API keys, or a `.env` file.

- No backend server is connected.
- No database connection is configured.
- Images are loaded from external image URLs and therefore require an internet connection.
- Do not add passwords, private keys, or other secrets to the source code or public GitHub repository.

If environment variables are added in a future version, create a `.env` file in the project root and use the `VITE_` prefix for values that must be available in the browser. Never put secret credentials in `VITE_` variables because frontend values are public.

Example only (not currently required):

```env
VITE_API_BASE_URL=https://example.com/api
```

## 9. Brief API Documentation

There is currently no external API or backend integration in this project.

| Feature | Current behaviour |
|---|---|
| Navigation | Moves to sections on the same page |
| Hero controls | Frontend interaction only |
| Project and service cards | Display sample content |
| Quote form | Shows a confirmation message in the browser |
| Data storage | No data is sent to or stored on a server |

### Quote Form

The quote form is currently a frontend demonstration. It does not submit data to an API, send emails, or save enquiries in a database.

No API endpoints, request methods, authentication, or response schemas are applicable in the current version.

## 10. Deployment Instructions

### Deploy using Vercel

1. Push the complete project to GitHub.
2. Sign in to [Vercel](https://vercel.com/) using GitHub.
3. Select **Add New → Project**.
4. Import this GitHub repository.
5. Configure the project:

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Root Directory | `./` |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

6. Click **Deploy**.
7. After deployment, copy the live website URL.

### Deploy using Netlify

1. Push the project to GitHub.
2. Sign in to [Netlify](https://www.netlify.com/).
3. Choose **Add new site → Import an existing project**.
4. Connect GitHub and select this repository.
5. Set the build command to `npm run build`.
6. Set the publish directory to `dist`.
7. Deploy the site.

## 11. GitHub Update Commands

After making changes to the project:

```bash
git add .
git commit -m "Update homepage"
git push origin main
```

If the GitHub repository is connected to Vercel or Netlify, a new deployment will normally start automatically after a push to the configured production branch.

## 12. Assumptions

- This is a frontend-only React SPA.
- BuildPro is sample branding used for this demonstration.
- Text, project details, and some images are sample content.
- External image URLs are used for photographs.
- The quote form is a visual demonstration and is not connected to a backend.

## 13. Known Limitations

- The implementation is a visual recreation and may not be an exact pixel-perfect copy of the reference website.
- The quote form does not send or store enquiries.
- No authentication, database, or backend API is included.
- External images require an internet connection.
- Some links and card interactions are demonstration interactions.

## 14. Project Links

- GitHub Repository: `<YOUR_GITHUB_REPOSITORY_URL>`
- Live Website: `<YOUR_VERCEL_OR_NETLIFY_URL>`

Replace the placeholders above with your actual repository and deployed website URLs before submission.

## 15. Submission

Submit the following items as requested in the assignment:

1. GitHub repository URL
2. Live Vercel or Netlify website URL
3. This README file with setup, environment, and API information

Send the links through WhatsApp to the contact number mentioned in the assignment, along with your name and phone number.
