---
title: 'Inside Liferay’s New Headless CMS ("CMS 2.0"): Architecture, APIs, and What Actually Changed'
seoTitle: 'Inside Liferay’s New Headless CMS ("CMS 2.0") | Ankit'
description: 'Architecture, Spaces, Liferay Objects, /approved REST and GraphQL APIs, and quarterly rollout caveats for Liferay DXP’s headless CMS versus Classic CMS.'
keywords: 'Liferay CMS 2.0, Liferay Headless CMS, Liferay Spaces, Liferay Objects, Classic CMS, /o/cms, /o/c, Liferay DXP 2026.Q3, LPD-17564, OAuth 2 Liferay'
publishedAt: 2026-12-16T12:00:00Z
category: 'Liferay'
tags: ['Liferay DXP', 'Headless CMS', 'Liferay Objects', 'Spaces', 'Headless APIs']
draft: false
---

If you have been following Liferay DXP conversations over the past year, you have probably heard developers and architects talk about **"Liferay CMS 2.0."** Because community discussions and official guides sometimes use different labels for it, it helps to map out the exact terminology before writing an architecture spec.

In Liferay's release notes, the phrase appears in initiative tracking such as `LPD-77871` (2026.Q1), while developers often use "CMS 2.0" as shorthand for the new architecture. Across official Liferay Learn documentation, however, guides primarily organize the platform around two terms: **Liferay Content Management System** (often referred to as the **headless CMS** or simply **the CMS**) for the modern architecture, and **Classic CMS** for the traditional site- and web-content-based approach.

Keeping those terms clear also helps separate two related offerings covered in the documentation: the headless CMS built inside Liferay DXP (which reached General Availability in 2026.Q3) and a separate, SaaS-only **standalone Liferay CMS** product documented from 2026.Q4 onward.

Getting the terminology straight is only the warm-up. Under the hood, Liferay has rethought how content is stored, governed, secured, and delivered, shifting away from static web content folders toward **Liferay Objects**, **Spaces**, and per-structure headless APIs. Let's walk through how this architecture actually works, where it shines, where the rough edges still live, and what it means for existing DXP implementations.

## From Beta Flag to Standalone SaaS: The Quarterly Rollout

Liferay rolled out its headless CMS progressively across quarterly DXP releases rather than flipping a single switch. If you are planning an upgrade or auditing an existing environment, your target quarterly release matters, especially because feature flags, dependencies, and deprecations shifted meaningfully between late 2025 and late 2026.

| Release | Headless CMS Status | Classic CMS Status | Notable Platform Changes & Gotchas |
| --- | --- | --- | --- |
| **2025.Q4** | **Beta** behind feature flag `CMS` (`LPD-17564`); dependencies `LPD-32050` and `LPD-34594`. | Not stated for this release. | Asset library REST endpoints begin supporting CMS spaces starting in 2025.Q4. |
| **2026.Q1 (LTS)** | **Release Flag (opt-in)** (`LPD-17564`); dependencies `LPD-34594` and `LPD-11235`. Added Gallery View for files, export/import of categories, tags, and content structures, and UX improvements for translations import/export and Spaces. | **Maintenance mode** begins for Web Content, Blogs, Documents and Media, Knowledge Base, Asset Libraries, and Publications. | Local authoring for DXP Segments is deprecated (Analytics Cloud is the documented alternative). |
| **2026.Q2** | Remains behind **Release Flag** `LPD-17564` (dependency `LPD-34594`). | Maintenance mode continues. | **Critical flag warning:** Do *not* enable `LPD-11235` in 2026.Q2; its behavior is reversed and activates CKEditor 4. |
| **2026.Q3** | **Generally Available (GA)**; no feature flag required. (Prior to 2026.Q3, creating CMS spaces via API required `LPD-17564`.) | Maintenance mode continues; documented as remaining "fully supported." | Non-CMS deprecations include Widget Pages, Panel, Full Page Application, Widget Page Templates (`LPD-76864`), Asset Publisher Pagination Redirect (`LPD-89171`), Export Templates (`LPD-96546`), Apache OpenOffice support, and the archived Dialect theme. |
| **2026.Q4+** | **Standalone Liferay CMS** documented as a separate subscription, **Liferay SaaS only**. | A 2026.Q4 maintenance/deprecations page exists (not verified in the source material). | Standalone product omits site/page building, Commerce, and Personalization (Segments, A/B testing), supports SAML and OpenID Connect sign-in, and turns off remote access to `/o/headless-delivery`. |

