# My First Steps Daycare

Website for **My First Steps Daycare** in San Francisco's Outer Sunset neighborhood ([myfirststepsdaycare.com](https://myfirststepsdaycare.com)).

## Tech Stack

- **React 19** + **React Router 7**
- **Vite 8** (development server & production bundler)
- **Sass** with CSS custom properties for responsive desktop and mobile styling
- **Vitest 5** + **React Testing Library** for unit and integration tests
- **ESLint 10** (flat config) for linting
- **Firebase Hosting** for production hosting

## Prerequisites

- Node.js `>= 22.12.0`
- npm `>= 10`

## Available Scripts

- `npm run dev` (or `npm start`): Start the Vite development server.
- `npm test`: Run the Vitest test suite once.
- `npm run test:watch`: Run Vitest in watch mode.
- `npm run lint`: Run ESLint across the repository.
- `npm run lint:fix`: Auto-fix ESLint issues where possible.
- `npm run build`: Build the production bundle into `build/`.
- `npm run preview`: Preview the production build locally.

## CI/CD (GitHub Actions)

- **PR Validation** (`.github/workflows/pr-check.yml`): Runs `npm run lint`, `npm test`, and `npm run build` on pull requests targeting `main`.
- **Deploy to Firebase Hosting** (`.github/workflows/deploy.yml`): Runs sequentially (`concurrency.group: deploy-firebase`, `cancel-in-progress: false`) on pushes to `main` and deploys `build/` to the `my-first-steps-daycare` Firebase project.
  - Requires the `FIREBASE_DEPLOY_TOKEN` repository secret in GitHub Settings → Secrets and variables → Actions.
