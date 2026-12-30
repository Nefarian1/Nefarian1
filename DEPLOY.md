# Arcane Developer Institute — deployment guide

Target repository: `Nefarian1/Nefarian1` (the special GitHub profile repository).

## Files

- `README.md` — renders directly on the GitHub profile.
- `docs/` — responsive standalone GitHub Pages site.
- `.github/workflows/pages.yml` — deploys `docs/` to GitHub Pages on pushes to `main`.
- `.nojekyll` — disables Jekyll processing at the repository root (the Pages artifact is the `docs/` directory).

## Publish

1. Download and unzip this package.
2. Copy **all contents inside** the `arcane-profile` folder into the root of `Nefarian1/Nefarian1`, keeping the folder structure. Replace the existing `README.md` after making a backup if needed.
3. Commit and push to the `main` branch.
4. In GitHub, open **Settings → Pages**. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. Open **Actions** and wait for **Deploy Arcane Profile to GitHub Pages** to complete.
6. Your site should be available at `https://nefarian1.github.io/Nefarian1/`.

If GitHub Pages is already configured to deploy from a branch, change the source to **GitHub Actions** so it uses the included workflow.

## Customize

- Edit `README.md` to change the native profile content and featured repository links.
- Edit `docs/index.html` to change profile copy, study fields, featured projects, and roadmap.
- Edit `docs/assets/style.css` to adjust colors, spacing, typography, and responsive breakpoints.
- Edit `docs/assets/main.js` to change the GitHub username or API-driven profile data. The current username is `Nefarian1`.
- Replace the two `TODO` project cards in `README.md` and the two placeholder cards in `docs/index.html` with real repository names, descriptions, and URLs.

## Notes

- The website fetches public profile and repository data from the unauthenticated GitHub REST API. It can fall back to a link to the repository list if the API rate limit is reached.
- GitHub statistics cards and the contribution graph in the README use third-party image services. They may occasionally be unavailable; the profile text remains readable.
- The website uses no build step, package manager, or secret token. It is plain HTML, CSS, and JavaScript.
