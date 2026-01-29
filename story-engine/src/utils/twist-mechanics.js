/**
 * Twist Mechanics System
 *
 * Ensures every twist has at least 2 setups before payoff.
 * Tracks Chekhov's gun, dramatic irony, misdirection, and reframes.
 */

export const TWIST_TYPES = {
  "false-victory": {
    name: "False Victory",
    description: "Apparent success that quickly unravels or was illusory",
    setupsRequired: 2,
    setupTypes: ["fragile-foundation", "hidden-cost"],
    payoffLocation: "midpoint or all-is-lost",
    example: "Hero gets the MacGuffin but it's fake; infiltrates enemy base but it was a trap"
  },
  "midpoint-reversal": {
    name: "Midpoint Reversal",
    description: "Major power shift or revelation at story's center that inverts dynamics",
    setupsRequired: 2,
    setupTypes: ["false-assumption", "hidden-information"],
    payoffLocation: "midpoint",
    example: "Hunter becomes hunted; ally reveals true allegiance; victim is mastermind"
  },
  "late-reframe": {
    name: "Late Reframe",
    description: "Final act revelation that recontextualizes entire story",
    setupsRequired: 3,
    setupTypes: ["ambiguous-detail", "dual-interpretation", "unreliable-narrator"],
    payoffLocation: "finale or final-image",
    example: "Hero was villain all along; story was dream/simulation; narrator is dead"
  },
  "dramatic-irony": {
    name: "Dramatic Irony",
    description: "Audience knows crucial information that protagonist doesn't",
    setupsRequired: 2,
    setupTypes: ["audience-only-reveal", "parallel-discovery"],
    payoffLocation: "distributed",
    example: "Bomb under table; audience knows ally is traitor; ticking clock protagonist ignores"
  },
  "chekhov-gun": {
    name: "Chekhov's Gun",
    description: "Early setup element that pays off at crucial moment",
    setupsRequired: 2,
    setupTypes: ["object-introduction", "skill-demonstration", "relationship-establishment"],
    payoffLocation: "finale",
    example: "Protagonist's allergy saves them; locked door from Act 1 is exit; lesson learned early applies late"
  }
};

/**
 * Generate twist map with setups and payoffs
 */
export function generateTwistMap(config, seed = 0) {
  const random = seededRandom(seed);
  const twists = [];

  // Parse requested twists from curve modifiers and explicit twist mechanics
  const twistTypes = new Set();

  if (config.curve_modifiers?.includes("false-peak")) {
    twistTypes.add("false-victory");
  }
  if (config.curve_modifiers?.includes("late-reframe")) {
    twistTypes.add("late-reframe");
  }
  if (config.curve_modifiers?.includes("mirage-solution")) {
    twistTypes.add("false-victory");
  }

  // Add explicit twist mechanics
  if (config.twist_mechanics) {
    config.twist_mechanics.forEach(t => twistTypes.add(t));
  }

  // Generate each twist with required setups
  twistTypes.forEach(twistType => {
    const twistDef = TWIST_TYPES[twistType];
    if (!twistDef) return;

    const twist = {
      type: twistType,
      name: twistDef.name,
      payoffBeat: twistDef.payoffLocation,
      setups: []
    };

    // Generate required number of setups
    for (let i = 0; i < twistDef.setupsRequired; i++) {
      const setupType = twistDef.setupTypes[i % twistDef.setupTypes.length];
      twist.setups.push({
        type: setupType,
        beat: selectSetupBeat(twistDef.payoffLocation, i, random),
        description: generateSetupDescription(setupType, config, random)
      });
    }

    twist.payoffDescription = generatePayoffDescription(twistType, config, random);
    twists.push(twist);
  });

  // Always add at least one Chekhov's gun
  if (!twistTypes.has("chekhov-gun")) {
    const chekhov = {
      type: "chekhov-gun",
      name: "Chekhov's Gun",
      payoffBeat: "finale",
      setups: [
        {
          type: "skill-demonstration",
          beat: "setup",
          description: `Protagonist demonstrates unusual skill: ${selectFromList(config.protagonist_skills || ["problem-solving", "technical expertise", "emotional intelligence"], random)}`
        },
        {
          type: "object-introduction",
          beat: "fun-and-games",
          description: `Key object introduced casually: ${selectFromList(["tool from protagonist's past", "memento with hidden property", "seemingly broken device"], random)}`
        }
      ],
      payoffDescription: "Early skill/object becomes solution to final obstacle"
    };
    twists.push(chekhov);
  }

  return twists;
}

