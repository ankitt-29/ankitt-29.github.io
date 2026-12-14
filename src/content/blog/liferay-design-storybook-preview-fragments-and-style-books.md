---
title: 'Liferay Design Storybook: Preview Page Fragments and Compare Style Books in One Place'
seoTitle: 'Liferay Design Storybook: Preview Page Fragments & Compare Style Books | Ankit Hadiyal'
description: 'Preview Liferay DXP 2026.Q4 Page Fragments in isolation, test live configurations, compare Style Books side by side, and verify WCAG 2.1 contrast in one view.'
keywords: 'Liferay Design Storybook, Liferay Page Fragments preview, Liferay Style Book comparison, Liferay Client Extensions, Liferay DXP 2026.Q4, Liferay WCAG contrast checker, Liferay Design Libraries, LPD-39244'
publishedAt: 2026-12-09
category: 'Liferay'
tags: ['Liferay DXP 2026.Q4', 'Client Extensions', 'Page Fragments', 'Style Books', 'Accessibility', 'Developer Tooling']
draft: true
---

Verifying a custom Liferay Page Fragment across themes and screen sizes usually involves a lot of repetitive manual work. You create a scratch Content Page, drop the fragment onto the canvas, fill in test values, switch the page's Style Book, resize the browser, and repeat the whole cycle for every theme your portal supports.

When a project maintains multiple Style Books, such as light mode, dark mode, or separate sub-brand themes, small regressions slip through easily. A spacing tweak looks fine on desktop but breaks on mobile, or a subtle background token change drops text contrast below readable levels in a single theme.

[Liferay Design Storybook](/tools/liferay-design-storybook) is a Liferay DXP 2026.Q4+ Custom Element Client Extension that brings the isolated component workshop workflow directly inside Liferay. Instead of testing fragments across throwaway pages, developers, designers, and QA teams get a dedicated, read-only showroom to inspect fragments, tweak live configuration fields, compare Style Books side by side, and check accessibility contrast on a single screen.

## Why a Liferay-Native Storybook Makes Sense

Open-source Storybook (`storybook.js.org`) is a standard part of modern frontend development because it lets teams inspect UI components in isolation across different states, viewports, and themes. However, standard Storybook only works on local component source files in a frontend repository, so it has no awareness of Liferay's Page Fragments, fragment configurations, or portal-managed Style Books.

Liferay Design Storybook applies that same three-panel interaction model (component catalog on the left, live preview canvas in the center, and interactive controls on the right) specifically to Liferay's themeless architecture. You deploy it once as a standard Client Extension, place it on an internal page, and work directly with the real fragments and Style Books already living in your Liferay instance.

## What Liferay Design Storybook Does

The tool focuses on six practical capabilities that remove guesswork during fragment development and theme QA:

### 1. Visual Fragment Catalog by Site Scope

Browse all Fragment Sets and Page Fragments for a selected Liferay site from a searchable sidebar. Each entry displays its workflow status (`Approved` or `Draft`), giving teams a visual gallery instead of scanning plain admin lists.

### 2. Isolated Preview Sandbox

Every fragment renders inside its own isolated preview canvas, completely separated from the surrounding page layout and host theme styles. You see how the fragment actually behaves on its own without interference from unrelated page CSS.

### 3. Live Configuration Controls

Any fields defined in a fragment's configuration appear automatically as interactive inputs in the Controls panel. You can test long headlines, short labels, edge-case URLs, or empty states in real time without editing saved fragments or creating draft pages.

### 4. Side-by-Side Style Book Comparison

Compare the exact same fragment across every available Style Book in your site simultaneously. Switching from single-view inspection to multi-theme comparison lets you spot broken token mappings, mismatched borders, or dark-mode visibility issues in seconds.

### 5. Responsive Viewport Switching

Toggle between Mobile, Tablet, and Desktop widths directly inside the toolbar to verify breakpoints, wrapping behavior, and button stacking without resizing your entire browser window or opening DevTools repeatedly.

### 6. Real-Time WCAG 2.1 Contrast Checks

Each Style Book preview evaluates foreground and background token combinations against WCAG 2.1 AA and AAA readability thresholds. Low-contrast combinations are flagged immediately so accessibility issues are caught before a Style Book update goes live.

## Where It Fits in a Real Liferay Workflow

Because the widget runs directly inside Liferay and is strictly read-only, different roles on a portal team can use it without extra tooling or elevated admin permissions:

- **Fragment Developers:** Check how a new banner, card, or CTA responds to long text, narrow screens, and multiple Style Books right after publishing, without maintaining throwaway test pages.
- **Designers and Brand Teams:** Audit how existing components look across every active Style Book (light, dark, or seasonal campaigns) and verify contrast ratios before rolling out theme updates.
- **QA Engineers and Site Editors:** Explore available components, test configuration options safely, and catch visual regressions in one workspace without risking changes to live site content.

## Compatibility and Setup

Liferay Design Storybook targets modern Liferay DXP releases that include Liferay's Fragment Management capabilities.

| Liferay Version | Support Status | Notes |
| --- | --- | --- |
| Liferay DXP 2026.Q4+ | Recommended | Full compatibility with structured fragment configurations and modern Style Books. |
| Liferay DXP 2026.Q3 | Partial | First version introducing the required Fragment Management feature flag (`LPD-39244`). |
| Liferay 7.4 / 2024 to 2025 Quarterly Releases | Not Supported | Required platform fragment capabilities are not available in these versions. |

### Getting Started

1. **Enable the required feature flag:** As an instance administrator, go to `Global Menu -> Control Panel -> Instance Settings -> Feature Flags -> Release` and enable **Fragment Management API** (`LPD-39244`).
2. **Deploy the Client Extension:** Run `./gradlew deploy` from the project workspace to package and deploy the `.zip` artifact to your Liferay instance.
3. **Place the widget on a page:** Open any internal Content Page in Edit mode, add **Liferay Design Storybook** from the Client Extensions widget category, and publish the page.
4. **Select a Site:** Choose a site containing your Fragment Sets and Style Books (such as `Guest`) to start previewing components and comparing themes.

## Current Limitations to Keep in Mind

- **Site Scope Only for Fragments:** Liferay DXP 2026.Q3+ introduced Design Libraries (`LPD-57283`) for sharing Style Books and Fragments across multiple sites. Currently, fragments must be loaded from a regular Site scope (such as `Guest`), as Liferay does not yet expose fragment content from Design Library scopes to external tools.
- **Read-Only by Design:** Changes made in the Controls panel exist strictly for live previewing and never overwrite saved fragments, Style Books, or pages.
- **Server-Side FreeMarker Logic:** Standard UI fragments driven by `${configuration.*}` settings preview cleanly in isolation. Fragments that rely heavily on server-side Java objects or portal taglibs (such as `themeDisplay` or custom services) still need a full Content Page for complete backend evaluation.

## Bringing Visual QA Closer to Liferay Development

As Liferay portals adopt themeless architecture, Style Books, and reusable Page Fragments across multiple brands, checking components one page and one theme at a time slows teams down. Liferay Design Storybook puts fragment previews, live controls, Style Book diffs, responsive checks, and WCAG contrast validation into one native Liferay workspace.

You can view the source code on [GitHub](https://github.com/ankitt-29/liferay-design-storybook) or check the version notes and setup overview on the [Liferay Design Storybook tool page](/tools/liferay-design-storybook).
