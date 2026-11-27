# ARK Mental Wellness Center — arkmwc.com

*Where the Water Meets the Stone.*

Phase 1 of the ARK Mental Wellness Center website. A Jekyll site hosted free on GitHub Pages.

- **Preview:** https://airronkennedy.com/arkmwc/ (airronkennedy.github.io/arkmwc/ redirects here)
- **Future home:** https://arkmwc.com (see [DNS.md](DNS.md))

## What's here

| Path | What it is |
|---|---|
| `_config.yml` | Site title, URLs, contact email, Formspree form ID, social links |
| `_data/navigation.yml` | Main menu, in brief order. `phase: 2` shows a "Soon" tag |
| `_data/quicknav.yml` | The four links always on screen on phones |
| `_layouts/` | `default` (frame), `page`, `post` (KLIT News), `coming-soon` (Phase 2 stubs) |
| `_includes/` | Header, nav, footer, crisis bar, **disclaimer** (shown on every page) |
| `_posts/` | KLIT News stories |
| `assets/css/main.css` | All styles. Brand colors are at the top |
| `assets/js/main.js` | Mobile menu and KLIT News search/filter |
| `*.md` | One file per page |

Phase 1 pages: Home, About ARK, Meet the Founder, Veterans and Families, Resilience Story (+ Community Alliances), Partner With Us, KLIT News, Resources and Crisis Help, Contact, Privacy Policy.
Phase 2 / later pages exist as "coming soon" stubs so the menu never breaks.

## Editing a page (no tools needed)

1. On GitHub, open the page file (for example `founder.md`).
2. Click the pencil icon.
3. Edit the text. `## ` starts a heading. `**bold**`. `[link text](https://...)`.
4. Click **Commit changes**. The site updates in about a minute.

Look for `<!-- DRAFT: confirm with Anthony -->` and `TODO` comments. Those mark text that needs Anthony's words or a real value.

## Adding a KLIT News story

Create a file in `_posts/` named `YYYY-MM-DD-short-title.md`:

```markdown
---
title: "Story headline"
date: 2026-12-01 09:00:00 -0800
categories: [Military and Veteran Affairs]
label: Verified Fact        # Verified Fact, Emerging Hypothesis, Historical Tradition, Personal Experience, Interpretation, Editorial Note
featured: true              # optional: shows on the homepage
excerpt: "One or two sentences for the archive and homepage."
sources:
  - title: "Source name"
    url: "https://example.gov/document"
---

Story text here.
```

Categories used by the archive filter: Investigative Reporting, UAP and Disclosure, Military and Veteran Affairs, Government Transparency, Science, History, Geopolitics, Environment, Community, Opinion, Creative Work, Satire.

Delete `_posts/2026-11-27-welcome-to-klit-news.md` (placeholder) once real stories exist.

## Turning on the forms

GitHub Pages is static, so forms use [Formspree](https://formspree.io) (free tier; spam honeypot included).

1. Create a Formspree account and a form, using the email where ARK should receive messages.
2. Copy the form ID (the part after `/f/`).
3. Put it in `_config.yml` → `formspree_id: "abcdwxyz"`.
4. Put the public contact email in `contact_email:` (shown on Contact and as the fallback).

Until both are set, forms show a "not connected yet" notice and do not submit.

## Images

- `assets/img/ark-logo.jpg` and the favicons come from the original ARK logo (Est. 2016).
- The homepage hero is original CSS + SVG art (water, stone, forest, mountains, night sky). To use a photo, add a licensed image at `assets/img/hero.jpg` and follow the `IMAGE SLOT` comment in `assets/css/main.css`.
- Founder portrait slot: see the comment at the top of `founder.md`.

## Running locally (optional)

```bash
bundle install
bundle exec jekyll serve   # http://localhost:4000/arkmwc/
```

## Letting Anthony edit alone (CMS options)

GitHub Pages can't run a server, but these free tools give a point-and-click editor on top of this repo:

- **Pages CMS** (pagescms.org): sign in with GitHub, edit pages and posts in a form. No setup in the repo beyond a `.pages.yml` config. Easiest option.
- **Decap CMS** (formerly Netlify CMS): an `/admin` editor inside the site. Needs a small OAuth helper for GitHub login.
- **Prose.io** / GitHub's web editor: simplest, edits Markdown directly.

Backups: every change is a Git commit, so full history is kept automatically. Admin login is GitHub's (turn on two-factor authentication).

Later phases (search across the whole site, Digital Library, newsletter, multilingual) are planned with static-friendly tools: Pagefind or Lunr for search, Substack embed for the newsletter, Jekyll `lang` folders for translations.

## Moving to arkmwc.com

See [DNS.md](DNS.md). When the domain is live: set `url: "https://arkmwc.com"` and `baseurl: ""` in `_config.yml`, and add a `CNAME` file containing `arkmwc.com`.

---

ARK Mental Wellness Center provides education, advocacy, and community support. It does not provide licensed clinical treatment, diagnosis, or therapy. In a crisis, call or text 988. Veterans press 1.
