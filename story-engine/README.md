# 🎬 AI Story Engine

A **Narrative Systems Engine** for generating cinematic story outlines that combine emotional arcs, beat-sheets, studio flavor, and twist mechanics.

## Overview

This engine produces production-ready film story outlines by systematically combining:

1. **Macro Emotional Arcs** - 8 story shape curves (Man in a Hole, Icarus, Cinderella, etc.)
2. **Micro Beat-Sheets** - Save the Cat / Pixar-style story beats with configurable percentages
3. **Studio Flavor Constraints** - Pixar, DreamWorks, A24, or Universal storytelling styles
4. **Twist Mechanics** - False victory, midpoint reversal, late reframe, dramatic irony, Chekhov's gun

## Features

- **Deterministic Generation** - Seeded random ensures reproducible results
- **Twist Integrity** - Every twist guaranteed 2+ setups before payoff
- **Emotional Curve Alignment** - Scene emotional deltas match intended arc
- **Safety Rails** - Built-in checks for clichés, motivation, cause-effect
- **Production-Friendly Output** - Concise, cinematic, visual, ready for AI expansion

## Installation

```bash
cd story-engine
npm install
```

## Quick Start

Generate a story from a preset:

```bash
node src/index.js presets/pixar-family-scifi.yaml
```

View available options:

```bash
node src/index.js --help
node src/index.js --list-arcs
node src/index.js --list-modifiers
node src/index.js --list-presets
```

## Deliverables

### 1. Emotional Arcs Taxonomy

Eight macro emotional arcs with numeric curves (9 points, valence -1 to +1):

| Arc | Description | Curve Pattern |
|-----|-------------|---------------|
| **man-in-hole** | Fall into trouble, struggle, climb out to triumph | 0.5 → -0.5 → 0.8 |
| **icarus** | Ambition drives rise to peak, then catastrophic fall | 0.0 → 0.9 → -0.6 |
| **cinderella** | Rags to riches with setbacks, lasting transformation | -0.6 → 0.2 → 1.0 |
| **oedipus** | Prosperity harbors hidden flaw, inexorable descent | 0.8 → 0.4 → -0.9 |
| **kafkaesque** | Trapped in absurd nightmare that intensifies | 0.2 → -0.5 → -0.9 |
| **heroes-journey** | Cross threshold, trials, death/rebirth, return | 0.3 → -0.5 → 0.9 |
| **riches-to-rags-to-riches** | Early success, loss, rebuild with wisdom | 0.0 → 0.7 → -0.3 → 0.9 |
| **circular-irony** | Fight to change, return to start with insight | 0.2 → 0.6 → 0.2 |

**Curve Modifiers:**
- `false-peak` - Temporary high that collapses
- `double-dip` - Two distinct low points
- `late-reframe` - Final act revelation changes meaning
- `abrupt-end` - Story cuts before resolution
- `mirage-solution` - False answer that makes things worse

### 2. Beat-Sheet Template

Configurable percentages for 14 story beats:

```
0%   - Opening Image
5%   - Setup / Ordinary World
10%  - Catalyst / Inciting Incident
15%  - Debate / Refusal
20%  - Break Into Act 2
22%  - B-Story Begins
30%  - Fun & Games / Promise of Premise
50%  - Midpoint (Major Twist)
60%  - Bad Guys Close In
75%  - All Is Lost
78%  - Dark Night of the Soul
80%  - Break Into Act 3
85%  - Finale (Five-Point Climax)
98%  - Final Image
```

Each beat includes:
- Purpose, conflict type, emotional value
- "Must change" element (status quo, relationship, knowledge, etc.)
- Clichés to avoid
- Questions to answer

### 3. Generator Spec

**Input (YAML):**
```yaml
emotional_curve: man-in-hole
curve_modifiers: [false-peak, late-reframe]
studio_flavor: pixar
genre_mask: scifi
theme: "fear of being forgotten vs. courage to let go"
protagonist_flaw: "inability to let go of the past"
antagonist_force: "entropy itself"
runtime_minutes: 95
seed: 1138
```

