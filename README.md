# FM Maia

[Visit www.fmmaia.pt](https://www.fmmaia.pt/)

A side project for FM Maia, a family-run construction company in Guimarães, Portugal. The single-page site introduces the company in European Portuguese, describes its residential and non-residential construction work, and lets visitors contact the company by email.

## Run locally

The site uses HTML, CSS, vanilla JavaScript and inline SVG. There is no build step or package installation. With Python 3 installed, run the following from the repository root.

```sh
python3 -m http.server 4002 --bind 127.0.0.1
```

Open [the local site](http://127.0.0.1:4002/). Serving the repository root keeps paths such as `/css/style.css` and `/assets/` working.

## Where to make changes

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Page content, contact links, inline illustrations and structured data |
| [css/style.css](css/style.css) | Layout, typography and responsive styles |
| [js/main.js](js/main.js) | Footer navigation, cookie preferences and analytics |
| [assets/](assets/) | Company logo and site icon |
| [robots.txt](robots.txt) and [sitemap.xml](sitemap.xml) | Search engine discovery |

Google Analytics loads only after consent on `fmmaia.pt` or `www.fmmaia.pt`. The [local cookie settings](http://127.0.0.1:4002/#cookies) let you test preference changes without sending analytics data.

## Deployment

GitHub Pages publishes the root of `main` to [www.fmmaia.pt](https://www.fmmaia.pt/). [CNAME](CNAME) sets the custom domain and [.nojekyll](.nojekyll) tells Pages to serve the static files directly.

Before pushing, check the page at mobile and desktop widths, verify the email link, and open the privacy, terms and cookie sections from the footer.
