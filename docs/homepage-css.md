# Homepage CSS guide

The homepage styles live in [`app/globals.css`](../app/globals.css). This is a global stylesheet, so it also contains the contact page styles near the end. The homepage markup and interactive states are in [`app/page.jsx`](../app/page.jsx); the shared responsive header is in [`app/components/site-header.jsx`](../app/components/site-header.jsx).

## How the stylesheet is organized

The file is applied from top to bottom. Later rules can override earlier rules for the same selector.

1. **Foundation** - Google Fonts, color and font custom properties, browser resets, and the centered `.page-width` and `.section-pad` containers.
2. **Homepage components** - Header and navigation, hero, search form, value cards, destination cards, tour cards, the effortless-travel section, quote, and footer.
3. **Responsive rules** - Breakpoints at 1000px, 720px, and 380px, plus reduced-motion handling.
4. **Art-direction overrides** - The `Vibrant-luxe art direction` and `Premium travel finish` blocks restyle existing components. The later premium block wins when both blocks set the same property.
5. **Additional sections and refinements** - Experience cards, planning steps, FAQ, contact page, and the final search-form adjustments.

When a style appears not to match its first definition, search later in the file for another rule for the same selector before changing it.

## Theme tokens

The `:root` block defines reusable starting values:

| Token | Purpose |
| --- | --- |
| `--ink` | Main dark text |
| `--forest`, `--forest-deep` | Dark surfaces and actions |
| `--cream`, `--paper` | Warm page and card backgrounds |
| `--lime` | Accent color used by the initial theme |
| `--muted`, `--line` | Secondary text and borders |
| `--serif`, `--sans` | Display and interface font stacks |

Some final-theme rules use direct colors, such as antique gold `#e4c990`, instead of the initial `--lime` value. Check both the token and later overrides when adjusting the palette.

## Homepage sections

| Area | Main selectors | What they control |
| --- | --- | --- |
| Header | `.site-header`, `.nav-shell`, `.brand`, `.main-nav`, `.menu-toggle` | Logo, desktop links, mobile menu, translucent border and blur |
| Hero | `.hero`, `.hero-backdrop`, `.hero-inner`, `.hero-copy` | Hero height, image overlay, title, copy, and layout |
| 3D travel artwork | `.hero-art`, `.travel-globe`, `.orbital`, `.orbit-pin`, `.float-note` | Perspective globe, orbit rings, pins, and floating labels |
| Journey search | `.journey-search`, `.search-field`, `.search-submit` | Filter panel layout, fields, focus, and button styling |
| Introduction | `.intro-section`, `.value-grid`, `.value-card` | Intro copy and the three travel-value cards |
| Destinations | `.destinations-section`, `.destination-grid`, `.destination-card` | Destination tiles, image overlays, and hover effects |
| Tours | `.tours-section`, `.journey-grid`, `.journey-card` | Tour cards, carousel controls, filters, and empty state |
| Experiences | `.experience-section`, `.experience-grid`, `.experience-card` | Experience image cards and their hover transitions |
| Travel support | `.effortless-section`, `.planning-section`, `.planning-step` | Service highlights and the trip-planning steps |
| FAQ and quote | `.faq-section`, `.faq-item`, `.quote-section` | Expandable questions and testimonial styling |
| Footer | `.site-footer`, `.footer-cta`, `.footer-bottom` | Final call to action and footer layout |

The hero background image is `/ouver.jpg` from `public`. A dark gradient is layered over it for text contrast. The globe and orbit effects are CSS layers and transforms rather than a separate 3D rendering library.

## Header component code

The shared header is implemented in [`app/components/site-header.jsx`](../app/components/site-header.jsx) and used by both the homepage and contact page.

- The `navigation` array defines the four labels and their home-page anchor targets.
- `isHome` controls link destinations: on the homepage links point to local anchors; on other pages they point back to those anchors on `/`.
- `menuOpen` is React state. The menu button toggles it, updates `aria-expanded` and its accessible label, and applies `.nav-open` to the navigation.
- Selecting a link closes the mobile menu.
- The visual and responsive rules are in `app/globals.css`: `.site-header`, `.nav-shell`, `.brand`, `.main-nav`, `.menu-toggle`, and `.nav-open`.

To change the links, edit the `navigation` array. To change the logo text or markup, edit the brand anchor in `SiteHeader`. Keep its class names aligned with the CSS selectors.

## Homepage hero code

The homepage hero and search form are JSX in [`app/page.jsx`](../app/page.jsx). The page starts with `<SiteHeader isHome />`, followed by this structure:

```jsx
<main id="top">
  <section className="hero">
    <div className="hero-backdrop" />
    <div className="hero-inner page-width">
      <div className="hero-copy reveal-on-scroll">...</div>
      <div className="hero-art reveal-on-scroll">...</div>
      <div className="hero-index reveal-on-scroll">...</div>
    </div>
    <form className="journey-search page-width">...</form>
  </section>
</main>
```

- `.hero-backdrop` is a decorative layer. Its final CSS rule combines `/ouver.jpg` with dark gradients to keep the foreground readable.
- `.hero-copy` contains the eyebrow, headline, and intro text.
- `.hero-art` contains the globe, shine, orbital rings, pins, floating labels, and coordinates. These elements are positioned and animated by CSS.
- `.hero-index` is the small slide/scroll indicator beneath the main hero content.
- `.journey-search` contains controlled destination, travel-style, and trip-length selects. `filteredJourneys` is memoized from the active destination, travel style, and duration state.
- Submitting the form applies the selected destination and smoothly scrolls to the tours section. The search and carousel behavior is implemented in `app/page.jsx`, not in CSS.

Change content and behavior in `app/page.jsx`; change layout, colors, imagery, or animation in `app/globals.css`. Keep the class names in both files synchronized.

## Responsive behavior

- **At 1000px and below:** reduce outer gutters and adapt the hero and content spacing.
- **At 720px and below:** show the menu button, collapse the navigation, stack most content, change the destination grid to two columns, and rearrange the journey filters.
- **At 380px and below:** tighten gutters and reduce the hero artwork and card sizes for narrow phones.
- **Reduced motion:** the `prefers-reduced-motion` rules shorten or disable transitions and animations for users who request less motion.

The menu's open state is applied by the shared header as `.nav-open`. Scroll reveals use `.reveal-on-scroll` and `.is-revealed`; the homepage adds the revealed class with an `IntersectionObserver` in `app/page.jsx`.

## Contact page styles

Selectors beginning with `.contact-` are for the separate contact route, not the homepage. They share the global font, button, header, and responsive navigation styles but define their own hero, form, and content layout.

## Safe editing tips

- Change shared palette values in `:root` when the whole site should be affected.
- Prefer a focused selector such as `.destination-card` when a change should affect only one component.
- Keep mobile overrides in the existing media queries and account for the narrowest 380px breakpoint.
- Preserve the reduced-motion rules when adding animation.
- Check later overrides before adding another rule; consolidating duplicate declarations can be a separate cleanup task.
