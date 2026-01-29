# 🚀 Quick Start Guide

## Installation

```bash
cd story-engine
npm install
```

## Generate Your First Story

```bash
node src/index.js presets/pixar-family-scifi.yaml
```

## Available Commands

```bash
# Generate from preset
node src/index.js presets/pixar-family-scifi.yaml

# View all emotional arcs
node src/index.js --list-arcs

# View curve modifiers
node src/index.js --list-modifiers

# View twist types
node src/index.js --list-twists

# View all presets
node src/index.js --list-presets

# Run tests
npm test

# Generate from all presets
npm run examples
```

## Emotional Arc Curves (Visualized)

```
man-in-hole: Start OK → Fall → Bottom → Climb → Triumph
  1.0 |                                        ●
  0.5 | ●                              ●
  0.0 |   ●   ●
 -0.5 |       ●   ●
 -1.0 |
      └─────────────────────────────────────────
      0%  12% 25% 38% 50% 62% 75% 88% 100%

icarus: Rise to Peak → Catastrophic Fall
  1.0 |             ●
  0.5 |       ●           ●
  0.0 | ●                       ●
 -0.5 |                             ●
 -1.0 |                               ●
      └─────────────────────────────────────────
      0%  12% 25% 38% 50% 62% 75% 88% 100%

cinderella: Misery → Small Wins → Setback → Triumph
  1.0 |                                        ●
  0.5 |                   ●           ●
  0.0 |     ●                 ●
 -0.5 |   ●
 -1.0 | ●
      └─────────────────────────────────────────
      0%  12% 25% 38% 50% 62% 75% 88% 100%

oedipus: Peak → Slow Erosion → Accelerating Fall → Ruin
  1.0 | ●
  0.5 |   ●
  0.0 |       ●   ●       ●
 -0.5 |                   ●   ●
 -1.0 |                           ●   ●   ●
      └─────────────────────────────────────────
      0%  12% 25% 38% 50% 62% 75% 88% 100%

kafkaesque: Uneasy → Confusion → Trapped → Desperation → Bleak
  1.0 |
  0.5 |
  0.0 | ●   ●
 -0.5 |       ●   ●   ●   ●
 -1.0 |                       ●   ●   ●
      └─────────────────────────────────────────
      0%  12% 25% 38% 50% 62% 75% 88% 100%

heroes-journey: Ordinary → Trials → Death/Rebirth → Mastery → Return
  1.0 |                                    ●   ●
  0.5 |                           ●
  0.0 | ●   ●               ●
 -0.5 |       ●         ●
 -1.0 |
      └─────────────────────────────────────────
      0%  12% 25% 38% 50% 62% 75% 88% 100%

riches-to-rags-to-riches: Naive → Win → Crash → Rebuild → Earned Win
  1.0 |                                        ●
  0.5 |       ●   ●               ●   ●
  0.0 | ●                   ●
 -0.5 |                 ●
 -1.0 |
      └─────────────────────────────────────────
      0%  12% 25% 38% 50% 62% 75% 88% 100%

circular-irony: Problem → False Progress → Ironic Return → Acceptance
  1.0 |
  0.5 |       ●   ●   ●
  0.0 |   ●               ●   ●       ●   ●
 -0.5 |
 -1.0 |
      └─────────────────────────────────────────
      0%  12% 25% 38% 50% 62% 75% 88% 100%
```

## Curve Modifiers

- **false-peak** - Temporary high that collapses (thriller, drama, heist, romance)
- **double-dip** - Two distinct low points (drama, redemption, sports, addiction)
- **late-reframe** - Final revelation changes meaning (thriller, mystery, psychological)
- **abrupt-end** - Cuts before resolution (art-house, war, existential)
- **mirage-solution** - False answer makes things worse (noir, tragedy, satire)

## Studio Flavors

| Studio | Aesthetic | Themes | Avoid |
|--------|-----------|--------|-------|
| **Pixar** | Bright colors, expressive, magical realism | Family, identity, emotional honesty | Sentimental cues, toy-selling sidekicks |
| **DreamWorks** | Dynamic camera, pop gags, exaggerated | Underdog, irreverent humor, redemption | Outdated references, dance party endings |
| **A24** | Naturalistic lighting, muted palette | Existential dread, trauma, meaningful ambiguity | Pretentious ambiguity, trauma tourism |
| **Universal** | Balanced mainstream appeal | Genre-appropriate | Generic chosen one, no-chemistry romance |

## Beat Sheet Percentages

```
ACT 1 (0-25%)
  0%  - Opening Image
  5%  - Setup
 10%  - Inciting Incident
 15%  - Debate
 20%  - Break Into Act 2
 22%  - B-Story

ACT 2A (25-50%)
 30%  - Fun & Games
 50%  - Midpoint (Twist)

ACT 2B (50-75%)
 60%  - Bad Guys Close In
 75%  - All Is Lost
 78%  - Dark Night

ACT 3 (75-100%)
 80%  - Break Into Act 3
 85%  - Finale
 98%  - Final Image
```

## Create Custom Story

Create a YAML file:

```yaml
# my-story.yaml
emotional_curve: man-in-hole
curve_modifiers: [false-peak]
studio_flavor: universal
genre_mask: thriller
theme: "trust vs. paranoia"
protagonist_flaw: "inability to trust"
protagonist_name: "Alex River"
antagonist_force: "corrupt system"
runtime_minutes: 110
seed: 42
```

Generate:

```bash
node src/index.js my-story.yaml
```

## Output Structure

Generated JSON includes:

- **logline** - One-sentence summary
- **themeStatement** - Thematic exploration
- **characterBible** - Protagonist, antagonist, mentor, ally with flaws/wants/needs
- **threeActOutline** - Act 1, 2a, 2b, 3 with purposes and conflicts
- **beatByBeat** - 14 beats with runtime, emotional value, purpose
- **twistMap** - Each twist with 2+ setups and payoff
- **sceneList** - 20-40 scenes with location, time, conflict, emotional delta
- **visualMotifs** - Primary/secondary motifs, color palette, symbols
- **safetyRails** - Cliché warnings, motivation checks, cause-effect links

## Examples

The `examples/generated-stories/` directory contains sample outputs for each preset.

## Need Help?

```bash
node src/index.js --help
```

See `README.md` for full documentation.
