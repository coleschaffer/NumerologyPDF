# Content System Documentation

This document covers all 11 JSON content files, their schemas, the placeholder system, and how to add or edit content.

---

## Table of Contents

- [Overview](#overview)
- [Placeholder System](#placeholder-system)
- [Single-Number Content Files](#single-number-content-files)
  - [life-path.json](#life-pathjson)
  - [expression.json](#expressionjson)
  - [soul-urge.json](#soul-urgejson)
  - [birthday.json](#birthdayjson)
  - [personality.json](#personalityjson)
  - [maturity.json](#maturityjson)
  - [personal-year.json](#personal-yearjson)
- [Combination Content Files](#combination-content-files)
  - [combos/lp-su.json](#comboslp-sujson)
  - [combos/lp-expr.json](#comboslp-exprjson)
  - [combos/birthday-maturity.json](#combosbirthday-maturityjson)
  - [combos/su-personality.json](#combossu-personalityjson)
- [Valid Number Keys](#valid-number-keys)
- [Editing Content](#editing-content)
- [Adding a New Number Type](#adding-a-new-number-type)

---

## Overview

All prose content displayed in the PDF is stored in JSON files under the `content/` directory. No prose is hardcoded in the generator. The system has two tiers:

- **Single-number files** (7 files, 81 total entries) — content determined by one numerology number
- **Combination files** (4 files, 576 total entries) — content determined by a pair of numbers

At runtime, `load-content.js` reads all files, looks up entries by the person's numbers, replaces placeholder tokens, and returns a fully resolved data object.

---

## Placeholder System

All prose in the JSON files uses placeholder tokens in `{curlyBraces}` format. These are replaced at runtime with actual values before the content reaches the PDF template.

### Available Placeholders

| Placeholder | Replaced With | Example |
|-------------|--------------|---------|
| `{firstName}` | Person's first name | Sarah |
| `{birthDate}` | Person's birth date string | August 22, 1993 |
| `{lpValue}` | Life Path number | 7 |
| `{lpName}` | Life Path archetype name | The Seeker |
| `{exprValue}` | Expression number | 3 |
| `{exprName}` | Expression archetype name | The Communicator |
| `{suValue}` | Soul Urge number | 9 |
| `{suName}` | Soul Urge archetype name | The Humanitarian |
| `{bdayValue}` | Birthday number | 22 |
| `{bdayName}` | Birthday archetype name | The Master Builder |
| `{persValue}` | Personality number | 5 |
| `{persName}` | Personality archetype name | The Free Spirit |
| `{matValue}` | Maturity number | 1 |
| `{matName}` | Maturity archetype name | The Pioneer |
| `{pyValue}` | Personal Year number | 4 |
| `{pyName}` | Personal Year name | The Year of Foundation & Structure |
| `{archetype}` | LP+SU combo archetype | The Seeker-Healer |
| `{element}` | Life Path element | Water |

### Placeholder Rules

- All prose uses `{firstName}` instead of gendered pronouns (no he/she/they)
- Journal prompts use second-person "you/your" (no placeholders needed)
- Placeholders are replaced recursively through all strings, arrays, and nested objects
- If a placeholder token has no matching variable, it passes through unchanged (e.g., `{unknownVar}` stays as-is)

---

## Single-Number Content Files

### life-path.json

The largest and most complex content file. Each of the 12 entries contains approximately 20 fields that drive the Life Path, Relationship, Career, and Lucky Numbers pages.

**Keys:** `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `11`, `22`, `33`

**Schema:**

```json
{
  "7": {
    "name": "The Seeker",
    "traits": ["Analytical", "Introspective", "Truth-Driven"],
    "description": "Life Path 7 is one of the rarest... {firstName} is wired for depth...",
    "strengths": "Deep intuition, analytical precision, independent thinking...",
    "challenges": "Emotional isolation, overthinking, trust issues...",
    "hiddenTalent": "The ability to see patterns others miss... {firstName}'s subconscious...",
    "professionalTrap": "Accepting roles that value output but not process... {firstName} needs space...",
    "journalPrompts": [
      "When do you feel most aligned with your purpose?",
      "What truth have you been avoiding?",
      "Describe a moment when your analytical mind solved something..."
    ],
    "famousPeople": [
      { "name": "Nikola Tesla", "desc": "Visionary inventor who preferred solitude" },
      { "name": "Princess Diana", "desc": "Intuitive empath who saw beneath appearances" },
      { "name": "Leonardo DiCaprio", "desc": "Deeply private despite public fame" },
      { "name": "Julia Roberts", "desc": "Quiet intensity beneath a magnetic surface" },
      { "name": "Stephen Hawking", "desc": "Relentless seeker of universal truth" },
      { "name": "Eric Clapton", "desc": "Channeled inner depth into transcendent art" }
    ],
    "relationshipMatrix": [
      { "lp": 1, "love": "High", "friendship": "Medium", "family": "Medium", "dynamic": "Pioneer + Seeker: mutual respect for independence" },
      { "lp": 2, "love": "Very High", "friendship": "High", "family": "High", "dynamic": "Deep emotional + intellectual bond" },
      ...
    ],
    "relationshipPattern": "As a 7, {firstName} attracts people who sense {firstName}'s depth...",
    "idealPartner": "The numbers suggest {firstName}'s deepest connections form with Life Path 2s and 7s...",
    "careerIntro": "{firstName}'s numerological profile points to careers that reward deep thinking...",
    "careers": [
      { "iconKey": "search", "title": "Research & Analysis", "desc": "Data science, market research..." },
      { "iconKey": "cpu", "title": "Technology & Engineering", "desc": "Software architecture..." },
      { "iconKey": "penLine", "title": "Writing & Academia", "desc": "Technical writing, philosophy..." },
      { "iconKey": "heart", "title": "Healing & Counseling", "desc": "Psychology, therapy..." }
    ],
    "pathsToAvoid": "High-volume sales, customer-facing roles that drain {firstName}'s energy...",
    "element": "Water",
    "elementDescription": "Water is the element of the subconscious... {firstName} processes the world through feeling...",
    "powerColors": [
      { "name": "Violet", "desc": "Spiritual insight and deep thinking.", "hex": "#8B5CF6" },
      { "name": "Silver", "desc": "Clarity and intuition.", "hex": "#C0C0C0" },
      { "name": "Sea Green", "desc": "Healing and balance.", "hex": "#2DD4BF" }
    ],
    "powerNumbers": [7, 16, 25, 34, 43],
    "bestCompatibility": "Life Path 2 & 7"
  }
}
```

**Field details:**

| Field | Type | Description |
|-------|------|-------------|
| `name` | string | Archetype name (e.g., "The Seeker") |
| `traits` | string[3] | Three defining trait words |
| `description` | string (~110 words) | Main Life Path description |
| `strengths` | string | Comma-separated strengths list |
| `challenges` | string | Comma-separated challenges list |
| `hiddenTalent` | string (~40 words) | Hidden talent description |
| `professionalTrap` | string (~40 words) | Professional vulnerability |
| `journalPrompts` | string[3] | Three reflective questions (2nd person) |
| `famousPeople` | object[6] | Famous people with `.name` and `.desc` |
| `relationshipMatrix` | object[9] | Compatibility with LP 1-9, each with `.lp`, `.love`, `.friendship`, `.family` (rating), `.dynamic` |
| `relationshipPattern` | string (~60 words) | Recurring relationship pattern |
| `idealPartner` | string (~60 words) | Ideal partner profile |
| `careerIntro` | string | Career section intro paragraph |
| `careers` | object[4] | Career paths with `.iconKey`, `.title`, `.desc` |
| `pathsToAvoid` | string | Careers to avoid |
| `element` | string | Ruling element (Fire, Water, Earth, Air) |
| `elementDescription` | string | Element explanation |
| `powerColors` | object[3] | Colors with `.name`, `.desc`, `.hex` |
| `powerNumbers` | number[5] | Five power numbers |
| `bestCompatibility` | string | Best compatible Life Paths |

**Career `iconKey` values:** `search`, `cpu`, `penLine`, `heart` (mapped to SVG icons in the PDF generator)

**Compatibility ratings:** `Very High`, `High`, `Medium`, `Low`

---

### expression.json

**Keys:** `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `11`, `22`, `33`

```json
{
  "3": {
    "name": "The Communicator",
    "traits": ["Creative", "Expressive", "Magnetic"],
    "description": "Expression Number 3 reveals a natural gift for communication. {firstName} makes complex ideas feel simple...",
    "journalPrompts": [
      "What creative project have you abandoned that still calls to you?",
      "How do you express yourself most authentically?",
      "When was the last time your words genuinely changed someone's perspective?"
    ]
  }
}
```

---

### soul-urge.json

**Keys:** `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `11`, `22`, `33`

```json
{
  "9": {
    "name": "The Humanitarian",
    "traits": ["Compassionate", "Idealistic", "Generous"],
    "description": "Soul Urge 9 means {firstName}'s deepest motivation is impact...",
    "hiddenTalent": "{firstName}'s mere presence shifts the energy in a room...",
    "journalPrompts": [
      "What cause or mission makes you forget about your own needs entirely?",
      "Where in your life are you giving too much and receiving too little?",
      "If you could heal one thing in the world, what would it be?"
    ]
  }
}
```

---

### birthday.json

**Keys:** `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `11`, `22`, `33`

```json
{
  "22": {
    "name": "The Master Builder",
    "traits": ["Master Number", "Visionary", "Architect of Reality"],
    "description": "Birthday 22 is a Master Number... {firstName} doesn't just dream; {firstName} architects...",
    "journalPrompts": [
      "What grand vision do you hold that others say is too ambitious?",
      "How do you balance visionary thinking with patience to build?",
      "What legacy do you want to leave?"
    ]
  }
}
```

---

### personality.json

**Keys:** `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `11`, `22`, `33`

```json
{
  "5": {
    "name": "The Free Spirit",
    "traits": ["Adventurous", "Magnetic", "Unpredictable"],
    "description": "People perceive {firstName} as dynamic and restless...",
    "journalPrompts": [
      "Do people see the real you, or a version you perform?",
      "When has your restless energy led to a breakthrough?",
      "What would true freedom look like in your daily life?"
    ]
  }
}
```

---

### maturity.json

**Keys:** `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `11`, `22`, `33`

```json
{
  "1": {
    "name": "The Pioneer",
    "traits": ["Independent", "Original", "Self-Directed"],
    "description": "{firstName}'s Maturity Number reveals that as {firstName} ages, {firstName} will step more fully into leadership... The introspective nature of {firstName}'s Life Path {lpValue} will merge with a bold, pioneering energy...",
    "journalPrompts": [
      "What version of yourself are you growing into that excites you most?",
      "Where do you already see signs of the leader you're becoming?",
      "What would you do differently if you fully trusted your own path?"
    ]
  }
}
```

Note: Maturity descriptions reference `{lpValue}` since the maturity number represents the convergence of Life Path and Expression.

---

### personal-year.json

**Keys:** `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9` (no master numbers)

```json
{
  "4": {
    "name": "The Year of Foundation & Structure",
    "description": "This is a year for building, not dreaming. The Universe is asking {firstName} to take the insights...",
    "quarters": [
      { "label": "Q1: Jan - Mar", "theme": "Foundations", "description": "Set up systems, routines, and habits. Clear clutter from {firstName}'s physical and mental space." },
      { "label": "Q2: Apr - Jun", "theme": "Construction", "description": "{firstName}'s most productive quarter..." },
      { "label": "Q3: Jul - Sep", "theme": "Testing", "description": "Obstacles will test {firstName}'s commitment..." },
      { "label": "Q4: Oct - Dec", "theme": "Completion", "description": "Harvest the results of {firstName}'s discipline..." }
    ]
  }
}
```

---

## Combination Content Files

Combination files use keys in `"X-Y"` format where X and Y are valid numerology numbers. Each file has 144 entries (12 x 12 = all possible pairs).

### combos/lp-su.json

Life Path + Soul Urge combinations. This is the primary archetype combo that defines the "Unique Combination" page.

```json
{
  "7-9": {
    "archetype": "The Seeker-Healer",
    "description": "Your {lpValue} Life Path combined with your {suValue} Soul Urge creates one of numerology's rarest archetypes...",
    "rarityPercent": 4,
    "rarityDescription": "Only 4% of people share {firstName}'s exact Life Path {lpValue} + Soul Urge {suValue} combination...",
    "synthesis": "{firstName} is not just a thinker ({lpValue}), a communicator ({exprValue}), or a healer ({suValue})...",
    "purposeStatement": "{firstName} is here to uncover hidden truths and share them in ways that transform how others see themselves..."
  }
}
```

| Field | Type | Description |
|-------|------|-------------|
| `archetype` | string | Combo archetype name |
| `description` | string (~90 words) | How the two numbers interact |
| `rarityPercent` | number (2-8) | Percentage rarity |
| `rarityDescription` | string | Personalized rarity explanation |
| `synthesis` | string (~60 words) | How all core numbers come together |
| `purposeStatement` | string (~40 words) | Life purpose statement |

---

### combos/lp-expr.json

Life Path + Expression combinations. Used on the Maturity and Unique Combination pages.

```json
{
  "7-3": {
    "interaction": "Your deep inner world ({lpValue}) gets expressed through creative communication ({exprValue})...",
    "convergencePoint": "As {firstName}'s Life Path {lpValue} ({lpName}) and Expression {exprValue} ({exprName}) merge into Maturity {matValue} ({matName}), a clear trajectory emerges...",
    "practicalMeaning": "By {firstName}'s late 30s and into {firstName}'s 40s, {firstName} will feel increasing frustration working within other people's systems..."
  }
}
```

---

### combos/birthday-maturity.json

Birthday + Maturity combinations. Used on the Unique Combination page.

```json
{
  "22-1": {
    "interaction": "Your Master Builder birthday ({bdayValue}) combined with a Pioneer maturity ({matValue}) means you're destined to create something entirely original..."
  }
}
```

---

### combos/su-personality.json

Soul Urge + Personality combinations. Used on the Unique Combination page.

```json
{
  "9-5": {
    "interaction": "Internally you crave meaningful impact ({suValue}), but externally you project freedom and adventure ({persValue})..."
  }
}
```

---

## Valid Number Keys

| File Type | Valid Keys |
|-----------|-----------|
| Single-number files (life-path, expression, soul-urge, birthday, personality, maturity) | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `11`, `22`, `33` |
| personal-year.json | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| Combo files | All `"X-Y"` pairs where X and Y are valid keys for their respective number types |

---

## Editing Content

To edit existing content:

1. Open the relevant JSON file
2. Find the entry by its key (e.g., `"7"` for Life Path 7)
3. Edit the field(s)
4. Ensure all `{placeholder}` tokens are spelled correctly (see [Available Placeholders](#available-placeholders))
5. Run `npm run generate` to test

**Important:** Do not change the key structure or remove required fields. The PDF generator expects every field to be present.

---

## Adding a New Number Type

If you need to add a new numerology number type:

1. Create a new JSON file in `content/` with entries keyed by valid number values
2. In `load-content.js`:
   - Add a `readJSON()` call for the new file
   - Add a `lookup()` call
   - Add any new placeholder variables to the `vars` object
   - Add the resolved content to the `D` object
3. In `generate-enhanced-pdf.js`:
   - Add a new section color to `SC`
   - Add the HTML template section referencing `D.newType.*`
   - Update the TOC items array
4. If the new type interacts with existing types, create a combo file in `content/combos/` with 144 entries
