# BuildPro Construction Homepage

A beginner-friendly React single-page recreation inspired by the construction homepage reference supplied in the UI development task.

## Technology
- React
- JavaScript
- HTML / JSX
- CSS
- Vite (development server and build tool)

## Requirements
- Node.js 18 or newer
- npm

## Installation
```bash
npm install
```

## Run locally
```bash
npm run dev
```
Open the local URL shown in the terminal (usually http://localhost:5173).

## Build
```bash
npm run build
```
The production files are created in the `dist` folder.

## Deployment
Push this folder to a GitHub repository and import it into Vercel or Netlify. Use `npm run build` as the build command and `dist` as the output directory.

## Dependencies
- react
- react-dom
- vite
- @vitejs/plugin-react

## Assumptions
- This is a frontend-only demonstration. No backend or database was requested.
- The quote form shows a success message in the browser; it does not send an email or save data.
- Some photographs are loaded from public image URLs, so an internet connection is required to display them.
- The layout, section order and general visual style are based on the reference homepage. Text and branding are recreated for a sample company called BuildPro.

## Known limitations
- This is a close visual recreation, not a pixel-perfect copy of the original WordPress theme.
- The video link is replaced with an in-page navigation action.
- Project cards and service links are sample interactions.
- Replace the sample company details and images before final submission if needed.
