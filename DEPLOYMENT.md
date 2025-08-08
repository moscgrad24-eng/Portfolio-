# GitHub Pages Deployment Guide

## Files Created for Deployment

I've created the following files to enable GitHub Pages deployment:

### 1. `.github/workflows/deploy.yml`
- GitHub Actions workflow for automated deployment
- Builds the client-side application and deploys to GitHub Pages
- Triggers on pushes to the `main` branch

### 2. `client/package.json`
- Simplified package.json for the client-only build
- Contains essential dependencies for the React application

### 3. `client/vite.config.ts`
- Vite configuration optimized for GitHub Pages
- Uses relative paths for proper asset loading
- Includes path aliases for imports

### 4. `client/tsconfig.json` & `client/tsconfig.node.json`
- TypeScript configuration files for proper compilation

## Deployment Steps

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Add portfolio website"
   git push origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Navigate to Settings > Pages
   - Under "Source", select "GitHub Actions"

3. **Automatic Deployment:**
   - The workflow will automatically build and deploy your site
   - Your portfolio will be available at: `https://[username].github.io/[repository-name]/`

## What the Workflow Does

1. Checks out your code
2. Sets up Node.js environment
3. Installs dependencies
4. Builds the client application
5. Deploys to GitHub Pages

Your portfolio is now ready for GitHub deployment!