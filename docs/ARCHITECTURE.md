# Architecture Documentation

A detailed walkthrough of how the numerology PDF generator works, from input to output.

---

## Table of Contents

- [System Overview](#system-overview)
- [Data Flow](#data-flow)
- [Person Input Object (P)](#person-input-object-p)
- [Content Loader (load-content.js)](#content-loader-load-contentjs)
  - [buildPersonData() Function](#buildpersondata-function)
  - [Placeholder Replacement](#placeholder-replacement)
  - [Error Handling](#error-handling)
  - [Output: The D Object](#output-the-d-object)
- [PDF Generator (generate-enhanced-pdf.js)](#pdf-generator-generate-enhanced-pdfjs)
  - [Section Colors (SC)](#section-colors-sc)
  - [SVG Icons (ICONS)](#svg-icons-icons)
  - [Helper Functions](#helper-functions)
  - [HTML Template Structure](#html-template-structure)
  - [Browserless API Call](#browserless-api-call)
- [File Dependencies](#file-dependencies)

---

## System Overview

```
                    ┌─────────────────────────┐
                    │   Person Input (P)      │
                    │   firstName, birthDate,  │
                    │   numbers, personalYear  │
                    └────────────┬────────────┘
                                 │
                                 v
                    ┌─────────────────────────┐
                    │   load-content.js        │
                    │   buildPersonData(P)     │
                    │                          │
                    │   1. Read 11 JSON files  │
                    │   2. Lookup by numbers   │
                    │   3. Replace placeholders│
                    │   4. Return D object     │
                    └────────────┬────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │     11 JSON Files        │
                    │     content/*.json        │
                    │     content/combos/*.json │
                    └─────────────────────────┘
                                 │
                                 v
                    ┌─────────────────────────┐
                    │   generate-enhanced-     │
                    │   pdf.js                 │
                    │                          │
                    │   HTML template uses     │
                    │   D.* for all prose      │
                    │   SC for colors          │
                    │   Helper fns for layout  │
                    └────────────┬────────────┘
                                 │
                                 v
                    ┌─────────────────────────┐
                    │   Browserless API        │
                    │   HTML → PDF rendering   │
                    └────────────┬────────────┘
                                 │
                                 v
                    ┌─────────────────────────┐
                    │   .pdf file on disk      │
                    └─────────────────────────┘
```

---

## Data Flow

1. **Input:** The `P` object defines the person (name, birth date, all 7 numbers)
2. **Lookup:** `buildPersonData(P)` reads all JSON files and extracts entries matching the person's numbers
3. **Resolution:** All `{placeholder}` tokens in the raw content are replaced with actual values
4. **Assembly:** The resolved content is assembled into a single `D` object
5. **Rendering:** The HTML template interpolates `D.*` values into a 16-page document
6. **PDF:** The HTML is sent to Browserless which renders it as a styled PDF

---

## Person Input Object (P)

```js
const P = {
  firstName: 'Sarah',              // Used throughout all prose via {firstName}
  birthDate: 'August 22, 1993',    // Displayed on cover and reference pages
  numbers: {
    lifePath: 7,                   // Valid: 1-9, 11, 22, 33
    expression: 3,                 // Valid: 1-9, 11, 22, 33
    soulUrge: 9,                   // Valid: 1-9, 11, 22, 33
    birthday: 22,                  // Valid: 1-9, 11, 22, 33
    personality: 5,                // Valid: 1-9, 11, 22, 33
    maturity: 1,                   // Valid: 1-9, 11, 22, 33
  },
  personalYear: 4,                 // Valid: 1-9 only
};
```

The numbers are pre-calculated during onboarding from the person's **first name** and **birth date**. The PDF generator does not perform any numerology calculations — it only looks up content based on the provided numbers.

---

## Content Loader (load-content.js)

### buildPersonData() Function

The single exported function. Takes a `P` object and returns a fully resolved `D` object.

**Steps:**

1. **Load files** — Reads all 11 JSON content files synchronously from `content/`
2. **Lookup entries** — Uses `lookup(data, key, label)` to find the entry for each number. Throws a descriptive error if a key is missing.
3. **Build vars** — Assembles a `vars` object with all placeholder values (firstName, all number values and names, archetype, element)
4. **Replace & assemble** — Calls `replacePlaceholders()` on each content entry, spreads the result into the `D` object

### Placeholder Replacement

The `replacePlaceholders(obj, vars)` function is recursive:

- **Strings:** Replaces all `{key}` tokens with values from `vars`
- **Arrays:** Maps over each element recursively
- **Objects:** Creates a new object with each value replaced recursively
- **Primitives** (numbers, booleans, null): Passed through unchanged

The regex `/\{(\w+)\}/g` matches any `{word}` pattern. Unmatched tokens pass through unchanged.

### Error Handling

The `lookup()` helper throws clear errors when a number key doesn't exist in a content file:

```
Error: Missing content for Life Path = 99. Valid keys: 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33
```

This catches invalid inputs immediately rather than producing cryptic `TypeError` crashes downstream.

### Output: The D Object

The returned `D` object has this shape:

```js
{
  // Person info
  firstName: "Sarah",
  birthDate: "August 22, 1993",

  // Core numbers (each has .value + all fields from the JSON entry, placeholders resolved)
  lifePath:    { value: 7,  name: "The Seeker",         traits: [...], description: "...", ... },
  expression:  { value: 3,  name: "The Communicator",   traits: [...], description: "...", ... },
  soulUrge:    { value: 9,  name: "The Humanitarian",   traits: [...], description: "...", ... },
  birthday:    { value: 22, name: "The Master Builder",  traits: [...], description: "...", ... },
  personality: { value: 5,  name: "The Free Spirit",     traits: [...], description: "...", ... },
  maturity:    { value: 1,  name: "The Pioneer",         traits: [...], description: "...", ... },
  personalYear:{ value: 4,  name: "The Year of...",      description: "...", quarters: [...] },

  // Combo content (placeholders resolved)
  combo:   { archetype: "The Seeker-Healer", description: "...", rarityPercent: 4, ... },
  lpExpr:  { interaction: "...", convergencePoint: "...", practicalMeaning: "..." },
  bdayMat: { interaction: "..." },
  suPers:  { interaction: "..." },
}
```

Every string field has had its `{placeholder}` tokens replaced. For example, `{firstName}` becomes `"Sarah"` and `{lpValue}` becomes `"7"`.

---

## PDF Generator (generate-enhanced-pdf.js)

### Section Colors (SC)

A static object mapping each section to its color scheme:

```js
const SC = {
  lifePath:     { p: '#d4af37', bg: 'rgba(212,175,55,0.06)', b: 'rgba(212,175,55,0.3)' },
  expression:   { p: '#c084fc', bg: '...', b: '...' },
  soulUrge:     { p: '#f472b6', bg: '...', b: '...' },
  birthday:     { p: '#60a5fa', bg: '...', b: '...' },
  personality:  { p: '#34d399', bg: '...', b: '...' },
  maturity:     { p: '#fbbf24', bg: '...', b: '...' },
  relationship: { p: '#fb923c', bg: '...', b: '...' },
  career:       { p: '#a78bfa', bg: '...', b: '...' },
  lucky:        { p: '#2dd4bf', bg: '...', b: '...' },
  yearAhead:    { p: '#e879f9', bg: '...', b: '...' },
};
```

- `.p` — Primary color (headings, borders, accents)
- `.bg` — Background tint (cards, callout backgrounds)
- `.b` — Border color (card borders)

### SVG Icons (ICONS)

Four Lucide-style SVG icons used for career path cards:

| Key | Icon | Used For |
|-----|------|----------|
| `search` | Magnifying glass | Research & Analysis careers |
| `cpu` | Microchip | Technology & Engineering careers |
| `penLine` | Pen | Writing & Academia careers |
| `heart` | People | Healing & Counseling careers |

Career entries in `life-path.json` reference these via `iconKey`. The generator maps `iconKey` to the actual SVG string.

### Helper Functions

| Function | Purpose |
|----------|---------|
| `geo(opacity)` | Returns SVG sacred geometry background (concentric circles + triangles) |
| `sh(title, subtitle, color)` | Section header with diamond accent and styled title |
| `nb(number, size, color)` | Circular number badge with border |
| `jb(prompts, color)` | Journal prompts box with pencil icons |
| `pg(id)` | Opens a page div with background effects, corner decorations, and geometry |
| `epg()` | Closes a page div |
| `co(title, text, color, bg)` | Colored left-border callout box |
| `cc(html, style)` | Generic content card |
| `compatColor(rating)` | Returns color for compatibility rating (Very High=green, Low=red) |
| `compatBg(rating)` | Returns background color for compatibility rating |
| `compatCell(rating)` | Returns a styled table cell for the relationship matrix |

### HTML Template Structure

The template is a single template literal that builds a complete HTML document with:

- **Google Fonts** — Cinzel (headings), Cormorant Garamond (body), Inter (labels)
- **Dark theme** — Deep navy/black background (#050510) with gold accents (#d4af37)
- **16 pages** — Each page is a fixed-size div (612x792px, US Letter) with `page-break-after: always`
- **Visual elements** — Corner decorations, noise texture overlay, radial gradient backgrounds, sacred geometry SVG

Each page starts with `${pg('page-id')}` and ends with `${epg()}`. Content between these markers is laid out using the helper functions and direct `D.*` references.

### Browserless API Call

The final step sends the HTML to Browserless for PDF rendering:

```js
const response = await fetch('https://production-sfo.browserless.io/pdf?token=...', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    html,
    options: {
      width: '612px',      // US Letter width
      height: '792px',     // US Letter height
      printBackground: true,
      displayHeaderFooter: false,
      margin: { top: 0, bottom: 0, left: 0, right: 0 },
    },
    gotoOptions: { waitUntil: 'networkidle0', timeout: 60000 },
  }),
});
```

The response is a binary PDF buffer, written to `The_Oracle_Numerology_Blueprint_Enhanced.pdf`.

---

## File Dependencies

```
generate-enhanced-pdf.js
  └── load-content.js
        ├── content/life-path.json
        ├── content/expression.json
        ├── content/soul-urge.json
        ├── content/birthday.json
        ├── content/personality.json
        ├── content/maturity.json
        ├── content/personal-year.json
        ├── content/combos/lp-su.json
        ├── content/combos/lp-expr.json
        ├── content/combos/birthday-maturity.json
        └── content/combos/su-personality.json
```

No external npm dependencies. Only requires Node.js 18+ (for native `fetch`).
