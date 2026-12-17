# Vyas Law design system

Concept: a drawing set. Burgundy is the cut-material fill in architectural line drawings; everything else is ivory paper, ink and hairline rules. There are no photographs, no cards and no gradients.

## Colour (tokens in `src/index.css`)
- ivory `#F7F6F2` page ground; stone `#EAE7E0` second ground; ink `#202321` text and the dark close; burgundy `#702C38` primary fill and action; poché `#4B1B26` deep fill inside drawings; hairline `#D6D2C7`.
- Secondary text: `--color-subtle #5C5C57` for all small text (6.2:1 on ivory). `--color-muted #74746F` (the brief's grey, 4.3:1) is for large type only.

## Type
- Instrument Serif for display, set tight (-0.02em), never above 6rem. Inter (variable) for text, 1rem to 1.125rem body. Noto Sans Gujarati and Devanagari (bold) for the language list. All self-hosted.

## Layout and components
- One `.wrap` container (max about 1248px), 12-column grids, asymmetric 5/7 and 4/8 splits. Hairline rules separate rows instead of boxes.
- Buttons: rectangular, 2px radius, burgundy fill with an ink wipe on hover; ghost and light variants for dark grounds.
- `Plate` holds seven original SVG drawings (door, house, table, bridge, frame, arch, stair). Strokes draw in once; the home practice-area list redraws the plate on hover and focus.
- `Accordion`, `Checklist`, `Reveal`, `PageHead`, `SplitSection`, `CtaBand` are the reusable blocks.

## Motion
- Page-in fade and rise (under 1s), one-time scroll reveals, stroke draw-in, button wipe. `prefers-reduced-motion` removes all of it and leaves content visible.

## Accessibility
- Skip link, focus ring in burgundy (cream on dark grounds), full-screen mobile menu with focus trap, ARIA on accordions and the progress list, form errors announced.
