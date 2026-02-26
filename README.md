# The Oracle — Numerology Blueprint PDF Generator

A data-driven PDF generator that produces fully personalized 16-page numerology blueprints. Every paragraph, journal prompt, compatibility rating, and career recommendation is determined by the person's numerological numbers — nothing is hardcoded.

## Quick Start

```bash
npm run generate
```

This generates `The_Oracle_Numerology_Blueprint_Enhanced.pdf` in the project root.

To generate for a different person, edit the `P` object at the top of `generate-enhanced-pdf.js`:

```js
const P = {
  firstName: 'Sarah',
  birthDate: 'August 22, 1993',
  numbers: { lifePath: 7, expression: 3, soulUrge: 9, birthday: 22, personality: 5, maturity: 1 },
  personalYear: 4,
};
```

**Valid number values:** 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33 (Personal Year is 1-9 only).

## How It Works

1. **`generate-enhanced-pdf.js`** defines the person input (`P`) and the full HTML/CSS template for all 16 pages
2. **`load-content.js`** reads 11 JSON content files, looks up entries by the person's numbers, replaces `{placeholder}` tokens with actual values, and returns a fully resolved data object (`D`)
3. The HTML template references `D.*` for all prose, traits, prompts, compatibility data, etc.
4. The final HTML is sent to the **Browserless API** which renders it as a PDF

## Project Structure

```
NumberPDF/
  generate-enhanced-pdf.js    # Main entry point — HTML template + PDF generation
  load-content.js             # Content loader — JSON lookup + placeholder replacement
  content/
    life-path.json            # 12 entries (1-9, 11, 22, 33) — heaviest file (~20 fields each)
    expression.json           # 12 entries
    soul-urge.json            # 12 entries
    birthday.json             # 12 entries
    personality.json          # 12 entries
    maturity.json             # 12 entries
    personal-year.json        # 9 entries (1-9)
    combos/
      lp-su.json              # 144 entries — Life Path + Soul Urge archetypes
      lp-expr.json            # 144 entries — Life Path + Expression interactions
      birthday-maturity.json  # 144 entries — Birthday + Maturity interactions
      su-personality.json     # 144 entries — Soul Urge + Personality interactions
```

**Total prose entries:** 657 pre-generated variants covering every valid number combination.

## PDF Pages

| # | Page | Content Source |
|---|------|---------------|
| 1 | Cover | `D.firstName`, `D.birthDate` |
| 2 | Table of Contents | All section names, dynamically assembled |
| 3 | How to Read This Blueprint | `D.lifePath.value`, `D.soulUrge.value`, `D.combo.archetype` |
| 4 | Core Numbers Overview | All 6 number values, names, and traits |
| 5 | Life Path Deep Dive | `D.lifePath.*` — description, strengths, challenges, hidden talent, professional trap, journal prompts |
| 6 | Famous People + Expression | `D.lifePath.famousPeople`, `D.expression.*` |
| 7 | Soul Urge | `D.soulUrge.*`, `D.combo.rarityPercent`, `D.combo.rarityDescription` |
| 8 | Birthday + Personality | `D.birthday.*`, `D.personality.*` |
| 9 | Maturity | `D.maturity.*`, `D.lpExpr.convergencePoint`, `D.lpExpr.practicalMeaning` |
| 10 | Unique Combination | `D.combo.*`, `D.lpExpr.interaction`, `D.bdayMat.interaction`, `D.suPers.interaction` |
| 11 | Relationship Matrix | `D.lifePath.relationshipMatrix`, `D.lifePath.relationshipPattern`, `D.lifePath.idealPartner` |
| 12 | Career & Purpose | `D.lifePath.careerIntro`, `D.lifePath.careers`, `D.lifePath.pathsToAvoid`, `D.combo.purposeStatement` |
| 13 | Lucky Numbers, Colors & Elements | `D.lifePath.powerNumbers`, `D.lifePath.powerColors`, `D.lifePath.element`, `D.lifePath.elementDescription` |
| 14 | Year Ahead Forecast | `D.personalYear.*` (name, description, quarterly breakdown) |
| 15 | Numerology Dashboard | All 6 numbers at a glance + archetype + element |
| 16 | Quick Reference Card | Summary of strengths, challenges, careers, purpose, colors, numbers |

## Content System

See [docs/CONTENT.md](docs/CONTENT.md) for full documentation of all JSON schemas, the placeholder system, and how to add or edit content.

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for a detailed walkthrough of the data flow, the `buildPersonData()` function, and the HTML template structure.

## Requirements

- **Node.js** 18+ (uses native `fetch`)
- **Browserless API token** (hardcoded in `generate-enhanced-pdf.js` — move to env var for production)
- No npm dependencies required
