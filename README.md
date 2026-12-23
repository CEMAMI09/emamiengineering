# Emami Engineering

A static Astro site for Emami Engineering, a custom software engineering firm. The home page covers six capability areas, integrations, and engagement options. The Work page contains project concepts and engineering background. The work pages include illustrative concepts, an independent project, and prior professional experience. The inquiry page prepares a draft in the visitor’s browser.

## Run it locally

Use Node.js 22.23.4 or later.

```sh
npm ci
npm run dev
```

`npm run check` checks Astro and TypeScript files. `npm run build` generates `dist/`. `npm run preview` serves that build locally.

## Publishing

Set the following build variables in your hosting environment or in a local `.env`, using `.env.example` as a reference.

| Variable | Purpose |
| --- | --- |
| `PUBLIC_SITE_URL` | The live HTTPS origin. Enables canonical URLs, social sharing images, the sitemap, and indexing. Vercel production uses its production domain by default. Leave this unset for preview builds. |
| `PUBLIC_CONTACT_EMAIL` | A verified inquiry inbox. Enables the email link and the option to open a prepared draft in the visitor’s email app. When unset, the inquiry page offers a copyable draft. |

Build with `npm ci` and `npm run build`, publish `dist/`, and configure your static host to serve `404.html` for missing routes. The form prepares the inquiry locally. The visitor sends it from their own email app. No backend or paid service is required.

Capabilities and project content live in [src/lib](src/lib). The medical technology page uses a purpose-built illustrative interface and includes no employer screenshots or client results. Confirm the description of prior work before publication. The Struct page describes the project’s engineering focus without publishing performance claims.

Astro and its dependency tree run at build time. The deployed output contains HTML, CSS, WebP images, local fonts, and the small navigation and inquiry scripts. The current lockfile has advisories in Astro’s build-time SVG dependency chain. This project uses local assets and serves static output.

## Design research

| Reference | What worked and what to adapt |
| --- | --- |
| [STRV](https://www.strv.com/) | The project-first outline gives visitors a direct path to evidence. Distinct display, body, and mono roles give project captions a different rhythm from headlines. The reel and video-led project cards increase reliance on media, while its expansive menu fits a larger catalog. Emami uses a short navigation and two clearly attributed entries, each with a legible static preview. |
| [OAK’S LAB](https://www.oakslab.com/) | The charcoal palette and bright primary action make the conversion path obvious. Desktop places proof beside positioning and mobile stacks those elements in reading order. The combination of headline, proof rail, industries, and service dropdowns makes for a busy initial view, especially at phone widths. Emami uses one short service promise near the primary action and puts capabilities and the work examples near the top of the page. |
| [Lusion](https://lusion.co/) | Motion and project presentation are part of the studio’s proposition. Its compact menu and project labels let the work carry the experience. Its loading sequence can delay access to the message if rendering is slow. Emami puts legible copy and artwork in the initial HTML and reserves motion for small state changes. |
| [Vercel](https://vercel.com/) | The measured grid, generous white space, and disciplined typography make dense material easier to scan. Its mobile stack retains the hierarchy when the desktop hero spreads across columns. The product navigation carries more categories than a small studio needs. Emami applies the alignment and spacing to a narrower set of content. |
| [Hadrian](https://www.hadrian.co/) | Wide display type, mono technical labels, and cinematic industrial media make the brand feel connected to what it builds. The frame and dark palette make a distinct visual system. On constrained loads, the video and text reveal can delay the proposition. The restrained framing and technical captions informed how Emami presents its work. |

[Godly](https://godly.design/) was useful for checking how individual hero and footer ideas read in isolation. [Landbook](https://land-book.com/) provides full-page composition references, including mobile and visible-border treatments. [Curated](https://curated.design/) helps compare similar sectors and sections. Gallery previews provide quick visual comparisons, while the primary references provide the navigation, proof, and content context behind them.

## Current design

| Reference | Applied to Emami Engineering |
| --- | --- |
| [Atlas Studio, listed on Godly](https://godly.design/templates/atlas-studio/) | A slim header and a project grid with imagery ahead of captions. |
| [Soren, shortlisted through Landbook](https://land-book.com/bryntaylor) | Oversized opening type and compact technical labels. [Template and live demo](https://www.bryntaylor.co.uk/resources/soren-framer-template) |
| [By Association Only, on Curated](https://curated.design/sites/s/143606/) | Gallery-style framing, quiet dividers, and space around the work. |

The home page leads with the capability index and follows with six expandable service descriptions. Four illustrative concepts are collected on the Work page. The capability index also supplies the project categories on the inquiry page. The concept pages describe example implementation scopes, and their visuals use sample data. Struct and the medical technology overview sit under engineering background.

The Work page labels the project concepts as illustrative examples.

## Hero and homepage references

- [Stripe](https://stripe.com/) informed the moving color field. Emami renders an original animated ribbon with layered color and fine strands behind the angled phone mockup.
- [Calendly](https://calendly.com/) informed the software previews, integration diagram, and the four expanding delivery stages. The delivery cards use original copy and interface diagrams.
- [Pylon](https://www.usepylon.com/) informed how color frames the hero visuals, and [Aren](https://www.aren.com/) informed the use of a device mockup to make the software concrete.

The phone shows a static, illustrative business dashboard with sample data. The procedural ribbon follows the system reduced-motion preference. The static WebP frame is used when the canvas is unavailable.

## Visual assets

The [monitor artwork](public/images/device-operations-study-1500.webp) from the earlier ImageGen pass is used on the medical technology page. The project concepts use original interface mockups written in HTML and CSS. The [social sharing image](public/images/social-engineering.jpg) uses the capability-first hero copy and the supplied logo.

The [phone frame](public/images/dashboard-phone.webp) was created with the built-in ImageGen tool. The dashboard is composed in HTML and CSS.

<details>
<summary>Phone frame image prompt</summary>

Use case: product-mockup. Asset type: photorealistic transparent device frame for a website, to be composited with a separate dashboard. Generate only a tall generic premium black titanium smartphone, complete from top to bottom, exactly front-on orthographic elevation, perfectly vertical and horizontal edges, flat front view with NO angle, no perspective or visible thick lateral sides. Modern thin dark graphite and brushed dark titanium perimeter, realistic restrained silver edge reflections, small physical side buttons on each applicable edge, tight symmetrical black bezel, soft rounded corners. The entire interior display is a smooth static solid very dark near-black without any UI, labels, colored gradients, or reflections across it, and the screen edge is visibly defined against the hard bezel. A subtle tiny centered black camera island at the top of the display is okay. Form factor typical tall 9:19 smartphone, subtly rounded titanium metal with photoreal physical finish and a precisely finished edge. The portrait canvas has transparent background. Center the smartphone, fill most of portrait height with a little transparent margin around it, preserve the full silhouette and never crop at any edge. Soft studio highlights on the metal edge only. No logo, text, display content, hand, accessories, floor, texture outside device, no drop shadow, no backdrop, no watermark, no extra device. No room nor background. Visually indistinguishable from professional isolated packshot photography of a generic device, with a neutral restrained hardware design.

</details>

The integration map uses locally stored brand marks from the [Stripe media assets](https://stripe.com/newsroom/information), [theSVG](https://thesvg.org/), and [SVG Logos](https://github.com/gilbarbara/logos). The Google mark identifies the Google Workspace example.
