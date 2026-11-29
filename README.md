# lokshin.co

Static personal site. No build step.

- `index.html` home, `blog.html` (essays and projects), `subscribe.html` (email sign-up form that posts to Substack), `about.html`, `404.html`; `writing.html` and `projects.html` only redirect to the blog
- `style.css` shared styles (colors are CSS variables at the top)
- `CNAME` tells GitHub Pages the custom domain
- Edit the entries in blog.html, commit, and the site redeploys.

## Marin preview

The redesign lives on `marin-redesign`; do not merge or deploy until reviewed.
Run `python3 -m http.server 8000` in this directory and open http://localhost:8000.

The footer uses `img/marin-headlands.jpg`, generated with the built-in image tool:
"Hyper-realistic fine-art panoramic photograph of spring green Marin Headlands,
layered grassy coastal ridgelines, thin marine fog in the valleys, early morning
warm light, clear pale ivory sky (#FAF5ED), no buildings, water, roads, people or text."

`img/fog-texture.svg` supplies a tileable translucent fog texture. Two independently
moving CSS layers repeat seamlessly in 75- and 110-second loops. The landscape stays
still. `prefers-reduced-motion: reduce` stops both layers. Fonts are self-hosted in
`fonts/editorial.css` so the layout works without Google Fonts access.