> **2026.Q1 Maintenance Mode vs. Support:** Moving Web Content, Blogs, Documents and Media, Knowledge Base, Asset Libraries, and Publications into maintenance mode does not mean your existing sites are about to break. On the very same Classic CMS overview page, Liferay notes that classic features are in maintenance mode *and* remain "fully supported," while recommending the headless CMS for new implementations. For deployment footprints, both the DXP headless CMS and Classic CMS are available across Self-Hosted, PaaS, and SaaS. Only the standalone Liferay CMS product is restricted to SaaS.

## Under the Hood: Objects, Spaces, and the End of Folder-Driven Governance

To appreciate why the new CMS feels so different to architect, it helps to look at what Classic CMS was built around. Classic CMS lives inside sites and asset libraries, backed by the web content system and tightly coupled to web-centric, native site-building tools. Authors fill out fields defined by a Web Content Structure (text fields, checkboxes, multi-select lists, image uploaders, repeatable blocks), designers build Templates to format the output, and administrators configure both structure restrictions and workflow rules directly on Web Content Folders.

The modern Liferay CMS flips that entire foundation on its head. Content is built directly on **Liferay Objects**, meaning every article, blog post, or file entry is stored as structured, reusable data rather than something tied to a static page. Because it runs on Objects, content inherits object-level capabilities: custom schemas, nested and repeatable fields, reusable configurations, references to other structures, and built-in object APIs.

### Spaces Replace Site-Scoped Silos

Instead of trapping content inside a single site (which Liferay notes inevitably causes data duplication, extra maintenance, and inconsistency across multi-site setups) or tossing everything into a Global site that cannot be restricted per site, the new CMS introduces **Spaces**.

Think of a Space as an independent, CMS-native repository organized around a team, brand, or project rather than a specific website. Asset libraries still exist outside the CMS interface to support classic models like blogs, web content, documents, and media, while Spaces bring repository management straight into a unified CMS interface designed for non-technical users and marketing teams. Inside a Space, teams manage folders, space-scoped categories, members with space roles (with role subtypes for spaces available behind the Depot Role Scoping release flag `LPD-96750`), languages, sharing settings, a recycle bin, and connections to one or more Liferay sites.

### Unified Modeling for Both Content and Files

In the new CMS, structures are no longer just for web content articles; they govern files too. Out of the box, Liferay ships with four built-in structures: **Basic Content** and **Blog** for content entries, and **Basic Document** and **External Video** (External Video Shortcut) for file entries.

File structures automatically include a title field by default and must be published before authors can create assets from them. On the authoring side, file management also picks up a gallery view and bulk actions, two everyday capabilities that the administrator-focused Asset Library UI lacked.

### Workflow and Permissions Move Where They Belong

If you have managed Classic Liferay deployments, you know the pain of configuring workflow and structure restrictions folder by folder through the "Structure Restrictions and Workflow" menu, and manually fixing permissions because classic permissions never cascade automatically to sub-folders or items.

The modern CMS decouples governance from folder hierarchy completely:

- **Workflow lives on the content structure:** You set a default workflow on the structure's Workflow tab, and spaces can override it when a specific team needs a different approval path.
- **New structures start with `No Workflow`:** Entries publish immediately until you assign a workflow; once assigned, the "Publish" action becomes "Submit for Workflow," though existing entries are not retroactively changed.
- **Overrides have guardrails:** A space cannot override a structure's default workflow back down to `No Workflow` if the structure itself requires a workflow.
- **Referenced structures keep their own workflow:** If one structure embeds another, the parent will not display workflow controls for the embedded structure. You manage that on the referenced structure itself.
- **Space Availability replaces folder restrictions:** Structures declare which spaces can use them, backed by a Space Removal Safeguard where you cannot remove a space from a structure's availability as long as that space holds any content created from that structure.
- **Folders just organize content and inherit permissions:** Spaces and folders now support configurable default permissions that apply automatically to new items and can be propagated to existing ones.

### Rendering, Auto-Collections, and Search Inside Liferay

Because content is decoupled from presentation, you do not need a FreeMarker-style display template just to consume an entry. When you want to render CMS assets on a Liferay site, you connect the Space to the site and lean on existing DXP site-building tools: map CMS fields directly to editable fragment elements (across pages, fragments, collections, and navigation menus) and configure Display Page Templates to handle single-asset rendering and friendly URLs.