/**
 * Select appropriate beat for twist setup based on payoff location
 */
function selectSetupBeat(payoffLocation, setupIndex, random) {
  const setupBeats = {
    "midpoint": ["opening_image", "setup", "inciting_incident", "debate", "fun_and_games"],
    "all-is-lost": ["setup", "inciting_incident", "fun_and_games", "midpoint", "bad_guys_close_in"],
    "finale": ["setup", "debate", "fun_and_games", "midpoint", "bad_guys_close_in", "dark_night"],
    "final-image": ["inciting_incident", "fun_and_games", "midpoint", "all_is_lost", "finale"],
    "distributed": ["setup", "fun_and_games", "midpoint", "bad_guys_close_in"]
  };

  const beats = setupBeats[payoffLocation] || setupBeats.finale;
  return beats[setupIndex % beats.length];
}

/**
 * Generate description for a twist setup
 */
function generateSetupDescription(setupType, config, random) {
  const templates = {
    "fragile-foundation": [
      `${config.protagonist_name || "Protagonist"}'s victory depends on ${selectFromList(["unverified information", "unstable alliance", "temporary advantage"], random)}`,
      `Success requires ${selectFromList(["trusting unreliable ally", "ignoring warning signs", "overlooking critical detail"], random)}`
    ],
    "hidden-cost": [
      `Achieving goal requires ${selectFromList(["betraying ally", "compromising values", "sacrificing relationship"], random)}`,
      `Solution has hidden price: ${selectFromList(["time limit", "unintended victims", "irreversible change"], random)}`
    ],
    "false-assumption": [
      `${config.protagonist_name || "Protagonist"} assumes ${selectFromList(["antagonist's motive", "ally's loyalty", "nature of threat"], random)} based on ${selectFromList(["first impression", "incomplete data", "biased source"], random)}`,
      `World-building detail suggests ${selectFromList(["rule that doesn't apply", "history that's distorted", "relationship that's misunderstood"], random)}`
    ],
    "hidden-information": [
      `${selectFromList(["Antagonist", "Mentor", "Ally"], random)} knows ${selectFromList(["protagonist's past", "true stakes", "secret connection"], random)} but conceals it`,
      `Document/recording shown partially, full version reveals ${selectFromList(["context changes meaning", "speaker's true intent", "hidden participant"], random)}`
    ],
    "ambiguous-detail": [
      `Visual/dialogue detail that could mean "${selectFromList(["literal", "metaphorical", "opposite"], random)}"`,
      `Character action interpretable as either ${selectFromList(["fear or guilt", "love or manipulation", "strength or desperation"], random)}`
    ],
    "dual-interpretation": [
      `Scene plays differently if ${selectFromList(["protagonist is unreliable", "timeline is non-linear", "world is simulation"], random)}`,
      `Relationship has two possible readings: ${selectFromList(["protective or controlling", "mentorship or grooming", "alliance or surveillance"], random)}`
    ],
    "unreliable-narrator": [
      `${config.protagonist_name || "Protagonist"}'s ${selectFromList(["memory", "perception", "account"], random)} contradicts ${selectFromList(["visual evidence", "other testimony", "established facts"], random)}`,
      `Narrator describes event but ${selectFromList(["camera shows different", "other character reacts wrong", "consequence doesn't match"], random)}`
    ],
    "audience-only-reveal": [
      `Audience sees ${selectFromList(["antagonist's plan", "ally's betrayal", "hidden danger"], random)} in parallel scene`,
      `Visual reveal (${selectFromList(["weapon planted", "tracker attached", "evidence planted"], random)}) protagonist doesn't notice`
    ],
    "parallel-discovery": [
      `Antagonist and protagonist discover same ${selectFromList(["truth", "location", "weakness"], random)} simultaneously, race begins`,
      `Cross-cutting shows ${selectFromList(["trap closing", "ally in danger", "time running out"], random)} while protagonist unaware`
    ],
    "object-introduction": [
      `Casual introduction of ${selectFromList(["tool", "weapon", "heirloom", "document"], random)} with ${selectFromList(["unusual property", "hidden function", "symbolic significance"], random)}`,
      `Background detail: ${selectFromList(["locked door", "broken device", "forgotten route", "old contact"], random)} mentioned offhand`
    ],
    "skill-demonstration": [
      `${config.protagonist_name || "Protagonist"} demonstrates ${selectFromList(["unlikely skill", "specific knowledge", "unique perspective"], random)} from ${selectFromList(["past career", "childhood", "trauma"], random)}`,
      `Side character teaches ${config.protagonist_name || "Protagonist"} ${selectFromList(["technique", "philosophy", "trick"], random)} that seems irrelevant`
    ],
    "relationship-establishment": [
      `Early scene establishes ${selectFromList(["trust", "debt", "secret", "promise"], random)} between ${config.protagonist_name || "Protagonist"} and ${selectFromList(["ally", "mentor", "antagonist"], random)}`,
      `Relationship dynamic (${selectFromList(["power imbalance", "mutual need", "shared history"], random)}) set up for later reversal`
    ]
  };

  const options = templates[setupType] || [`Setup: ${setupType}`];
  return selectFromList(options, random);
}

