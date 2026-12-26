---
title: 'Mastering Liferay Design Libraries: How to Share Style Books, Fragments, and Page Templates Across Sites'
seoTitle: 'Liferay Design Libraries (LPD-57283) | Ankit Hadiyal'
description: 'How Liferay DXP Design Libraries (LPD-57283) share Style Books, Page Fragments, Content Page Templates, and custom tokens across sites in 2026.Q3 and 2026.Q4.'
keywords: 'Liferay Design Libraries, LPD-57283, Liferay Style Books, Liferay Page Fragments, Content Page Templates, LPD-96750, LPD-80283, Liferay DXP 2026.Q4, Design Packs'
publishedAt: 2026-12-17
updatedAt: 2026-12-22
category: 'Liferay'
tags: ['Liferay DXP', 'Design Libraries', 'Style Books', 'Page Fragments', 'Page Templates']
draft: false
video:
  src: '/videos/liferay-design-storybook-walkthrough.mp4'
  poster: '/videos/liferay-design-storybook-poster.jpg'
  title: 'Liferay Design Storybook: Preview Fragments and Compare Style Books'
  description: '27-second walkthrough of the Liferay Design Storybook customElement inspecting fragments across Mobile, Tablet, and Desktop widths, comparing Midnight Dark and Meridian Light Style Books with live WCAG contrast checks, and editing fields in place.'
  badge: 'Interactive Walkthrough'
  caption: 'See Design Libraries and Style Books in action (27s): Inspect live Liferay fragments across Mobile, Tablet, and Desktop widths, compare Midnight Dark, Meridian Light, and low-contrast drafts side by side with real-time WCAG AA/AAA contrast checks, and edit fragment fields in place without creating throwaway pages.'
  ariaLabel: '27-second walkthrough of Liferay Design Storybook inspecting fragments, switching Mobile Tablet and Desktop widths, comparing Midnight Dark and Meridian Light Style Books with WCAG contrast checks, and editing live Controls inside Liferay'
  uploadDate: '2026-12-22T23:36:00+05:30'
  durationSeconds: 27
  durationIso: 'PT27S'
  width: 2940
  height: 1912
  posterWidth: 1600
  posterHeight: 1041
  chapters:
    - startOffset: 0
      endOffset: 7
      label: 'Fragment catalog & live controls'
    - startOffset: 7
      endOffset: 14
      label: 'Style Book & viewport switching'
    - startOffset: 14
      endOffset: 21
      label: 'Side-by-side WCAG contrast diff'
    - startOffset: 21
      endOffset: 27
      label: 'In-place content edits'
---

If you have ever managed a multi-site Liferay DXP environment, such as a dozen regional websites under one corporate brand, you already know how fast visual consistency breaks down. One team tweaks a button color locally, another forgets to copy over an updated hero fragment, and six months later your central brand team is stuck applying the exact same CSS and layout fixes site by site.

Site-scoped Style Books and Page Fragments work fine when a single site owns its own look and feel. Once you need shared visual standards across multiple sites, copying assets around stops scaling.

That is the exact problem **Liferay Design Libraries** are built to solve. Introduced as an opt-in feature in **Liferay DXP 2026.Q3** and expanded significantly in **2026.Q4**, a Design Library is an instance-level container where a central team defines, maintains, and shares reusable visual design assets across connected sites. Under the hood, it is a specialized **Asset Library**, complete with its own membership, roles, external reference code (ERC), and Liferay Archive (LAR) export and import support.

Just as important is what a Design Library does *not* do: it supplements site-scoped design resources rather than replacing them. Connected sites can still create and use their own local Style Books, fragments, and page templates right alongside the shared assets coming from a library.

## From 2026.Q3 to 2026.Q4: What Shipped and How to Enable It

Design Libraries are still behind an opt-in Release Feature Flag (**`LPD-57283`**), even in 2026.Q4. Before anyone sees the feature in the UI, an instance administrator needs to enable `LPD-57283` and head to **Global Menu → Applications → Design Libraries**.

Across its first two quarterly releases, the feature set matured quickly:

| Release | Flag Status | What Was Added | Relevant Tickets / Flags |
| --- | --- | --- | --- |
| **2026.Q3** | Opt-in Release Flag | Initial launch supporting **Style Books** and **Page Fragments** (Basic Fragments, Form Fragments, Fragment Sets), site connections, separate library membership and roles, LAR export/import, ZIP fragment import/export, **Design Packs**, and headless API support for Style Books in Design Libraries. | `LPD-57283` (Design Library MLP: Scope for Style Books), `LPD-74825` (Headless API Support for Style Books), `LPD-81652` |
| **2026.Q4** | Opt-in Release Flag | Adds **Content Page Templates** and **Page Template Sets**, a **Revamped Home Page** aligned with the CMS home layout, **bulk deletion** of libraries and design resources, extensible resource type registration, and **Custom Token Management** in the Style Book Editor (tokens travel with the Style Book into Design Libraries). | `LPD-57283`, `LPD-91943` (Revamped Home), `LPD-98884` (Extensible resource type registration), `LPD-80283` (Custom Frontend Tokens), `LPD-96750` (Depot Role Scoping) |

## The Architecture: Three Rules That Change Multi-Site Governance

On the surface, a Design Library might look like just another shared folder. Architecturally, though, Liferay built three governance boundaries into it that change how design teams and site teams collaborate:

- **Central control over connections:** Connecting or disconnecting a site requires **Update** permission on the Design Library itself. A site administrator cannot unilaterally attach or detach their own site.
- **Central definition with asset-specific rollout behavior:** Not every design asset rolls out the same way. Publishing a **Style Book** in the library immediately updates every page using it across all connected sites; individual sites cannot override it or stage the change for review. **Page Fragments**, on the other hand, are intentionally conservative: publishing an edit does *not* automatically overwrite fragments already placed on pages. Updates only reach live pages when you explicitly propagate them, keeping structural rollouts deliberate.
- **Completely independent membership:** Design Library roles are separate from site roles. A site administrator can apply a library's Style Book to a page on their site, but they cannot edit that Style Book unless they explicitly hold a role inside the Design Library.

Here is how Design Libraries fit alongside Liferay's other two scoping models:

| Aspect | Site-Scoped Design Resources | Classic Asset Library | Design Library (`LPD-57283`) |
| --- | --- | --- | --- |
| **Scope** | Single site only | Multi-site repository for classic content and media | Instance-level multi-site container for visual design assets (specialized asset library) |
| **Supported Resources** | Style Books, Fragments (including Compositions), Page Templates, Master Pages, Themes | Classic content models (Web Content, Blogs, Documents & Media) | **Style Books** (2026.Q3+), **Page Fragments** (Basic & Form, no compositions, 2026.Q3+), **Content Page Templates** (2026.Q4+) |
| **Membership & Roles** | Site Roles (Users, User Groups) | Space Roles (`depot`), assignable to Organizations, User Groups, and Users | Independent Space Roles (`design-library` subtype), assignable to Users and User Groups |
| **Who Connects Sites** | N/A (local to site) | Asset Library / Site connection | Only users with **Update** permission on the Design Library |
| **Export / Import** | Site LAR / ZIP | Standard LAR | Standard **LAR** for the library + **ZIP** for fragment sets |

## Managing the Design Library Lifecycle

Getting a library up and running is straightforward, though a few permission checks and UI behaviors are worth knowing up front.

### Creating a Library

To see the **New Design Library** button under **Global Menu → Applications → Design Libraries**, you need the **Add Asset Library** permission. Creation asks for only two fields: a required **Name** (unique across libraries and **75 characters or fewer**) and an optional **Description**. Saving opens the library immediately.

### Navigating the Revamped Home Page (2026.Q4+)

In 2026.Q4 (`LPD-91943`), Liferay redesigned the library home page to match the layout pattern of the Liferay CMS home. To enter a library's home page, you must have permission to add **at least one type of design resource**. Once inside, everything lives in three sections:

- **Design Assets:** A table showing **Title**, **Author**, **Type**, and **Modified**. It automatically filters itself to show only the resource types you have permission to add.
- **Members:** Splits individual **Users** and **User Groups** onto separate tabs. One subtle detail on the counter: the heading counts individual users plus user groups, *not* the total number of people inside those groups. So `Members (3)` means, for example, 2 individual users and 1 user group.
- **Connected Sites:** Shows the active count (such as `Connected Sites (2)`) right next to quick actions (**Manage Sites** or **Connect Sites**).

