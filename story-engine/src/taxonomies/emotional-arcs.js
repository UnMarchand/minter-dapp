/**
 * DELIVERABLE 1: Taxonomy of 8 Macro Emotional Arcs
 *
 * Each arc defines a story shape curve with:
 * - Numeric values sampled at 9 points (t=0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1.0)
 * - Valence values in range [-1, 1] where:
 *   -1 = maximum despair/darkness
 *    0 = neutral/equilibrium
 *   +1 = maximum joy/triumph
 */

export const EMOTIONAL_ARCS = {
  "man-in-hole": {
    name: "Man in a Hole",
    definition: "Protagonist falls into trouble, struggles at the bottom, then climbs out to restoration or triumph. Classic three-act structure with clear descent and ascent.",
    recommendedGenres: ["drama", "adventure", "thriller", "survival"],
    typicalFailureModes: [
      "Descent feels unmotivated or too sudden",
      "Bottom portion drags without meaningful struggle",
      "Climb out feels unearned or too easy",
      "Lacks specific obstacles during recovery"
    ],
    curve: [0.5, 0.3, 0.0, -0.3, -0.5, -0.3, 0.2, 0.6, 0.8],
    // t=   0    0.125 0.25 0.375 0.5  0.625 0.75 0.875 1.0
    recommendedModifiers: ["false-peak", "double-dip", "late-reframe"],
    description: "Start normal → fall into crisis → struggle at bottom → gradual recovery → triumph"
  },

  "icarus": {
    name: "Icarus (Rise and Fall)",
    definition: "Protagonist ascends to great heights through ambition or hubris, then crashes due to fatal flaw or overreach. Ends in tragedy or pyrrhic victory.",
    recommendedGenres: ["tragedy", "crime", "biographical", "thriller"],
    typicalFailureModes: [
      "Rise feels too fast without showing effort",
      "Fall lacks inevitability or proper foreshadowing",
      "Hubris not clearly established as character flaw",
      "Ending feels punishing rather than tragic"
    ],
    curve: [0.0, 0.3, 0.6, 0.8, 0.9, 0.7, 0.3, -0.2, -0.6],
    recommendedModifiers: ["false-peak", "abrupt-end", "mirage-solution"],
    description: "Start low → rapid rise → peak at midpoint → gradual decline → catastrophic fall"
  },

  "cinderella": {
    name: "Cinderella (Rags to Riches)",
    definition: "Protagonist starts in misery, gets opportunities with setbacks, then achieves lasting transformation and happiness. Optimistic journey of self-worth.",
    recommendedGenres: ["romance", "comedy", "family", "fantasy"],
    typicalFailureModes: [
      "Transformation feels unearned or magical",
      "Stakes too low (just wants nice things)",
      "Lacks meaningful internal change",
      "False victories not followed by real consequences"
    ],
    curve: [-0.6, -0.4, 0.0, 0.4, 0.2, 0.0, 0.3, 0.7, 1.0],
    recommendedModifiers: ["false-peak", "double-dip", "late-reframe"],
    description: "Start in misery → small wins → setback → true growth → lasting triumph"
  },

  "oedipus": {
    name: "Oedipus (Fall from Grace)",
    definition: "Protagonist begins in prosperity but harbors a hidden truth or flaw that, once revealed, destroys everything. Inexorable tragic descent.",
    recommendedGenres: ["tragedy", "psychological-thriller", "noir", "drama"],
    typicalFailureModes: [
      "Hidden truth feels contrived or melodramatic",
      "Protagonist lacks agency in their own downfall",
      "Revelation comes too late with no build-up",
      "Ending nihilistic without thematic resonance"
    ],
    curve: [0.8, 0.7, 0.6, 0.4, 0.1, -0.2, -0.5, -0.7, -0.9],
    recommendedModifiers: ["mirage-solution", "late-reframe", "abrupt-end"],
    description: "Start at top → slow erosion → truth emerges → accelerating collapse → ruin"
  },

  "kafkaesque": {
    name: "Kafkaesque Spiral",
    definition: "Protagonist trapped in absurd, bureaucratic, or inexplicable nightmare that intensifies despite efforts to escape. Existential dread dominates.",
    recommendedGenres: ["psychological-horror", "surreal-drama", "dystopian", "art-house"],
    typicalFailureModes: [
      "Becomes merely frustrating rather than meaningful",
      "Lacks thematic coherence beneath absurdity",
      "No character arc or transformation",
      "Absurdity without stakes feels empty"
    ],
    curve: [0.2, 0.0, -0.1, -0.3, -0.5, -0.6, -0.7, -0.8, -0.9],
    recommendedModifiers: ["abrupt-end", "mirage-solution", "double-dip"],
    description: "Start uneasy → growing confusion → trapped in system → desperation → bleak end"
  },

  "heroes-journey": {
    name: "Hero's Journey (Monomyth)",
    definition: "Protagonist crosses threshold into special world, faces trials and death/rebirth, then returns transformed with a boon. Epic transformation arc.",
    recommendedGenres: ["fantasy", "sci-fi", "adventure", "epic"],
    typicalFailureModes: [
      "Hits beats mechanically without emotional truth",
      "Special world lacks distinct rules or wonder",
      "Transformation feels cosmetic not earned",
      "Return doesn't show how hero has changed"
    ],
    curve: [0.3, 0.1, -0.2, 0.2, -0.5, 0.0, 0.4, 0.8, 0.9],
    recommendedModifiers: ["false-peak", "double-dip", "late-reframe"],
    description: "Ordinary world → call refused → trials begin → death/rebirth → mastery → return"
  },

  "riches-to-rags-to-riches": {
    name: "Double Arc (Rise-Fall-Rise)",
    definition: "Protagonist has early success, loses everything due to mistake or betrayal, then rebuilds with wisdom to achieve deeper victory. Redemption through failure.",
    recommendedGenres: ["sports", "biographical", "comedy-drama", "crime"],
    typicalFailureModes: [
      "First rise makes second rise redundant",
      "Middle descent lacks causal connection to opening",
      "Final rise repeats first without showing growth",
      "Lacks thematic unity across three phases"
    ],
    curve: [0.0, 0.5, 0.7, 0.3, -0.3, -0.1, 0.3, 0.7, 0.9],
    recommendedModifiers: ["false-peak", "double-dip", "late-reframe"],
    description: "Start naive → early win → hubris → crash → humility → earned triumph"
  },

  "circular-irony": {
    name: "Circular Irony",
    definition: "Protagonist fights to change circumstances but ends where they began, having learned the problem was internal or that change was impossible. Bittersweet irony.",
    recommendedGenres: ["dark-comedy", "satire", "character-study", "indie-drama"],
    typicalFailureModes: [
      "Circularity feels like a cheap twist",
      "No internal change makes it feel pointless",
      "Lacks dramatic irony throughout",
      "Resolution too bleak without insight"
    ],
    curve: [0.2, 0.4, 0.6, 0.5, 0.3, 0.1, -0.1, 0.0, 0.2],
    recommendedModifiers: ["late-reframe", "mirage-solution", "abrupt-end"],
    description: "Start with problem → pursue solution → false progress → ironic return → acceptance"
  }
};