Two quality-of-life improvements stand out here. First, publishing a content structure automatically generates a **Collection Provider** that groups all entries of that structure, saving you the usual manual setup when building content lists. Second, CMS assets are indexed as objects with field-level `Searchable` controls. In site search, each CMS content type shows up as its own Asset Type carrying a `(CMS)` suffix in the Type Facet, and content from a Space appears in a connected site's search results when configured as searchable.

## Classic CMS vs. Modern Liferay CMS at a Glance

Putting the two architectures side by side makes it clear that this is not a cosmetic UI refresh. It changes ownership, APIs, and operational boundaries across the board.

| Capability | Classic CMS | Modern Liferay CMS (Headless) |
| --- | --- | --- |
| **Storage Model** | Backed by the web content system; site- or library-scoped. | Built on Liferay Objects; structured, reusable data independent of pages. |
| **Organizational Unit & Scope** | Sites, Asset Libraries, and Web Content Folders (site- or library-scoped). | Spaces with internal folders and space-scoped categories; one Space connects to one or more sites. |
| **Content Modeling** | Web Content Structures (fields, repeatable blocks) paired with Templates. | Unified Content and File Structures with nested/repeatable fields, reusable configs, and cross-structure references. |
| **Presentation & Page Rendering** | Tightly integrated with templates, fragments, Web Content Display, and Documents Display. | Decoupled from presentation; rendered via field mapping to fragments, Display Page Templates, and auto-generated Collection Providers. |
| **Workflow & Structure Availability** | Configured per folder via "Structure Restrictions and Workflow". | Configured per structure (Workflow tab + Space Availability) with per-space workflow overrides. |
| **Default Permissions** | Do not automatically cascade to sub-folders or items. | Configurable defaults on spaces and folders that apply to new items and can propagate to existing ones. |
| **Taxonomy** | Site- or library-level tags and categories. | Shared categories and tags across spaces, plus space-scoped categories. |
| **External APIs** | Web Content API exists (exact mechanics not verified in the source material). | Per-structure REST (`/o/cms/...`, `/o/c/...`) and GraphQL object APIs with per-structure OAuth 2 scopes. |
| **Staging & Publications** | Supports staging and Publications. | Publications do **not** track CMS content or structure changes (staging behavior not verified). |
| **Authoring Experience** | Built for power users and site administrators inside site admin. | Dedicated CMS app optimized for non-technical users and marketing teams, with dashboards and embedded analytics. |
| **Lifecycle Status** | Maintenance mode since 2026.Q1; remains fully supported. | Active development; GA in 2026.Q3. |

## Headless Delivery, Object APIs, and the `/approved` Catch

For backend engineers and frontend developers integrating external apps, the biggest payoff of building the CMS on Liferay Objects is what happens automatically: every custom content structure gets its own REST path and OAuth 2 scope with zero custom service-layer code.

External applications read CMS content over REST or GraphQL, authorized through an OAuth 2 application scoped strictly to the structures it needs. Liferay enforces permissions on every single request based on the authorizing user. If you use the **Client Credentials** flow, the app reads as one fixed user; if you need personalized access tied to each signed-in reader's roles, use the **Authorization Code** flow (with PKCE for browser and native apps). As always, keep client secrets strictly on the server, and configure a CORS entry whenever a browser app runs on another domain.

### One Subtle Identifier Gotcha: `id` vs. `siteId`

Before calling any content endpoint, you need to know which Space you are querying. Spaces are managed through the same `/o/headless-asset-library/v1.0/asset-libraries` endpoints used for asset libraries, with `type` set to `Space`.

> **API Gotcha:** When you read content from a Space, the `{scopeKey}` parameter in the URL expects the space's **`siteId`**, *not* its Space `id`. Mixing those two up is an easy way to burn an hour debugging empty responses. Both spaces and entries also carry an `externalReferenceCode` identifier.

### Core Endpoints and OAuth Scopes

Here are the documented read paths and their corresponding OAuth 2 scopes:

| Endpoint | What It Returns | OAuth 2 Scope |
| --- | --- | --- |
| `GET /o/cms/blogs/scopes/{scopeKey}/approved` | Latest approved version of each Blog entry | `cmsblog.everything.read` |
| `GET /o/cms/basic-web-contents/scopes/{scopeKey}/approved` | Approved Basic Web Content entries | `cmsbasicwebcontent.everything.read` |
| `GET /o/cms/basic-documents/scopes/{scopeKey}/approved` | Approved Basic Documents | `cmsbasicdocument.everything.read` |
| `GET /o/c/[plural]/scopes/{scopeKey}/approved` | Published entries of a custom content structure | `c_[structure].everything.read` |
| `POST /o/graphql` (namespace `c`) | Latest version in **any** status the caller can view | Per-object scope |