### Settings, ERCs, and LAR Export/Import

Opening **More Actions → Settings** lets you update the library's **Name** (still capped at 75 characters) and **Description**, view its read-only **Group ID**, and edit its **ERC (External Reference Code)**. That editable ERC is what lets you target the library through headless APIs and match the exact same library reliably across development, staging, and production environments.

For moving entire libraries between environments, anyone with **Update** permission on the library can use standard **Liferay Archive (LAR)** export and import, either from inside the library via **More Actions → Export / Import**, or directly from the library row's **Actions → Export / Import** menu.

### Deleting Libraries (Single and Bulk)

Anyone with **Delete** permission on a library can remove it from **More Actions → Delete** (or the row **Actions** menu). In 2026.Q4+, you can also select multiple libraries using checkboxes in the Design Libraries list and click **Delete** in the toolbar.

> **Irreversible Deletion Warning:** Deleting a Design Library permanently wipes out every Style Book, Page Fragment, Page Template Set, and Content Page Template inside it and disconnects every connected site. Any library fragments already placed on site pages lose their link to the library and vanish from the site's page editor so they cannot be placed again.

## Sharing Design Resources Across Connected Sites

Inside a library in 2026.Q4+, clicking **Add Asset** in the Design Assets heading gives you permission-filtered menus for **Page Templates** (*New Content Page Template*, *New Page Template Set*), **New Style Book**, and **Fragments** (*New Basic Fragment*, *New Form Fragment*, *New Fragment Set*). You can also select checkboxes in the Design Assets table to bulk-delete resources.

> **2026.Q3 UI Difference:** If you are running 2026.Q3, look for a **New** button instead of **Add Asset**, with no Fragments submenu. Also, in an empty library, clicking **New** lists options directly without submenus, and if Style Books are the only asset type you have permission to add, Liferay simplifies the menu into a single **New Style Book** button.

### Style Books and Portable Custom Tokens

To create a shared Style Book, click **Add Asset → New Style Book**, pick the target theme under **Create Style Book For**, and give it a name. The theme dropdown lists any theme that provides a frontend token definition (**CMS Theme** and **Classic Theme** by default; if no theme supplies one, the dialog tells you none are available).

The Style Book Editor auto-saves your work as a draft (look for the *Saved* indicator), and connected sites only pick up the changes when you click **Publish**. Once you have connected sites to the library, you get a really helpful quality-of-life feature: you can preview your library Style Book directly against actual pages from those connected sites right inside the editor, with each page labeled by its site name.

In **2026.Q4 (`LPD-80283`)**, Style Books got even more powerful with **Custom Token Management**. Designers can define custom frontend tokens right inside the Style Book Editor through a **New Token** modal without waiting on a developer to rebuild a theme. Because these custom tokens are scoped to and stored directly with the Style Book, they are completely portable: they travel with the Style Book inside a Design Library and propagate cleanly to every connected site.

On a connected site, editors pick a library Style Book per page either in **Page Design Settings → Basic Settings → Style Book** (where the table view includes a **Design Library** column identifying the source) or from the **Page Design Options** sidebar in the page editor. Keep in mind that theme matching is strict: a library Style Book only shows up if its theme matches the page's theme.

### Page Fragments, Fragment Sets, and Controlled Propagation

Design Libraries support **Basic Fragments** (placeable anywhere on a page) and **Form Fragments** (mappable to form fields), both authored with standard HTML, CSS, and JavaScript.

Every fragment lives inside a **Fragment Set**, and the Design Assets table lists those sets rather than individual fragments. Open a set to manage the fragments inside, or spin up an empty set via **Add Asset → Fragments → New Fragment Set**. New fragments start as drafts with an empty element and stay invisible to connected sites until published. Similarly, a fragment set containing only unpublished drafts will not appear in connected sites at all.

Because Design Libraries do not auto-overwrite fragments already placed on live pages, rolling out an update is a two-step workflow: publish your edit in the library, then click **Actions → View Site Usages** on the fragment to inspect which connected sites use it and explicitly propagate the update.

Design Libraries also support **ZIP export and import** for fragment sets, with two small prerequisites to keep in mind:

