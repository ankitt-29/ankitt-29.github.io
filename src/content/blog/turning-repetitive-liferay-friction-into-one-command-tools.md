---
title: 'Turning Repetitive Liferay Friction Into One-Command Tools'
seoTitle: 'Turning Liferay Friction Into CLI Tools | Ankit Hadiyal'
description: 'Notes on how everyday bottlenecks in React client extensions and OSGi module deployments turned into two small, practical tools for Liferay developers.'
publishedAt: 2026-12-06
category: 'Liferay'
tags: ['Liferay DXP', 'OSGi', 'Client Extensions', 'Developer Tooling']
draft: false
---

Most developer tools do not start as big architectural plans. They start with an annoyance you hit three times in the same week.

On Liferay projects, two manual steps kept showing up across workspaces: waiting on rebuild-and-redeploy cycles during React client extension work, and guessing the right deployment order when multiple OSGi modules depend on each other.

> This is a starter article in `src/content/blog/`. To add a new post later, create another `.md` file in that folder with the same frontmatter. No component or route edits required.

## 1. Cutting out the slow client extension loop

When you work on a React client extension, small UI adjustments can turn into a 20 to 30 second Gradle rebuild and redeploy cycle. Liferay's documented `client-extension.dev.yaml` setup removes the Gradle redeploy, though React custom elements still reload the whole page unless Vite's client, React Refresh, CORS, and runtime-shared imports are wired in the right order.

That repeated setup led to [`liferay-cx-hmr-setup`](https://www.npmjs.com/package/liferay-cx-hmr-setup):

```bash
npx liferay-cx-hmr-setup
```

One run scans a workspace for Vite-based client extensions, assigns free local ports, generates the dev configuration, and keeps Liferay's runtime imports out of the Vite bundle, leaving production builds untouched.

## 2. Removing guesswork from OSGi deployment order

On the backend side, deploying multiple OSGi modules together often fails when a dependent bundle starts before the module it relies on is active. Doing it by hand works once, then becomes tedious across every build.

To automate that order, I built [`io.github.ankitt-29.deploy-ordered`](https://plugins.gradle.org/plugin/io.github.ankitt-29.deploy-ordered):

```bash
./gradlew deployOrdered
```

It maps dependencies across your workspace modules, deploys them in waves, and checks through the Gogo shell that each wave is active (or resolved for fragments) before moving on.

## Adding future posts here

Whenever I write a new guide on Liferay integrations, Java services, or workspace tooling, adding a Markdown file to `src/content/blog/` automatically:

- Publishes it to `/blog` and `/blog/<slug>`
- Updates category filters and reading time
- Includes the URL in `/sitemap-index.xml` and `/rss.xml`
- Emits `BlogPosting` and `BreadcrumbList` structured data for search engines

If you want the full walkthroughs for either tool mentioned above, you can read them on [Liferay Dev](https://liferay.dev/b/no-more-rebuild-and-redeploy-instant-hot-reload-for-liferay-react-client-extensions).