/**
 * Curve Modifiers - Applied to base emotional arcs
 */
export const CURVE_MODIFIERS = {
  "false-peak": {
    name: "False Peak",
    description: "Insert a temporary high point before midpoint that collapses, teaching protagonist the wrong lesson",
    effect: "Adds +0.3 to curve at 30-40% mark, then subtracts -0.4 at 45-50%",
    setupRequired: ["Show protagonist misunderstanding the nature of victory", "Establish fragile foundation"],
    genresGoodFor: ["thriller", "drama", "heist", "romance"]
  },

  "double-dip": {
    name: "Double Dip",
    description: "Two distinct low points - an early failure and a deeper crisis later, testing different aspects",
    effect: "Ensures valleys at both 30-35% and 70-75% marks",
    setupRequired: ["First dip wounds pride/status", "Second dip threatens core identity/relationships"],
    genresGoodFor: ["drama", "redemption", "sports", "addiction"]
  },

  "late-reframe": {
    name: "Late Reframe",
    description: "Revelation in final act recontextualizes entire story, shifting emotional meaning retroactively",
    effect: "Major perspective shift at 85-90%, may invert final emotional value",
    setupRequired: ["Plant ambiguous clues throughout", "Dual-interpretation setup", "Reliable narrator breaks"],
    genresGoodFor: ["thriller", "mystery", "psychological", "twist-ending"]
  },

  "abrupt-end": {
    name: "Abrupt End",
    description: "Story cuts off before emotional resolution, leaving protagonist mid-crisis or mid-transformation",
    effect: "Final value doesn't reach expected resolution point (±0.8), stays at ±0.3-0.5",
    setupRequired: ["Establish pattern that won't complete", "Suggest ongoing struggle beyond frame"],
    genresGoodFor: ["art-house", "realistic-drama", "war", "existential"]
  },

  "mirage-solution": {
    name: "Mirage Solution",
    description: "Apparent answer to protagonist's problem turns out to be illusion or makes things worse",
    effect: "Brief spike (+0.4) at 60-70% that collapses to below starting point",
    setupRequired: ["Show appeal of false solution", "Hide true cost", "Setup ironic reversal"],
    genresGoodFor: ["noir", "tragedy", "satire", "dark-comedy"]
  }
};

