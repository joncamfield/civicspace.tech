# CivicSpace.tech: Jekyll + Minimal Mistakes

A re-creation of [civicspace.tech](https://civicspace.tech) on the
[Minimal Mistakes](https://mmistakes.github.io/minimal-mistakes/) theme.

## Run it

```bash
bundle install
bundle exec jekyll serve
```

GitHub Pages: use a GitHub Actions workflow with the Gemfile, or comment out `theme:` in
`_config.yml` and enable `remote_theme:` for the classic branch build.

## How it maps to the original

| Original | Here |
|---|---|
| Technology list + filter | Feature rows on the home page (`_includes/technology-rows.html`); no filter |
| Filter by Principle / SDG | Tag pages: `/principles/<slug>/` and `/sdgs/<slug>/`, each listing the tagged technologies |
| Principles / SDG pages | `/principles-for-digital-development/` and `/sustainable-development-goals/`, generated from the tag collections |
| Technology page nav | Minimal Mistakes sticky table of contents |

## Content model

- `_technologies/*.md`: one file per technology. `tags:` holds Principle and SDG **titles exactly as
  they appear** in `_principles/` and `_sdgs/` (`title:` field). Optional `see_also:` lists technology slugs.
- `_principles/*.md`, `_sdgs/*.md`: each file is a tag. Add a file to add a tag; its page is created automatically.
- `_includes/page__taxonomy.html` overrides the theme's footer tag list so tags link to these pages.

## Still to do

- **Technology page bodies** are stubs (marked with a yellow notice). 5G has its intro and questions migrated.
- **Descriptions** on the technology pages (other than 5G) are placeholder one-liners; replace with the originals.
- **Tags** were derived from the Principles and SDG pages on the live site. Disinformation, XR/AR/VR,
  Generative AI and Satellite Systems are not listed under any principle or goal there, so they are untagged.
- Teaser images in `assets/images/tech/` are generated placeholders. Swap in real images.
- COVID-19 page, partner logos and the Spanish/French versions are not included.
- Verify the CC-BY-SA license version before publishing.