**Output (JSON):**
```json
{
  "metadata": {...},
  "logline": "...",
  "themeStatement": "...",
  "characterBible": {
    "protagonist": {...},
    "antagonist": {...},
    "mentor": {...},
    "ally": {...}
  },
  "threeActOutline": {...},
  "beatByBeat": [...],
  "twistMap": [...],
  "sceneList": [20-40 scenes with location, time, purpose, conflict, emotional delta],
  "visualMotifs": {...},
  "safetyRails": {...}
}
```

### 4. Ready-to-Use Presets

Six production-ready story configurations:

1. **pixar-family-scifi.yaml** - Man in a Hole + false peak + late reframe
   - Memory architect unable to let go vs. entropy
   - Family-friendly sci-fi, bittersweet triumph

2. **dreamworks-comedy-adventure.yaml** - Icarus + redemption hack
   - Arrogant sky-pirate learns genuine heroism
   - Comedy-adventure, redemption through humility

3. **a24-psychological-drama.yaml** - Kafkaesque + abrupt end
   - Estate liquidator trapped by ancestral guilt
   - Psychological horror, ambiguous ending

4. **heist-unreliable-ally.yaml** - Double arc + double-dip
   - Safe-cracker who can't trust learns to partner
   - Heist thriller, earned triumph with loss

5. **war-tech-ethics.yaml** - Oedipus + moral injury
   - AI researcher's good intentions enable atrocity
   - War drama, tragic recognition

6. **mythic-romance.yaml** - Cinderella + bittersweet twist
   - Folklorist romanticizes myths vs. real intimacy
   - Romance, love as sacrifice not possession

## Configuration Reference

### Required Fields
- `emotional_curve` - One of 8 arcs
- `genre_mask` - Primary genre
- `theme` - Thematic exploration
- `protagonist_flaw` - Core character flaw

### Optional Fields
- `curve_modifiers` - Array of modifiers
- `studio_flavor` - pixar | dreamworks | a24 | universal
- `protagonist_name`, `antagonist_name`, etc.
- `twist_mechanics` - Array of twist types
- `runtime_minutes` - Default 110
- `seed` - For deterministic generation

See `schemas/input-schema.json` for complete specification.

## Studio Flavors

### Pixar
- **Aesthetic:** Bright saturated colors, expressive animation, magical realism
- **Themes:** Family, identity, emotional honesty
- **Avoid:** Overtly sentimental cues, toy-selling sidekicks

### DreamWorks
- **Aesthetic:** Dynamic camera, pop culture gags, exaggerated expressions
- **Themes:** Underdog stories, irreverent humor, redemption
- **Avoid:** Outdated references, dance party endings

### A24
- **Aesthetic:** Naturalistic lighting, lingering takes, muted palette
- **Themes:** Existential dread, trauma, ambiguity with meaning
- **Avoid:** Pretentious ambiguity, trauma tourism, sad for sad's sake

### Universal
- **Aesthetic:** Balanced mainstream appeal, clear visual storytelling
- **Themes:** Genre-appropriate
- **Avoid:** Generic chosen one, romance with no chemistry

## Twist Mechanics

All twists require minimum 2 setups before payoff:

- **false-victory** - Apparent success collapses (2 setups)
- **midpoint-reversal** - Power shift inverts dynamics (2 setups)
- **late-reframe** - Final revelation recontextualizes story (3 setups)
- **dramatic-irony** - Audience knows what protagonist doesn't (2 setups)
- **chekhov-gun** - Early element pays off crucially (2 setups)

Setup types include:
- Fragile foundation, hidden cost
- False assumption, hidden information
- Ambiguous detail, dual interpretation
- Unreliable narrator, audience-only reveal
- Object introduction, skill demonstration

## Safety Rails

Every generated story includes checks for:

1. **Character Motivation** - Actions driven by want/need/fear
2. **Cause-Effect Links** - No deus ex machina, protagonist drives climax
3. **Thematic Coherence** - Every scene relates to theme
4. **Twist Integrity** - All setups visible on rewatch
5. **Emotional Curve Alignment** - Scene deltas match intended arc
6. **Cliché Avoidance** - Studio-specific and beat-specific warnings