/**
 * Utility: Apply curve modifiers to base emotional arc
 */
export function applyCurveModifiers(baseCurve, modifiers, seed = 0) {
  let curve = [...baseCurve];
  const random = seededRandom(seed);

  for (const modifier of modifiers) {
    switch (modifier) {
      case "false-peak":
        curve[2] = Math.min(curve[2] + 0.3, 1.0);  // t=0.25
        curve[3] = Math.min(curve[3] + 0.2, 1.0);  // t=0.375
        curve[4] = curve[4] - 0.4;                  // t=0.5
        break;

      case "double-dip":
        curve[2] = Math.max(curve[2] - 0.3, -1.0); // t=0.25
        curve[6] = Math.max(curve[6] - 0.3, -1.0); // t=0.75
        break;

      case "late-reframe":
        // Shift final 2 points based on reframe direction
        const reframeDirection = random() > 0.5 ? 1 : -1;
        curve[7] = curve[7] + (reframeDirection * 0.3);
        curve[8] = curve[8] + (reframeDirection * 0.4);
        break;

      case "abrupt-end":
        // Pull final point toward neutral
        curve[8] = curve[8] * 0.6;
        break;

      case "mirage-solution":
        curve[5] = Math.min(curve[5] + 0.4, 1.0);  // t=0.625
        curve[6] = curve[6] - 0.5;                  // t=0.75
        break;
    }
  }

  // Clamp all values to [-1, 1]
  return curve.map(v => Math.max(-1, Math.min(1, v)));
}

/**
 * Simple seeded random number generator
 */
function seededRandom(seed) {
  let state = seed;
  return function() {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

/**
 * Get emotional value at specific story percentage
 */
export function getEmotionalValueAt(curve, percentage) {
  const points = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1.0];

  // Find bracketing points
  for (let i = 0; i < points.length - 1; i++) {
    if (percentage >= points[i] && percentage <= points[i + 1]) {
      // Linear interpolation
      const t = (percentage - points[i]) / (points[i + 1] - points[i]);
      return curve[i] + t * (curve[i + 1] - curve[i]);
    }
  }

  return curve[curve.length - 1];
}
