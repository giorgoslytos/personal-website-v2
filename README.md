# Personal Website

## Requirements

- Node.js 26 or newer
- Yarn 1

## Development

Install dependencies and start the Vite development server:

```sh
yarn install
yarn start
```

The app runs at [http://localhost:5173](http://localhost:5173).

## Firebase Hosting

The Firebase project is selected in `.firebaserc`. The Hosting target `main`
maps to the `georgelitos` site, and Firebase deploys the Vite `build` directory
as configured in `firebase.json`.

### Environment variables

The Firebase web config uses the `REACT_APP_FIREBASE_*` variable names listed
in `.env.example`.

- For local development, copy `.env.example` to `.env.local` and fill in the
  values. `.env.local` is git-ignored.
- The GitHub Actions deploy workflow reads the same variable names from
  repository Actions variables.

These are frontend build-time settings: Vite embeds them in the browser bundle.
Do not put private credentials or service-account keys in these variables.

### Deploy

From the project directory:

```sh
npx firebase-tools@latest login
yarn build
npx firebase-tools@latest deploy --only hosting:main
```

The login step is needed once per machine/account. The deploy command uploads
the contents of `build` to the `georgelitos` Hosting site. GitHub/CI deploys
run automatically on pushes to `master` and deploy to the same Hosting target.

### GitHub Actions setup

In the repository's **Settings → Secrets and variables → Actions**, add the
eight `REACT_APP_FIREBASE_*` entries from `.env.example` as repository
variables. Add a `FIREBASE_SERVICE_ACCOUNT` repository secret containing the
JSON key for a service account with permission to deploy Firebase Hosting.
Never commit the service-account key.
The workflow will fail to deploy until these repository variables and the
service-account secret have been added.

Live site: [https://georgelitos.firebaseapp.com](https://georgelitos.firebaseapp.com)

## Scripts

- `yarn start` starts the development server.
- `yarn test` runs the tests once.
- `yarn test:watch` runs the tests in watch mode.
- `yarn build` writes the production bundle to `build`.
