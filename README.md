# lokshin.co

Static personal site. No build step.

- `index.html` home, `blog.html` (essays and projects), `subscribe.html` (email sign-up form that posts to Substack), `about.html`, `404.html`; `writing.html` and `projects.html` only redirect to the blog
- `style.css` shared styles (colors are CSS variables at the top)
- `CNAME` tells GitHub Pages the custom domain
- Edit the entries in blog.html, commit, and the site redeploys.

## Marin preview

The redesign lives on `marin-redesign`; do not merge or deploy until reviewed.
Run `python3 -m http.server 8000` in this directory and open http://localhost:8000.

The footer uses `img/marin-graphic-clear.avif`, an animation clean plate made from
the approved graphic-novel artwork. Its baked-in fog was removed so the actual
illustrated cloud shapes can move. The original illustrated and photographic
assets remain available in `img/`.

`fog.js` animates opaque ivory cloud contours with printed halftone texture. Separate
copies of the landscape mask the clouds behind the middle and foreground hills.
The cloud silhouettes curl and deform as they drift, without blur or transparency.
Animation pauses when the footer is off screen or the tab is hidden; reduced-motion
mode displays a still composition. Fonts are self-hosted in `fonts/editorial.css`.

The masthead uses `img/jacob-lokshin-wordmark.svg`, preserving the regular lettering
from the approved rendered study as a transparent graphic. The name remains
available as accessible text; body and navigation continue to use web fonts.

Blog rows pair text with inline SVG doodles: drifting espresso steam and a coffee
drop, plus a gently rocking offer scale. CSS loops stop for reduced-motion preferences.

Production artwork uses AVIF at its original pixel dimensions. The wordmark embeds
only the visible crop. WOFF2 fonts retain the site's characters and selected weights.
The original full-size assets remain in local branch `marin-redesign-original-assets`.
