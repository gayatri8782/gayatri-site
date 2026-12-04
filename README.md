# Gayatri | ADHD Family Coach: website

A  bilingual (English and Tamil) website and blog built with [Astro](https://astro.build).
It is hosted free on GitHub Pages, and Gayatri edits it in her browser with [Pages CMS](https://pagescms.org).
She never needs to touch code.

## What's in it

| Page | English | Tamil |
| --- | --- | --- |
| Home | `/` | `/ta/` |
| Blog list and articles | `/blog/` | `/ta/blog/` |
| About (editable in the CMS) | `/about/` | `/ta/about/` |
| Free guide (email list) | `/guide/` | `/ta/guide/` |
| Coaching (opening soon) | `/coaching/` | `/ta/coaching/` |
| Contact | `/contact/` | `/ta/contact/` |
| Privacy, Disclaimer | `/privacy/`, `/disclaimer/` | `/ta/privacy/`, `/ta/disclaimer/` |

The two sample articles, the About page and the privacy and disclaimer pages are **starting drafts**.
Gayatri should read and rewrite them in her own words before the site goes public.

## One-time setup (Siddharth, about 30 minutes)

1. **Create a GitHub account for Gayatri** (if she doesn't have one) and a new repository, e.g. `gayatri-site`.
   Add her as a collaborator with write access if the repository is under your account.
2. **Upload this folder** to the repository (or `git init`, `git add .`, `git commit`, `git push`).
3. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
   Every push now publishes the site automatically (the workflow is in `.github/workflows/deploy.yml`).
4. **Custom domain (recommended).** Buy the domain, then in **Settings → Pages → Custom domain** enter it
   and follow GitHub's DNS instructions. Then add a repository variable (**Settings → Secrets and variables →
   Actions → Variables**) named `SITE_URL` with the full address, e.g. `https://gayatricoach.com`.
   Without a custom domain the site runs at `https://<user>.github.io/<repo>/`; that works, but images
   inserted inside article text may not show, so use a custom domain before publishing real posts.
5. **Connect the editor.** Gayatri goes to <https://app.pagescms.org>, signs in with GitHub,
   and opens the repository. The menu on the left comes from `.pages.yml`.
6. Fill in **Contact details and links** in the editor: her email, and later the WhatsApp Channel,
   Instagram, YouTube and email-list links.

## How Gayatri writes a post

1. Open <https://app.pagescms.org> and choose the site.
2. Click **Blog posts in English** or **Blog posts in Tamil**, then **New entry**.
3. Fill in the title, a short summary, the topic and the **Web address**: a few English words with hyphens,
   like `morning-routine`. Use the same web address for both language versions of an article.
4. Write the article in the editor. Use **Heading 2** for section titles, and the list buttons for lists.
5. New posts start as **Draft**, which keeps them hidden. When it's ready, untick **Draft** and click **Save**.
6. The website updates by itself within about two minutes.

To change the About page or contact details, open those items in the same menu and click **Save**.

## Working on the code (Siddharth)

```sh
npm install
npm run dev       # local preview at http://localhost:4321
npm run build     # production build in dist/
```

- Fixed website text in both languages lives in `src/i18n.ts`.
- Colours, fonts and layout are in `src/styles/global.css` (the design notes are at the top).
- The kolam drawing is generated in `src/components/Kolam.astro`.
- Blog posts are Markdown files in `src/content/blog/en` and `src/content/blog/ta`.
- Fonts (Marcellus, Mukta Malar, Noto Serif Tamil) are bundled from Fontsource, so no Google Fonts requests are made.