### Critical API Behaviors You Need to Design Around

Reading the endpoint list above, you might assume GraphQL and REST behave interchangeably. They do not, and missing these nuances can accidentally leak unpublished drafts to production users:

- **Published-only delivery requires `/approved`:** Any REST endpoint called *without* `/approved`, and **every GraphQL query**, returns the latest version in *any* status the authorizing user has permission to view, including `draft`, `pending`, `scheduled`, and `expired`. Calling `/approved` guarantees you get the latest approved version; even if an editor has saved a newer unpublished draft, the endpoint continues returning the published content.
- **GraphQL drops taxonomy and rich file URLs:** The GraphQL type for a CMS entry does not expose categories or keywords, whereas REST responses include both `taxonomyCategoryBriefs` and `keywords`. Similarly, file fields in GraphQL only return the file's ID and name; if your frontend needs image preview or thumbnail URLs, you have to pull them through REST using `nestedFields`.
- **Standard filtering and localization are built in:** Content endpoints accept common query parameters (`fields`, `filter`, `page`, `pageSize`, `search`, and `sort`) and honor the `Accept-Language` header for localized content.
- **Standalone Liferay CMS turns off `/o/headless-delivery`:** If you are running the 2026.Q4+ standalone SaaS product, remote access to the older `/o/headless-delivery` API is disabled, making these object APIs your read path.

### Putting It Together: The External App Integration Flow

When wiring up an external frontend or backend service to pull published CMS content, the documented end-to-end sequence looks like this:

1. **Create an OAuth 2 application** using the Headless Server profile and grant only the required structure read scopes (such as `cmsblog.everything.read` or `c_[structure].everything.read`).
2. **Add a CORS entry** if your consumer runs in a browser on another origin.
3. **Request an access token** from `/o/oauth2/token` (keeping any client secret server-side).
4. **Discover your space's `siteId`** by querying `/o/headless-asset-library/v1.0/asset-libraries` and grabbing `siteId` to use as `{scopeKey}`.
5. **Fetch published content** from `GET /o/cms/blogs/scopes/{scopeKey}/approved` (or your custom structure's `/o/c/[plural]/scopes/{scopeKey}/approved` endpoint), reserving `/o/graphql` for cases where status filtering, taxonomy metadata, and file thumbnail URLs are not required.

## Three Enterprise Patterns: Classic vs. Modern in Practice

Abstract feature tables only tell half the story. Looking at how teams actually deliver content highlights where the new CMS solves real headaches and where Classic still holds its ground.

### Traditional Website Management

This is the closest call. In Classic CMS, authors populate web content structures inside workflow-governed folders, designers own templates, and pages display content natively. In the modern CMS, you connect a Space to the site, create Display Page Templates for your structures, map fields directly to fragments, and list entries with the Collection Display fragment and auto-generated collection providers. Liferay explicitly supports running both systems in parallel on the same instance, so a mixed site is completely viable. Just keep in mind that classic display fragments will not read the new CMS objects.

### Multi-Channel Content Reuse

This is where the modern CMS clearly pulls ahead. Classic teams trying to share content across multiple sites usually run into site-scoped duplication, Global site permission headaches, or the admin-heavy Asset Library UI. In the modern CMS, you author once in a Space, standardize metadata with shared categories and tags across spaces, connect that Space to multiple Liferay sites, and serve the exact same records over REST or GraphQL to external apps. Liferay's own training materials illustrate this with a fictional company, Clarity, adopting Spaces and Liferay CMS specifically to deliver consistent content across multiple sites and global audiences.

### External Frontend and App Delivery

Headless consumption becomes much cleaner under the object-based model. Rather than bolting on a custom service layer, each published structure exposes a scoped, permission-aware REST endpoint right out of the box, though your integration contract now depends directly on structure naming and picking the `/approved` read path.

## The Honest Catch: Documented Limitations and Migration Reality

Before anyone pitches a wholesale migration off Classic CMS, it pays to read the fine print. Liferay is refreshingly transparent about current gaps in the headless CMS, and a few of them are potential blockers depending on how your sites are built.

### Rendering, Tooling, and Publications Gaps

- **Classic display fragments will not read CMS assets:** Both the **Web Content Display** and **Documents Display** fragments work exclusively with Classic assets, and several other fragments do not yet support CMS assets. If your existing pages rely heavily on those fragments, moving content to the new CMS means reworking page templates to use field mapping instead.
- **Classic image selectors are incompatible:** Image selection inside classic components, specifically Web Content, Blogs, and Knowledge Base, does not accept CMS objects.
- **Configuration and analytics selectors lag behind:** Content Page Configuration and certain item-selector features used for Analytics and Content Performance tracking cannot read Liferay CMS objects yet.
- **Publications do not track CMS changes:** If your release workflow depends on Liferay Publications to bundle and promote content and structural updates, note that Publications ignore CMS site content and structure changes, and the 2026.Q1 maintenance-mode reference lists "No direct replacement" for Publications.

### Coexistence, Not Lift-and-Shift Migration

If you went looking for a one-click "Migrate Classic Web Content to Liferay CMS" tool in the official docs, you would come up empty. No official classic-to-CMS migration procedure or automatic conversion tool was found in the reviewed documentation.

Instead, Liferay documents **coexistence**. Existing sites depending on Classic CMS keep working, new projects can adopt the headless CMS, and individual Liferay sites can select from both Spaces and Asset Libraries inside site mappings and collection displays. For moving definitions between environments, 2026.Q1 did add export and import for categories, tags, content structures, and translations.

From an architectural standpoint, running both systems side by side carries real operational weight: until classic content is retired, your organization maintains two content models, two workflow mechanisms, and two permission behaviors. If you eventually move classic content over, treat it as **content remodeling rather than a file copy**. Because classic templates, folder-based workflows, and classic display widgets have no one-to-one mapping, every classic structure deserves an explicit call: remodel, keep classic, or retire. In practice, the real complexity will not live in storing the data; it will concentrate in auditing page fragments, updating integrations, treating structure names as API contracts, and retraining editors as workflow ownership shifts from folder managers to structure owners.

## Where the Documentation Trail Stopped

Good technical decisions separate verified facts from assumptions. The analysis here is grounded exclusively in nineteen official Liferay Learn pages (dated September to October 2026), which leaves several areas unverified in the source material and worth checking directly before you finalize an architecture sign-off:

- **Classic CMS deep dives:** Official detail pages for Asset Publisher, classic versioning, publishing/expiration/review scheduling, classic localization, classic relationship fields, and the classic Web Content API were not opened.
- **Modern CMS mechanics:** Dedicated pages covering CMS translation workflows, scheduling/expiration/review dates, content previewing, friendly URL configuration, permissions references, and CMS dashboards/analytics were listed in navigation but not opened.
- **Platform & runtime specifics:** Pre-2025.Q4 history, the 2026.Q2 and 2026.Q4 maintenance-mode pages, staging support for CMS content, CMS-specific personalization or A/B testing, AI-assisted authoring in the new CMS, the underlying database schema and version storage mechanics, API caching/CDN/rate limits, and performance benchmarks comparing object storage to classic Web Content were not verified in the opened pages.
- **Visual diagrams in the source:** Two architectural/lifecycle diagrams in the underlying research notes appeared only as non-rendered widget placeholders, so only the text descriptions and companion tables accompanying them were used here.

## Practical Takeaways for Your Liferay Architecture

Liferay's shift to an object-backed, Space-organized headless CMS is a genuine architectural leap, not a coat of paint, and the fact that Classic CMS stays supported alongside it means you do not have to rush into a risky cutover.

- **Standardize team terminology early:** Write **Liferay CMS (headless)** and **Classic CMS** in technical specifications instead of "CMS 2.0."
- **Default to Spaces and structure governance on new work:** For new multi-channel initiatives, model your content in Spaces and structures by default, set space- and folder-level permission defaults early, and establish workflow governance on your content structures rather than falling back on folder habits.
- **Audit rendering gaps before touching Classic sites:** Resist the urge to migrate just because something newer exists. Test your actual page designs against the documented rendering gaps, especially Web Content Display, Documents Display, classic image selectors, Content Page Configuration, and Publications, before committing a site to CMS assets.
- **Anchor external apps on `/approved` REST + scoped OAuth 2:** When building external integrations, anchor customer-facing apps on the `/approved` REST endpoints, scope every OAuth 2 application tightly to the structures it reads, and keep token exchange and client secrets strictly server-side.
- **Validate standalone SaaS boundaries:** Only evaluate the 2026.Q4+ standalone Liferay CMS product if you are certain you do not need Liferay's page builder, Commerce, or Personalization, and always re-verify release flags, limitations, and the remaining unverified documentation pages against the exact quarterly release you plan to run.
