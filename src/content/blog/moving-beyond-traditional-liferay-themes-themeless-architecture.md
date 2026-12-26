---
title: 'Theme vs. Theme-Less Architecture in Liferay: A Practical Guide for Modern Liferay Development'
seoTitle: 'Theme vs. Theme-Less Architecture in Liferay | Ankit Hadiyal'
description: 'Compare Liferay traditional OSGi themes with Theme-Less Architecture using Client Extensions, Style Books, Master Pages, and the 5-layer page design stack.'
keywords: 'Theme vs Theme-Less Architecture, Liferay Theme-Less Architecture, Liferay Client Extensions, themeCSS, globalCSS, globalJS, Style Books, Master Page Templates, Liferay DXP'
publishedAt: 2026-12-15
category: 'Liferay'
tags: ['Liferay DXP', 'Themeless Architecture', 'Client Extensions', 'Style Books', 'Page Fragments']
draft: false
---

If you have spent any time in Liferay development over the last few years, you have probably noticed a major shift in how sites are styled and structured. For a long time, building a custom theme plugin was the default starting point for any Liferay project. Today, Liferay officially advises against custom themes, has deprecated the Liferay Themes Toolkit (as of DXP 2024.Q4 / Portal GA129), and points developers toward a combination of master page templates, style books, and frontend client extensions instead.

In the Liferay community, this modern approach is widely called **Theme-Less Architecture**. Interestingly, "themeless" is not an officially defined term on Liferay Learn. It comes from community blogs and forum discussions describing Liferay's recommended stack. Even more importantly, a "theme-less" site still renders through a theme underneath.

Understanding how traditional Theme Architecture works, what Theme-Less Architecture actually replaces, and where the boundaries of each approach lie is essential for making smart architectural decisions in Liferay DXP.

## Understanding Liferay's Page Design Stack

Before comparing the two architectures, it helps to see how Liferay renders a page. While Liferay Learn does not define a formal layering model, its documentation implies a clear 5-layer page design stack:

1. **Theme (The Base):** Supplies the frontend token definitions along with `main.css` and `clay.css`. This can be a legacy theme module (like Classic) or a Theme CSS client extension.
2. **Style Books:** Edit the token values defined by the theme without writing code. A page resolves its style book in a specific order: the page's own chosen style book first, then the master page's style book, and finally the theme's default style book.
3. **Master Page Templates:** Define shared headers, footers, and a repositionable drop zone for content pages, without needing to deploy a plugin.
4. **Fragments and Widgets:** Fragments are reusable drag-and-drop HTML, CSS, and JavaScript elements for layout, content, and forms. Widgets are web applications placed on a page or embedded in a fragment.
5. **Element Overrides (Most Specific):** Per-element configuration panels where the **Styles** tab accepts direct values or style book tokens, and the **Advanced** tab accepts custom CSS affecting only that single element instance.

Client extensions slot into this stack at matching levels: a **Theme CSS client extension** replaces the theme's CSS at the base, while **Global CSS and JS client extensions** layer on top of existing styling.

## What Is Traditional Theme Architecture in Liferay?

In traditional Liferay Theme Architecture, a site's look and feel is packaged as a deployable WAR plugin containing HTML, CSS/Sass, JavaScript, and FreeMarker templates. Liferay instances ship with the **Classic** theme by default (the **Dialect** theme was deprecated and removed from the default DXP build under `LPD-96002`).

### Anatomy of a Legacy Theme

A legacy theme built with the Liferay JS Theme Toolkit organizes its source code under `src/` into four main asset directories plus a `WEB-INF` descriptor folder:

- **`src/templates/`:** Contains FreeMarker templates that control the overall page markup. `portal_normal.ftl` acts like a static site's `index.html` and serves as the hub for all theme templates. `init.ftl` (supplied by the base theme and not meant to be overridden) defines common variables like `theme_display` and `theme_settings`, while `init_custom.ftl` lets you override or add variables. Other templates include `navigation.ftl`, `portlet.ftl`, and `portal_pop_up.ftl`.
- **`src/css/`:** Holds custom Sass files, with `_custom.scss` serving as the primary file for custom styles, alongside `_clay_custom.scss`, `_clay_variables.scss`, and `_liferay_variables_custom.scss`.
- **`src/js/`:** Contains `main.js` for theme-level scripts.
- **`src/images/`:** Stores custom images and `thumbnail.png` (which appears in the theme selection UI).
- **`src/WEB-INF/`:** Holds `liferay-look-and-feel.xml` (defining theme identity, compatibility, configurable settings, color schemes, and portlet decorators) and `frontend-token-definition.json` (defining style book tokens).