- **Exporting:** The set's **Actions** menu lets you download a `.zip` file once the set has at least one published fragment.
- **Importing:** The library needs at least one existing fragment set to serve as an entry point. Open that set and click **Actions → Import**; Liferay recreates whatever fragment sets are packaged inside the ZIP right inside the library.

### Content Page Templates and Page Template Sets (2026.Q4+)

Starting in 2026.Q4, central design teams can share standardized page layouts too. Clicking **Add Asset → Page Templates → New Content Page Template** prompts you for a name and a **Page Template Set** (pick an existing set or create a new one; if none exist yet, Liferay defaults to *Untitled Set* with an optional description). You can also create an empty set via **New Page Template Set**.

New templates start as drafts based on the **Blank** master page template and open straight into the page editor. Just like fragment sets, the Design Assets table displays **Page Template Sets** rather than individual templates; open a set to see its templates as cards and click a template name to edit it.

Once published, library Page Template Sets appear alongside local sets on the **Select Template** screen whenever someone adds a page in a connected site (assuming the set has at least one published, viewable template). To make shared templates easy to spot, library sets carry a **library icon**: hovering reveals the library name in a tooltip, and selecting the set displays the library name right above its templates.

## Connecting Sites, Managing Members, and Depot Role Scoping

### Connecting and Disconnecting Sites

Anyone with **Update** permission on the library can manage site connections from **More Actions → Connected Sites** (or via **Manage Sites** / **Connect Sites** on the 2026.Q4+ home page). To connect a site, type an active site's name into the **Site** field, select it, and click **Connect**.

Disconnecting a site is where you need to slow down: **clicking Disconnect takes effect immediately with no confirmation dialog.** The moment you click it:

- **Style Books:** Every page on that site using a library Style Book reverts automatically to the site's default Style Book.
- **Page Fragments:** Library fragments disappear from the site's page editor, and you can no longer propagate fragment updates to that site.
- **Page Templates (2026.Q4+):** The library's Page Template Sets are removed from the site so editors can no longer create new pages from them.

### Members, Roles, and `LPD-96750`

Membership is managed from **More Actions → Manage Members** (or the **Members** section on the 2026.Q4+ home page) and supports both individual **Users** and **User Groups**.

Under the hood, Design Libraries use Liferay's **Space Roles** role type, internally called **`depot`**, which is shared across four containers: **Spaces**, **Design Libraries**, **Content Marketing Platform (CMP) Projects**, and **Asset Libraries**. Enabling `LPD-57283` automatically creates four out-of-the-box roles tagged with the **`design-library`** role subtype:

- **Design Library Member**
- **Design Library Content Reviewer**
- **Design Library Administrator**
- **Design Library Owner**

If your instance also uses Liferay CMS Spaces or CMP Projects, pair `LPD-57283` with the **Depot Role Scoping** release feature flag (**`LPD-96750`**). With `LPD-96750` enabled, each container filters its role picker strictly by subtype (`space`, `project`, or `design-library`, with untyped depot roles treated as Space roles), keeping Design Library roles neatly scoped to Design Libraries instead of cluttering up every other workspace.

## Headless APIs and Design Packs

Because Design Libraries are built on the specialized Asset Library foundation, they plug cleanly into Liferay's headless ecosystem:

- **External Reference Codes (ERCs):** Editable right in library Settings so external integrations and CI/CD pipelines can reference a Design Library consistently across environments.
- **Asset Library & Role APIs:** Library and depot role listings interact with `GET /o/headless-asset-library/v1.0/asset-libraries` alongside the `design-library` role subtype value.
- **Style Book Headless API Support:** Tracked in 2026.Q3 under **`LPD-74825`** (*Design Library Headless API Support for Style Books*).
- **Design Packs:** Highlighted in the 2026.Q3 release notes as a way for central teams to package approved design assets into Design Packs and import, export, and manage them from a central hub for local teams.

## Production Gotchas and Current Limitations to Watch Out For

Before you roll Design Libraries out to a live multi-site estate, keep these documented limitations and sharp edges on your checklist. Several of them can bite you quietly during imports or cleanup:

