# Design Brief

## Direction

Premium Digital College Register — A refined, institutional dashboard combining traditional attendance ledger clarity with modern smart features.

## Tone

Professional yet approachable. Clean cool-white backgrounds with institutional depth — trusted academic aesthetic, not sterile corporate.

## Differentiation

Multi-level surface hierarchy with institutional branding stripe, register ledger-inspired attendance marking interface, and context-aware accent usage for student attendance status.

## Color Palette

| Token      | OKLCH       | Role                              |
| ---------- | ----------- | --------------------------------- |
| background | 0.98 0 230  | Primary surface, light mode       |
| foreground | 0.18 0 230  | Primary text on light surfaces    |
| card       | 1.0 0 230   | Elevated card surfaces            |
| primary    | 0.42 0 240  | CTA, active states, headers       |
| accent     | 0.60 0 170  | Highlights, student status badge  |
| muted      | 0.94 0 230  | Subtle backgrounds, disabled      |

## Typography

- Display: Space Grotesk — Dashboard headers, section titles, institutional branding
- Body: Figtree — UI labels, attendance marking, body copy
- Mono: Geist Mono — Data tables, code snippets (optional)
- Scale: Hero `text-4xl font-bold tracking-tight`, H2 `text-2xl font-semibold tracking-tight`, Label `text-xs font-semibold tracking-widest uppercase`, Body `text-sm`

## Elevation & Depth

Subtle layering via background tints (card > background) and minimal shadows (`shadow-subtle`, `shadow-elevated`). No deep shadows or glow effects — clarity over drama.

## Structural Zones

| Zone    | Background      | Border     | Notes                                              |
| ------- | --------------- | ---------- | -------------------------------------------------- |
| Header  | `bg-card`       | `border-b` | Institutional stripe with logo, title, user menu  |
| Content | `bg-background` | —          | Main attendance register area, cards on white     |
| Sidebar | `bg-card`       | `border-r` | Navigation, class/section filters                 |
| Footer  | `bg-muted/20`   | `border-t` | Save status, export options, metadata             |

## Spacing & Rhythm

Spacious vertical rhythm with 1rem gaps between content sections, 0.5rem micro-spacing within grouped UI. Card padding 1.5rem, button groups 0.5rem, table rows 0.75rem.

## Component Patterns

- Buttons: `bg-primary text-primary-foreground rounded-md`, hover `bg-primary/90`, active `bg-primary/85`
- Cards: `bg-card border-border rounded-lg shadow-subtle`, no background variation
- Badges: `text-xs font-semibold rounded-sm`, present `bg-chart-2 text-foreground`, absent `bg-muted text-muted-foreground`
- Toggle: Single-click status buttons (Present/Absent/Late/Leave), inactive muted, active navy primary

## Motion

- Entrance: Fade in 200ms `ease-out` for cards and modals
- Hover: `transition-smooth` (0.3s cubic-bezier) on buttons, links, attendance toggles
- Decorative: None — clarity and speed prioritized over animation

## Constraints

- No gradients or background textures
- Minimal shadows only for elevation clarity
- Always use semantic tokens, never raw colors
- Institutional logo prominently visible in header
- Table data must remain accessible at all breakpoints

## Signature Detail

Institutional branding stripe (navy primary + off-white card background) at the top of every page — signals trust and college identity without overwhelm.