### Tooling, Customization, and Bundling

Legacy themes rely on the **Liferay Theme Generator** (`generator-liferay-theme`), Yeoman (`yo`), and Gulp (`gulp`). Developers scaffold themes using `yo liferay-theme` (or `yo liferay-theme:classic`), deploy with `gulp deploy`, and upgrade existing themes using `gulp upgrade`. From Liferay 7.3 onward, the generator uses Dart Sass (with a fallback option to `node-sass 7.0.1` if compound selector errors occur).

Beyond editing templates and Sass directly, legacy Theme Architecture supports three resource-bundling mechanisms:

- **Kickstart (`gulp kickstart`):** Performs a one-time copy of files from an existing theme into a new one.
- **Themelets (`yo liferay-theme:themelet` & `gulp extend`):** Small, reusable modules holding only changed files, tied to the specific themes that install them.
- **Theme Contributors:** Standalone OSGi modules declared in `bnd.bnd` (using keys like `Web-ContextPath`, `Liferay-Theme-Contributor-Type`, and `Liferay-Theme-Contributor-Weight`) that apply CSS and JavaScript to every page regardless of the active theme.

### Why Liferay Moved Away from Custom Themes

While theme plugins offer complete control over page markup and styling, they carry several major drawbacks: they are bulky, they complicate upgrades because they frequently override platform classes and FreeMarker templates, and **they do not work on Liferay SaaS** (though they still function on PaaS and self-hosted environments).

## What Is Theme-Less Architecture in Liferay?

Theme-Less Architecture is the practice of building and styling Liferay sites without creating a custom theme WAR module. Instead, you combine Liferay's low-code page-building features (**Master Page Templates**, **Style Books**, and **Fragments**) with **Frontend Client Extensions** built in Liferay Workspace.

### What Still Runs Underneath?

"Theme-less" does not mean there is no theme at all. Liferay instances still use Classic by default, and every site maintains a non-editable *"Styles from X Theme"* style book per theme. When you deploy a Theme CSS client extension, Liferay registers it as a new theme and loads its resources at render time just like a plugin theme. In short, the base theme infrastructure remains, while your custom code moves out of monolithic theme modules and into decoupled client extensions.

### The Five Frontend Client Extensions for Theming

In Liferay Workspace (under `[workspace-root]/client-extensions`), frontend client extensions are defined in `client-extension.yaml`, packaged into a `.zip` archive called a **LUFFA** (Liferay Universal File Format Archive), and deployed across self-hosted, PaaS, or SaaS environments. Five extension types cover most traditional theme responsibilities:

| Client Extension Type | Purpose | Key YAML Properties | Scope Options | Version Floor |
| --- | --- | --- | --- | --- |
| `themeCSS` | Replaces the theme's `main.css` and `clay.css`; can carry a frontend token definition | `clayURL`, `mainURL`, `clayRTLURL`, `mainRTLURL`, `frontendTokenDefinitionJSON`, `scope` | `layout` (default) or `controlPanel` | 7.4+ (tokens: 2024.Q2; `controlPanel`: 2025.Q1) |
| `globalCSS` | Adds CSS on top of theme and style book styling; wins on conflict | `url`, `scope` | Page (default) or `company` | 7.4+ (`company`: 2025.Q1) |
| `globalJS` | Adds JavaScript to pages | `url`, `scriptElementAttributes`, `scriptLocation` (`head` or `bottom`), `scope` | Page or `company` | 7.4+ (`scriptElementAttributes`: 2024.Q2; `company`: 2025.Q4) |
| `themeFavicon` | Overrides the theme favicon on selected pages | `url` | Page | 7.4+ |
| `themeSpritemap` | Replaces the entire Clay SVG sprite map on selected pages | `url` | Page | DXP 2023.Q4 / GA100 |

