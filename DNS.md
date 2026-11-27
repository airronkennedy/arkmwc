# Pointing arkmwc.com at GitHub Pages

Cutover started Nov 27, 2026. DNS is managed in Universe (DNSimple): apex ALIAS → `airronkennedy.github.io` (equivalent to the A/AAAA records below), `www` CNAME → `airronkennedy.github.io`.

Current records (archived Nov 27, 2026): apex A → 66.33.60.34 and 66.33.60.194 (Universe/Vercel); `www` CNAME → `univer.se`. No MX, SPF, DKIM, or DMARC records exist, so no email will break. If any MX or TXT records are added before the switch, keep them as they are.

## 1. Verify the domain with GitHub (prevents takeover)
GitHub → Settings (account) → Pages → **Add a domain** → `arkmwc.com`. Add the TXT record it shows (`_github-pages-challenge-airronkennedy.arkmwc.com`) at the registrar, then click Verify.

## 2. Update DNS at the registrar
Delete the old apex A records and the `www` CNAME to `univer.se`. Add:

| Type | Host | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | airronkennedy.github.io |

## 3. Update the site
- `_config.yml`: `url: "https://arkmwc.com"` and `baseurl: ""`
- Add a file named `CNAME` at the repo root containing one line: `arkmwc.com`
- Repo → Settings → Pages → Custom domain: `arkmwc.com` → Save (wait for the DNS check to pass)

## 4. HTTPS
Once the certificate is issued (minutes to 24 hours), tick **Enforce HTTPS**.

## 5. Check
`dig arkmwc.com +short`, `dig www.arkmwc.com +short`, then open https://arkmwc.com and https://www.arkmwc.com (www should redirect to the apex).

## 6. Universe
Remove the custom domain from Universe after the new site loads, and before Universe shuts down on Dec 31, 2026.
