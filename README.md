# Nisar Ahmad · Portfolio

Personal portfolio of a Computer Science student focused on backend engineering, cloud computing and databases.

**[Live site →](https://nisar-ai.github.io/)**

[![Live site](https://img.shields.io/badge/Live_site-online-17f5c0?labelColor=03231f)](https://nisar-ai.github.io/)
![Next.js](https://img.shields.io/badge/Next.js-static_export-03231f)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-deployed-03231f)

## About

I am **Nisar Ahmad**, a BS Computer Science student at COMSATS University Islamabad, Sahiwal Campus.
My focus is backend engineering, cloud computing and databases.
This repository holds the **built static export** of my Next.js portfolio. The source code (`package.json`, components, configuration) is not included here.

## Preview

![Nisar Ahmad: BS Computer Science, Backend and Cloud Systems](og-image.jpg)

## What is on the site

The home page has these sections: **Hero and About**, **Skills**, **Projects**, **Certificates**, **Education** and **Contact**.

Five case studies have their own pages:

| Case study | About |
| --- | --- |
| [CloudTrace Lab](https://nisar-ai.github.io/case-studies/cloudtrace-lab/) | Discrete-event microservice simulator |
| [ScamShield AI](https://nisar-ai.github.io/case-studies/scamshield-ai/) | Multilingual cybersecurity awareness platform |
| [Token Bucket Rate Limiter](https://nisar-ai.github.io/case-studies/token-bucket-rate-limiter/) | Serverless rate limiting with a live traffic simulator |
| [MediTrack](https://nisar-ai.github.io/case-studies/meditrack/) | Hospital management system on Oracle and Flask |
| [UniCore](https://nisar-ai.github.io/case-studies/unicore/) | Interactive Oracle SQL learning platform |

## Tech stack

Technologies used by this website (each case study lists its own):

- **Framework:** Next.js (static export) and React
- **Styling:** Tailwind CSS, plus a custom stylesheet (`styles-enhance.css`)
- **UI and motion:** Radix UI, Lucide icons, Motion, plus vanilla JavaScript (`enhance.js`)
- **Fonts:** Bricolage Grotesque, Geist and Geist Mono (self-hosted)
- **Contact form:** Web3Forms
- **Hosting:** GitHub Pages

## Repository structure

```text
.
├── index.html              Home page
├── index.txt               Next.js page data used for client-side navigation
├── case-studies/           One folder per case study
├── certs/                  Certificate images and their thumbnails
├── _next/                  Compiled CSS, JavaScript and fonts
├── styles-enhance.css      Visual design layer on top of the compiled styles
├── enhance.js              Scroll reveals and navigation effects
├── 404.html, 404/          "Page not found" page
├── Nisar_Ahmad_CV.pdf      CV
├── nisar-ahmad.jpg         Profile photo
├── og-image.jpg            Image shown when the site is shared
├── favicon*, *icon*.png    Browser and device icons
├── site.webmanifest        Web app manifest
├── sitemap.xml             List of pages for search engines
├── robots.txt              Crawler rules
├── 6ced9942…c1db.txt       Verification key file (keep it)
└── .nojekyll               Turns off Jekyll processing
```

**Why `.nojekyll` matters:** GitHub Pages runs Jekyll by default, which ignores folders starting with an underscore. This file turns that off, so `_next/` is served.

## Deployment

GitHub Pages serves this repository from the **`main` branch, root folder**. A push to `main` publishes the change, usually within a few minutes.

```bash
git add .
git commit -m "Describe your change"
git push origin main
```

> **Note:** a new export from the Next.js source replaces the HTML files. Add these two lines back before `</head>` in every page, and keep `styles-enhance.css` and `enhance.js` in the root:
>
> ```html
> <link rel="stylesheet" href="/styles-enhance.css"/>
> <script src="/enhance.js" defer></script>
> ```

## SEO and accessibility

- Structured data (JSON-LD), canonical URLs and social sharing tags
- `sitemap.xml` and `robots.txt`
- Responsive design
- Dark and light modes
- Skip-to-content link and visible keyboard focus
- Support for the reduced-motion setting

## Honesty note

Most projects were built with AI coding assistance, which I review and test (CloudTrace Lab was not).

## Contact

- [Contact section of the live site](https://nisar-ai.github.io/#contact)
- [LinkedIn](https://www.linkedin.com/in/nisarahmad313/)
- [GitHub](https://github.com/nisar-ai)

---

© 2026 Nisar Ahmad. All rights reserved.