> **Note:** Frontend client extensions can also be created directly in the Liferay UI under `Global Menu -> Applications -> Client Extensions`, though UI-created extensions are always page-scoped and cannot set a custom `scope`.

### Packaging Whole Sites with Site Initializers

To package and provision an entire site, including fragments (`index.html`, `index.css`, `index.js`), style books (`frontend-tokens-values.json`), pages, page templates, utility pages, DDM templates, and web content, Liferay supports **Site Initializers** deployed as client extensions (available from DXP 2023.Q4 / Portal GA100).

## Mapping the Shift: How Theme-Less Replaces Theme Jobs

If you are transitioning from legacy Liferay development to the modern stack, here is how each traditional theme responsibility maps to its official replacement:

| Traditional Theme Job | Official Modern Replacement |
| --- | --- |
| Header, footer, and shared page chrome | Master Page Template with a drop zone and Fragments |
| Editable colors, typography, spacing, and button options | Frontend Token Definitions + Style Books |
| Whole-site `main.css` and `clay.css` | Theme CSS Client Extension (`themeCSS`) |
| Targeted CSS overrides | Global CSS Client Extension (`globalCSS`) |
| Site-wide scripts (`main.js`) | Global JS Client Extension (`globalJS`) |
| Favicon and SVG icons | `themeFavicon` and `themeSpritemap` Client Extensions |
| Reusable markup blocks | Fragments (HTML, CSS, JS) |
| Admin UI styling | `themeCSS` (`scope: controlPanel`) or `globalCSS` (`scope: company`) |
| Packaging an entire site | Site Initializer Client Extension |

## Theme vs. Theme-Less: Practical Architectural Comparison

To see how the two approaches stack up in day-to-day enterprise development, consider these core architectural differences:

| Dimension | Traditional Theme Architecture | Theme-Less Architecture |
| --- | --- | --- |
| **Deployment Compatibility** | PaaS and Self-Hosted only; **incompatible with Liferay SaaS** | Works across Self-Hosted, PaaS, and **Liferay SaaS** |
| **Toolchain & Build** | Liferay Theme Generator (`yo`, `gulp`), **deprecated** as of DXP 2024.Q4 | Liferay Workspace (Gradle) and Blade CLI, **actively supported** |
| **Deployment Artifact** | Monolithic WAR plugin | Decoupled `.zip` (LUFFA) client extensions |
| **Upgrade Experience** | Complicates upgrades by overriding platform classes and FTL templates | Decoupled from platform internals; easier to maintain across releases |
| **Styling Strategy** | Custom Sass compiled into a full theme bundle | Foundation via Classic or `themeCSS`, refined with Style Books and `globalCSS` |
| **CSS Load Order** | Theme CSS loads at the base | Theme CSS -> Master Page CSS extensions -> Page CSS extensions (with `globalCSS` loading after theme CSS) |

## Technical Details, Caveats, and Limitations to Keep in Mind

Moving to a theme-less model solves major upgrade and SaaS compatibility headaches, but practice and platform behavior highlight several important nuances and limitations:

- **Be deliberate with `themeCSS`:** A Theme CSS client extension replaces the entire site's styling (`main.css` and `clay.css`), meaning any custom styles you want to keep must be moved into `_custom.scss`. Treat `themeCSS` primarily as a foundation and to define frontend token definitions, while making `globalCSS` your first choice for most styling refinements.
- **Control Panel restrictions:** Only **one** `controlPanel`-scoped `themeCSS` extension can be active at a time; if two are deployed, neither applies. Furthermore, style books do not work in admin themes, so token definitions have no effect there.
- **Sprite map completeness:** A `themeSpritemap` client extension replaces the entire SVG sprite map on a page, so every icon ID used on that page must be present in your custom map.
- **Redeployment quirks:** After redeploying a CSS or JS client extension, you may need to remove and re-add it on the page. Also, for `globalJS`, `async` or `defer` attributes set in the extension cannot be changed when attaching it to a page (and if both are set, `async` wins).
- **Avoid Documents and Media for CSS:** Avoid hosting design resources in Documents and Media, as permissions can be confusing and it cannot serve the correct MIME type for CSS.
- **Where legacy themes still hold ground:** Widgets remain harder to style, and deep widget customization still relies on FreeMarker templates. Additionally, legacy theme-module features like `portal_normal.ftl`, themelets, portlet decorators, and color schemes do not all have 1:1 client extension equivalents.
- **Migration needs an incremental plan:** Break a legacy theme's responsibilities into fragments, style books, and JS extensions, move reusable styles into a `themeCSS` extension, and deploy via Liferay Workspace. After migrating, be sure to remove any leftover custom theme WAR from `osgi/war` to avoid JavaScript conflicts.

