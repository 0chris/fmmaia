# FM Maia

[Visit www.fmmaia.pt](https://www.fmmaia.pt/)

A side project for FM Maia, a family-run construction company in Guimarães, Portugal. The single-page site introduces the company in European Portuguese, describes its residential and non-residential construction work, and lets visitors request a quote by email.

## Run locally

The site uses HTML, CSS, vanilla JavaScript and inline SVG. There is no build step or package installation. With Python 3 installed, run the following from the repository root.

```sh
python3 -m http.server 4002 --bind 127.0.0.1
```

Open [the local site](http://127.0.0.1:4002/). Serving the repository root keeps paths such as `/css/style.css` and `/assets/` working.

## Test quote requests

The live site uses a `mailto:` link. **Pedir orçamento por email** opens the visitor’s email app with the recipient and subject filled in. The website itself does not send the message.

To try the form without sending email, open the [local simulator](http://127.0.0.1:4002/?simular=1#contacto). It requires a local hostname, port `4002` and the query parameter `simular=1`. Use fictional details.

1. Submit an incomplete form to check field validation.
2. Fill in the required fields, select **Simular falha no envio** and submit. Check that the form displays an error.
3. Clear the checkbox and retry. The confirmation should read **Simulação concluída**.

## Where to make changes

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Page content, contact links, inline illustrations and structured data |
| [css/style.css](css/style.css) | Layout, typography and responsive styles |
| [js/main.js](js/main.js) | Footer navigation, cookie preferences and analytics |
| [js/quote.js](js/quote.js) | Quote form validation, submission states and local simulation |
| [assets/](assets/) | Company logo and site icon |
| [robots.txt](robots.txt) and [sitemap.xml](sitemap.xml) | Search engine discovery |

Google Analytics loads only after consent on `fmmaia.pt` or `www.fmmaia.pt`. The [local cookie settings](http://127.0.0.1:4002/#cookies) let you test preference changes without sending analytics data.

## Deployment

GitHub Pages publishes the root of `main` to [www.fmmaia.pt](https://www.fmmaia.pt/). [CNAME](CNAME) sets the custom domain and [.nojekyll](.nojekyll) tells Pages to serve the static files directly.

Before pushing, check the page at mobile and desktop widths, verify the email link, and open the privacy, terms and cookie sections from the footer.
