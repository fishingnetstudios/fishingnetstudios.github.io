# Fishingnet Studios

Static homepage for [Fishingnet Studios](https://github.com/fishingnetstudios). The site uses HTML, CSS and browser JavaScript with local fonts and artwork. No build step or API key is required.

## Preview

Serve the repository root over HTTP, for example with `npx serve .`, and open the local URL it prints. Test the project links, motion control and both brand kit downloads. The dusk banner (`assets/studio-banner.png`) and day banner (`assets/studio-banner-day.png`) are 2176 × 612 PNGs (32:9).

## Publish to GitHub Pages

1. In [Pages settings](https://github.com/fishingnetstudios/fishingnetstudios.github.io/settings/pages), select **GitHub Actions** as the source.
2. Push the homepage files, assets and workflow to `main`. The [deployment workflow](.github/workflows/pages.yml) checks the JavaScript and local asset paths, stages public files and deploys the Pages artifact.
3. Check **Actions → Deploy Fishingnet Studios** for the deployment URL. Verify [the homepage](https://fishingnetstudios.github.io/) and test the three community links. Use **Run workflow** on main to redeploy manually.

Project summaries and referral URLs are maintained in `index.html`. Update them when the linked projects or partnerships change. Jersey 10 and Space Grotesk are bundled with their licenses in `assets/`.