## Recent Platform Milestones Shaping the Future

Liferay's quarterly releases from 2024 through 2026 reinforce this architectural direction:

- **DXP 2024.Q2 / GA120:** `themeCSS` client extensions gained support for `frontendTokenDefinitionJSON`.
- **DXP 2024.Q4 / GA129:** The Liferay Themes Toolkit was officially deprecated and scheduled for removal.
- **DXP 2025.Q1 / GA132:** Added `scope: controlPanel` for `themeCSS` and `scope: company` for `globalCSS`.
- **DXP 2025.Q2:** Introduced "Theme Scoped Style Books" (`LPD-30204`), ensuring style books bind directly to a target theme or `themeCSS` extension so editors cannot pick incompatible combinations.
- **DXP 2026.Q2:** Clay's CSS variable names for primary and secondary colors (including light and dark variants) became usable in both `themeCSS` extensions and legacy themes, with Classic's Buttons tokens mapping to Clay variables like `--primary` and `--secondary`.
- **DXP 2026.Q3:** The **Dialect** theme was deprecated and removed from the default DXP build (`LPD-96002`), causing Dialect sites to transition to Classic, and Widget Page Templates were deprecated (`LPD-76864`) in favor of content page templates. Design Libraries (`LPD-57283`) also introduced shared style books across connected sites behind a release feature flag.
- **DXP 2026.Q4+:** Style books gained support for custom tokens that extend a theme's token definition without modifying its JSON file, merging by name at each level.

## Key Takeaways for Your Next Liferay Project

For new Liferay builds, **start with Theme-Less Architecture**. By combining Master Page Templates, Style Books, Fragments, and Frontend Client Extensions (`themeCSS`, `globalCSS`, `globalJS`), you stay aligned with Liferay's supported Liferay Workspace toolchain, maintain full compatibility with Liferay SaaS, and avoid the upgrade friction caused by overriding platform templates.

Reserve legacy custom theme plugins strictly for PaaS or self-hosted scenarios where deep FreeMarker template modifications or legacy theme-module features cannot be achieved through client extensions. For everything else, letting Classic (or a lightweight `themeCSS` extension) handle the base while layering your design system through style books, master pages, and client extensions is the cleanest path forward.

## Official Liferay References

- [Deprecation of Liferay Theme Generator (DXP 2024.Q4)](https://learn.liferay.com/w/updates/release-notes/liferay-dxp/2024.q4/features/deprecation-of-liferay-theme-generator)
- [Deprecation of Liferay Theme Tasks (DXP 2024.Q4)](https://learn.liferay.com/w/updates/release-notes/liferay-dxp/2024.q4/features/deprecation-of-liferay-theme-tasks)
- [Using a Theme CSS Client Extension](https://learn.liferay.com/w/dxp/development/customizing-liferays-look-and-feel/using-a-theme-css-client-extension)
- [Frontend Token Definitions](https://learn.liferay.com/w/dxp/sites/site-appearance/style-books/developer-guide/frontend-token-definitions)
- [Master Page Templates](https://learn.liferay.com/w/dxp/sites/creating-pages/defining-headers-and-footers/master-page-templates)
- [JavaScript Client Extension Configuration](https://learn.liferay.com/w/dxp/development/customizing-liferays-look-and-feel/using-a-javascript-client-extension/javascript-yaml-configuration-reference)
- [Dialect Theme (DXP 2026.Q4)](https://learn.liferay.com/w/updates/release-notes/liferay-dxp/2026.q4/features/dialect-theme)
- [Design Libraries (DXP 2026.Q3)](https://learn.liferay.com/w/dxp/sites/site-appearance/design-libraries)