1. **Still gated behind an opt-in Release Flag:** Even in 2026.Q4, Design Libraries are not GA by default; they require enabling `LPD-57283`.
2. **No Fragment Compositions:** You can store Basic Fragments and Form Fragments in a Design Library, but **fragment compositions are not supported**.
3. **The Fragment Import Ordering Trap:** Always connect the Design Library to a target site *before* importing page templates or page elements that reference that library's fragments. If you forget to connect the library first, importing a page template skips those fragments (listing each skipped fragment by key), and adding a page element to a page drops the missing fragment **silently with no warning message at all**.
4. **The `View Site Usages` Blind Spot:** The **View Site Usages** report only lists **connected sites**. If a previously disconnected site still has a page holding an instance of a library fragment, that page can block you from deleting the fragment without ever showing up in the usage report. Worse yet, Liferay's blocker error message refers to *"page templates"* even when an ordinary content page is what is blocking the deletion.
5. **No Per-Site Overrides or Staging for Style Books:** Publishing a Style Book in a Design Library pushes changes live immediately to every connected page using it, with no site-level override or staging review gate.
6. **Strict Theme Compatibility:** Library Style Books will not show up as selectable on a page unless the Style Book's frontend token definition theme matches the page's applied theme.
7. **Zero-Prompt Site Disconnection:** Clicking **Disconnect** immediately detaches the site and reverts its Style Books to default without asking *"Are you sure?"*

## Going Hands-On: A `customElement` Built on Design Libraries

Reading about Design Libraries and Style Books is one thing; watching a live fragment adapt across themes, breakpoints, and WCAG contrast checks in real time is another (you can see it in the <a href="#demo-walkthrough">27-second walkthrough at the top of this guide</a>). To bring that workflow natively into Liferay, I built **[Liferay Design Storybook](https://github.com/ankitt-29/liferay-design-storybook)**, a Liferay **`customElement` Client Extension** wired to Sites and Design Libraries that runs directly on any Liferay page.

Instead of building scratch pages every time you want to inspect a component or compare Style Books, the `customElement` gives your team a safe, interactive showroom right inside Liferay:

- **Site and Design Library switching:** Choose either a Site or a Design Library to browse its fragments and Style Books in one place.
- **Editable Site fragment previews:** Preview Site fragments and tweak their settings live inside the tool.
- **Style comparison and responsive viewports:** Compare styles side by side and switch the preview between **mobile**, **tablet**, and **desktop** widths.
- **Color contrast inspection:** Displays text and color contrast information whenever the tool can identify the colors.
- **Non-destructive by design:** All changes stay strictly inside the preview and never modify actual Liferay content.

### Access, Current API Boundaries, and Availability

Because this is a Liferay `customElement` running inside a Liferay page, it automatically respects the **signed-in user's Liferay access** and requires the corresponding Liferay APIs and feature flags to be enabled on your instance.

A couple of current technical boundaries to know up front:

- **Design Library fragment previews:** Design Libraries can display their Style Books, but **Design Library fragments cannot be previewed with the current API**.
- **Client-side rendering only:** Server-rendered code is not executed inside the preview.

The repository also includes a **demo-data script** so you can try it out quickly, and a Marketplace upload package is already prepared (pending Marketplace publisher approval). You can explore the source code and try the `customElement` yourself on GitHub: [github.com/ankitt-29/liferay-design-storybook](https://github.com/ankitt-29/liferay-design-storybook).

## Putting Design Libraries to Work in Your Architecture

Liferay Design Libraries solve a long-standing architectural headache for multi-site DXP estates by separating visual ownership from site administration. When you combine centralized Style Books (especially with 2026.Q4's portable custom tokens), deliberately propagated Page Fragments, and shared Content Page Templates under dedicated `design-library` roles, brand teams finally get one source of truth without stripping local sites of their flexibility.

If you are planning to adopt them on 2026.Q3 or 2026.Q4, start deliberately: turn on `LPD-57283` alongside `LPD-96750` to keep your depot roles clean, standardize your library ERCs early for cross-environment deployments, connect your Design Libraries *before* running any fragment-dependent imports, and make sure anyone with **Update** permission knows that publishing a Style Book or disconnecting a site takes effect the instant they click. And if you want a fast, non-destructive way to explore your Site fragments, inspect Design Library Style Books, and check contrast across breakpoints, give my [Liferay Design Storybook](https://github.com/ankitt-29/liferay-design-storybook) `customElement` a try.