## Output Structure

### Character Bible
Each character includes:
- Name, age, role, visual signature
- Want (external) vs. Need (internal)
- Flaw, fear, strength
- Character arc type
- Connection to other characters

### Scene List (20-40 scenes)
Each scene includes:
- Scene number, percentage, runtime
- Location, time of day
- Associated beat
- Purpose, conflict type
- Emotional value and delta
- Characters present
- Visual notes

### Twist Map
Each twist includes:
- Type and name
- 2-3 setups with beat placement and descriptions
- Payoff beat and description
- Ensures no information withheld unfairly

### Visual Motifs
- Primary motif (mirrors, cages, time, etc.)
- Secondary motif
- Color palette (studio-appropriate)
- Recurring symbols (3 types)
- Cinematic style notes
- Opening/closing mirror

## Examples

Generate all presets:

```bash
for preset in presets/*.yaml; do
  node src/index.js "$preset"
done
```

View emotional arcs:

```bash
node src/index.js --list-arcs
```

Create custom config:

```yaml
# my-story.yaml
emotional_curve: heroes-journey
curve_modifiers: [false-peak, double-dip]
studio_flavor: universal
genre_mask: fantasy
theme: "chosen responsibility vs. personal freedom"
protagonist_flaw: "fear of inadequacy"
protagonist_name: "Kira Vance"
antagonist_force: "ancient darkness awakening"
runtime_minutes: 120
seed: 777
```

```bash
node src/index.js my-story.yaml
```

## API Usage

```javascript
import { StoryGenerator } from './src/index.js';

const config = {
  emotional_curve: 'man-in-hole',
  genre_mask: 'thriller',
  theme: 'truth vs. comfortable lies',
  protagonist_flaw: 'denial',
  seed: 42
};

const generator = new StoryGenerator(config);
const story = generator.generate();

console.log(story.logline);
console.log(story.sceneList);
```

## Architecture

```
story-engine/
├── src/
│   ├── taxonomies/
│   │   └── emotional-arcs.js      # 8 arcs + curve modifiers
│   ├── templates/
│   │   └── beat-sheet.js          # 14-beat template + example
│   ├── generators/
│   │   └── story-generator.js     # Main generator class
│   ├── utils/
│   │   └── twist-mechanics.js     # Twist setup/payoff system
│   └── index.js                   # CLI entry point
├── presets/                       # 6 ready-to-use YAML configs
├── schemas/                       # JSON schemas for I/O
└── examples/
    └── generated-stories/         # Output directory
```

## Extensibility

### Add New Emotional Arc

Edit `src/taxonomies/emotional-arcs.js`:

```javascript
export const EMOTIONAL_ARCS = {
  // ... existing arcs
  "my-custom-arc": {
    name: "My Custom Arc",
    definition: "Description here",
    recommendedGenres: ["genre1", "genre2"],
    typicalFailureModes: ["failure1", "failure2"],
    curve: [0.0, 0.2, 0.4, 0.5, 0.3, 0.1, -0.2, 0.0, 0.3],
    recommendedModifiers: ["false-peak", "late-reframe"]
  }
};
```

### Add New Twist Type

Edit `src/utils/twist-mechanics.js`:

```javascript
export const TWIST_TYPES = {
  // ... existing twists
  "my-twist": {
    name: "My Twist",
    description: "What it does",
    setupsRequired: 2,
    setupTypes: ["type1", "type2"],
    payoffLocation: "midpoint",
    example: "Example scenario"
  }
};
```

## License

MIT

## Credits

Based on narrative theory from:
- Save the Cat (Blake Snyder)
- Story (Robert McKee)
- The Hero's Journey (Joseph Campbell)
- Kurt Vonnegut's story shapes
- Pixar's story spine

---

**Built for downstream AI expansion** - All outputs designed to be easily converted to scenes, dialogue, and full screenplays by LLMs or human writers.