/**
 * Generate payoff description
 */
function generatePayoffDescription(twistType, config, random) {
  const templates = {
    "false-victory": [
      `Apparent success (${selectFromList(["acquiring MacGuffin", "defeating antagonist", "achieving goal"], random)}) immediately collapses when ${selectFromList(["ally betrays", "object is fake", "victory triggers worse threat"], random)}`,
      `${config.protagonist_name || "Protagonist"} achieves surface goal but realizes it ${selectFromList(["made problem worse", "was wrong goal", "came at unacceptable cost"], random)}`
    ],
    "midpoint-reversal": [
      `Power dynamic inverts: ${selectFromList(["hunter becomes hunted", "victim reveals as mastermind", "weak becomes strong"], random)}`,
      `Major assumption shattered: ${selectFromList(["ally is antagonist", "antagonist is victim", "conflict is manufactured"], random)}`
    ],
    "late-reframe": [
      `Final revelation: ${selectFromList(["protagonist unreliable all along", "story was framed narrative", "entire world not what it seemed"], random)}`,
      `Context shift: ${selectFromList(["scenes replay with new meaning", "protagonist's flaw was actually strength", "antagonist was helping"], random)}`
    ],
    "dramatic-irony": [
      `Tension as audience watches ${config.protagonist_name || "Protagonist"} ${selectFromList(["trust traitor", "walk into trap", "ignore danger"], random)}`,
      `Protagonist finally discovers what audience knew: ${selectFromList(["betrayal", "threat", "truth"], random)} with devastating timing`
    ],
    "chekhov-gun": [
      `Early ${selectFromList(["skill", "object", "relationship"], random)} becomes solution when ${selectFromList(["all else fails", "only option left", "ironic callback"], random)}`,
      `Protagonist applies ${selectFromList(["lesson learned earlier", "tool acquired in setup", "alliance formed casually"], random)} to overcome final obstacle`
    ]
  };

  const options = templates[twistType] || [`Payoff: ${twistType}`];
  return selectFromList(options, random);
}

/**
 * Utility: Seeded random
 */
function seededRandom(seed) {
  let state = seed;
  return function() {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

/**
 * Utility: Select from list with seeded random
 */
function selectFromList(list, random) {
  return list[Math.floor(random() * list.length)];
}
