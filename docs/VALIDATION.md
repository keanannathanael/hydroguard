# Validation checklist

GitHub Actions runs TypeScript type checking, unit tests, and a Next.js production build on pushes to main and pull requests.

The first workflow attempt failed during Node.js setup because npm caching was configured before a lockfile existed. The cache setting has been removed. The next workflow run will confirm whether dependency installation, type checking, tests, and the production build pass.
