/**
 * DELIVERABLE 3: Story Generator
 *
 * Takes YAML config and generates structured story outline with:
 * - Logline, theme, character bible
 * - 3-act outline, beat-by-beat summary
 * - Twist map, scene list (20-40 scenes)
 * - Visual motifs, safety rails
 */

import { EMOTIONAL_ARCS, applyCurveModifiers, getEmotionalValueAt } from '../taxonomies/emotional-arcs.js';
import { BEAT_SHEET_TEMPLATE } from '../templates/beat-sheet.js';
import { generateTwistMap } from '../utils/twist-mechanics.js';

export class StoryGenerator {
  constructor(config) {
    this.config = config;
    this.seed = config.seed || 42;
    this.random = this.seededRandom(this.seed);

    // Validate config
    this.validateConfig();

    // Apply emotional curve with modifiers
    this.emotionalCurve = this.buildEmotionalCurve();
  }

  validateConfig() {
    const required = ['emotional_curve', 'genre_mask', 'theme', 'protagonist_flaw'];
    for (const field of required) {
      if (!this.config[field]) {
        throw new Error(`Required config field missing: ${field}`);
      }
    }

    if (!EMOTIONAL_ARCS[this.config.emotional_curve]) {
      throw new Error(`Invalid emotional_curve: ${this.config.emotional_curve}`);
    }
  }

  buildEmotionalCurve() {
    const arc = EMOTIONAL_ARCS[this.config.emotional_curve];
    const modifiers = this.config.curve_modifiers || [];
    return applyCurveModifiers(arc.curve, modifiers, this.seed);
  }

  generate() {
    return {
      metadata: this.generateMetadata(),
      logline: this.generateLogline(),
      themeStatement: this.generateThemeStatement(),
      characterBible: this.generateCharacterBible(),
      threeActOutline: this.generateThreeActOutline(),
      beatByBeat: this.generateBeatByBeat(),
      twistMap: generateTwistMap(this.config, this.seed),
      sceneList: this.generateSceneList(),
      visualMotifs: this.generateVisualMotifs(),
      safetyRails: this.generateSafetyRails()
    };
  }

  generateMetadata() {
    return {
      generatedAt: new Date().toISOString(),
      seed: this.seed,
      emotionalCurve: this.config.emotional_curve,
      curveModifiers: this.config.curve_modifiers || [],
      studioFlavor: this.config.studio_flavor || "universal",
      genre: this.config.genre_mask,
      runtime: this.config.runtime_minutes || 110,
      targetAudience: this.config.target_audience || "general"
    };
  }

  generateLogline() {
    const protagonist = this.config.protagonist_name || "a flawed protagonist";
    const stakes = this.config.stakes || "everything they hold dear";
    const antagonist = this.config.antagonist_force || "a formidable adversary";

    const templates = [
      `When ${this.randomEvent()}, ${protagonist} must ${this.randomGoal()} before ${antagonist} ${this.randomThreat()}, or lose ${stakes}.`,
      `${protagonist}, ${this.randomDescription()}, must overcome ${this.config.protagonist_flaw} to ${this.randomGoal()} and prevent ${antagonist} from ${this.randomThreat()}.`,
      `After ${this.randomEvent()}, ${protagonist} ${this.randomJourney()} to ${this.randomGoal()}, but ${antagonist} ${this.randomObstacle()}.`
    ];

    return this.selectFromList(templates);
  }

  generateThemeStatement() {
    const theme = this.config.theme;
    const flaw = this.config.protagonist_flaw;

    return `A story about ${theme}, exploring how ${flaw} prevents connection/growth/truth, and how ${this.randomThematicResolution()} through ${this.randomThematicMethod()}.`;
  }

  generateCharacterBible() {
    return {
      protagonist: {
        name: this.config.protagonist_name || "Alex Reed",
        age: this.config.protagonist_age || this.randomRange(25, 45),
        role: this.config.protagonist_role || "reluctant hero",
        flaw: this.config.protagonist_flaw,
        want: this.config.protagonist_want || "external validation/achievement",
        need: this.config.protagonist_need || "internal peace/connection",
        fear: this.randomFear(),
        strength: this.randomStrength(),
        arc: this.getProtagonistArc(),
        visualSignature: this.randomVisualSignature()
      },
      antagonist: {
        name: this.config.antagonist_name || this.randomAntagonistName(),
        type: this.config.antagonist_force,
        motivation: this.randomAntagonistMotivation(),
        method: this.randomAntagonistMethod(),
        connection: this.randomConnectionToProtagonist(),
        flaw: this.randomAntagonistFlaw(),
        visualSignature: this.randomVisualSignature()
      },
      mentor: {
        name: this.config.mentor_name || this.randomMentorName(),
        role: this.selectFromList(["wise guide", "flawed teacher", "reluctant helper", "symbolic figure"]),
        lesson: `The key to overcoming ${this.config.protagonist_flaw} is ${this.randomLesson()}`,
        fate: this.selectFromList(["dies at All Is Lost", "betrays protagonist", "transforms alongside hero", "was projection/memory"]),
        visualSignature: this.randomVisualSignature()
      },
      ally: {
        name: this.config.ally_name || this.randomAllyName(),
        role: this.selectFromList(["comic relief", "skill complement", "emotional anchor", "voice of reason"]),
        contribution: this.randomAllyContribution(),
        arc: this.selectFromList(["static support", "parallel transformation", "sacrificial", "reveals hidden depths"]),
        visualSignature: this.randomVisualSignature()
      }
    };
  }

  generateThreeActOutline() {
    return {
      act1: {
        name: "Setup & Departure",
        percentage: "0-25%",
        purpose: "Establish ordinary world, inciting incident, cross threshold",
        emotionalJourney: `${this.getEmotionalValueAt(0).toFixed(2)} → ${this.getEmotionalValueAt(0.25).toFixed(2)}`,
        keyBeats: ["opening_image", "setup", "inciting_incident", "debate", "break_into_two"],
        centralConflict: this.randomAct1Conflict(),
        endState: "Protagonist committed to goal, entered new world"
      },
      act2a: {
        name: "Rising Action & Fun",
        percentage: "25-50%",
        purpose: "Promise of premise, learn rules, build to midpoint reversal",
        emotionalJourney: `${this.getEmotionalValueAt(0.25).toFixed(2)} → ${this.getEmotionalValueAt(0.5).toFixed(2)}`,
        keyBeats: ["b_story", "fun_and_games", "midpoint"],
        centralConflict: this.randomAct2aConflict(),
        endState: "Major reversal, stakes raised, protagonist shifts reactive↔active"
      },
      act2b: {
        name: "Complications & Descent",
        percentage: "50-75%",
        purpose: "Consequences intensify, flaw exposed, spiral to lowest point",
        emotionalJourney: `${this.getEmotionalValueAt(0.5).toFixed(2)} → ${this.getEmotionalValueAt(0.75).toFixed(2)}`,
        keyBeats: ["bad_guys_close_in", "all_is_lost", "dark_night"],
        centralConflict: this.randomAct2bConflict(),
        endState: "Total defeat, symbolic death, protagonist at rock bottom"
      },
      act3: {
        name: "Resolution & Transformation",
        percentage: "75-100%",
        purpose: "Synthesis, apply lesson, climax, new equilibrium",
        emotionalJourney: `${this.getEmotionalValueAt(0.75).toFixed(2)} → ${this.getEmotionalValueAt(1.0).toFixed(2)}`,
        keyBeats: ["break_into_three", "finale", "final_image"],
        centralConflict: this.randomAct3Conflict(),
        endState: this.config.ending_mode || "transformed protagonist, world changed"
      }
    };
  }

  generateBeatByBeat() {
    const runtime = this.config.runtime_minutes || 110;
    const beats = [];

    for (const beat of BEAT_SHEET_TEMPLATE.beats) {
      const percentage = beat.defaultPercentage;
      const runtimeMinutes = Math.round(runtime * percentage);

      beats.push({
        name: beat.name,
        displayName: beat.displayName,
        percentage: percentage,
        runtimeMinutes: runtimeMinutes,
        act: beat.act,
        emotionalValue: this.getEmotionalValueAt(percentage),
        purpose: beat.description,
        mustChange: beat.mustChange,
        storyContent: this.generateBeatContent(beat.name, percentage),
        avoidCliches: beat.cliches
      });
    }

    return beats;
  }

  generateBeatContent(beatName, percentage) {
    const templates = {
      opening_image: `Establish ${this.config.protagonist_name || "protagonist"} in their ordinary world. Show ${this.config.protagonist_flaw} in action. Visual motif: ${this.randomOpeningMotif()}.`,

      setup: `Reveal what ${this.config.protagonist_name || "protagonist"} wants (${this.config.protagonist_want || "external goal"}) vs needs. Show relationships and daily life. Hint at coming disruption.`,

      inciting_incident: `${this.randomIncitingEvent()} disrupts status quo. Introduces ${this.config.antagonist_force}. Raises question: ${this.randomCentralQuestion()}`,

      debate: `${this.config.protagonist_name || "Protagonist"} resists because ${this.randomResistanceReason()}. Cost/benefit weighing. Stakes clarified.`,

      break_into_two: `Active choice to ${this.randomCommitment()}. Cross threshold into ${this.randomNewWorld()}. Point of no return.`,

      b_story: `Introduce ${this.randomBStoryCharacter()} who represents theme: ${this.config.theme}. Relationship begins that will teach protagonist what they need.`,

      fun_and_games: `Deliver genre promise: ${this.randomGenrePromise()}. Montages, wins, skill-building. Explore world. Light before darkness.`,

      midpoint: `MAJOR TWIST: ${this.randomMidpointTwist()}. Stakes raised. Time clock starts. Power dynamic shifts. False ${this.selectFromList(["victory", "defeat"])}.`,

      bad_guys_close_in: `${this.config.protagonist_flaw} makes things worse. ${this.randomPressure()} intensifies. Team fractures. Resources dwindle. Antagonist gains ground.`,

      all_is_lost: `${this.randomSymbolicDeath()} occurs. Goal appears impossible. Lowest emotional point. Everything built in Act 2 collapses.`,

      dark_night: `Protagonist processes loss. Realizes ${this.randomRealization()}. Quiet before rebirth. Theme crystallizes.`,

      break_into_three: `Synthesis: Apply lesson from B-story to A-story problem. New approach: ${this.randomNewApproach()}. Active choice to return to conflict.`,

      finale: `Five-point climax: (1) Gather resources, (2) Execute plan, (3) Surprise obstacle, (4) Apply theme lesson, (5) Achieve victory that proves transformation.`,

      final_image: `Mirror of opening. Show transformation visually. New equilibrium: ${this.randomNewEquilibrium()}. Callback to opening motif with new meaning.`
    };

    return templates[beatName] || `Beat: ${beatName}`;
  }

  generateSceneList() {
    const runtime = this.config.runtime_minutes || 110;
    const sceneCount = Math.floor(runtime / 3) + this.randomRange(-5, 5); // ~30-40 scenes for 110min
    const scenes = [];

    const beatPercentages = [0, 0.05, 0.10, 0.15, 0.20, 0.22, 0.30, 0.50, 0.60, 0.75, 0.78, 0.80, 0.85, 0.98];

    for (let i = 0; i < sceneCount; i++) {
      const percentage = i / sceneCount;
      const sceneNumber = i + 1;

      // Find closest beat
      const closestBeat = this.findClosestBeat(percentage, beatPercentages);

      scenes.push({
        sceneNumber: sceneNumber,
        percentage: Math.round(percentage * 100) / 100,
        runtimeMinutes: Math.round(runtime * percentage),
        location: this.randomLocation(percentage),
        timeOfDay: this.randomTimeOfDay(percentage),
        beat: closestBeat,
        purpose: this.randomScenePurpose(percentage),
        conflict: this.randomSceneConflict(percentage),
        emotionalValue: this.getEmotionalValueAt(percentage),
        emotionalDelta: this.calculateEmotionalDelta(percentage, sceneCount),
        charactersPresent: this.randomCharacters(percentage),
        visualNote: this.randomVisualNote(percentage)
      });
    }

    return scenes;
  }

  generateVisualMotifs() {
    return {
      primary: this.randomPrimaryMotif(),
      secondary: this.randomSecondaryMotif(),
      colorPalette: this.randomColorPalette(),
      recurringSymbols: this.randomRecurringSymbols(),
      cinematicStyle: this.getStudioCinematicStyle(),
      openingClosingMirror: this.randomMirrorMotif()
    };
  }

  generateSafetyRails() {
    return {
      avoidCliches: this.getStudioClichesToAvoid(),
      characterMotivationChecks: [
        "Every character action must be motivated by want/need/fear",
        "No convenient personality changes without setup",
        "Antagonist must have coherent worldview, not just evil"
      ],
      causeEffectLinks: [
        "Every major event must be caused by character choice or prior setup",
        "No deus ex machina solutions",
        "Protagonist must drive their own climax"
      ],
      thematicCoherence: [
        `Every scene must relate to theme: ${this.config.theme}`,
        "B-story must illuminate A-story thematically",
        "Ending must answer thematic question posed in setup"
      ],
      twistIntegrity: [
        "Every twist must have minimum 2 setups",
        "Setups must be visible on rewatch but not obvious on first viewing",
        "No information withheld from audience that protagonist has access to"
      ],
      emotionalCurveAlignment: [
        "Scene emotional deltas must match intended emotional curve",
        `Target emotional arc: ${this.config.emotional_curve}`,
        "No tonal whiplash without narrative justification"
      ]
    };
  }

  // ===== UTILITY METHODS =====

  getEmotionalValueAt(percentage) {
    return getEmotionalValueAt(this.emotionalCurve, percentage);
  }

  calculateEmotionalDelta(percentage, totalScenes) {
    const nextPercentage = Math.min(1.0, percentage + (1 / totalScenes));
    return this.getEmotionalValueAt(nextPercentage) - this.getEmotionalValueAt(percentage);
  }

  findClosestBeat(percentage, beatPercentages) {
    const beats = ["opening_image", "setup", "inciting_incident", "debate", "break_into_two",
                   "b_story", "fun_and_games", "midpoint", "bad_guys_close_in",
                   "all_is_lost", "dark_night", "break_into_three", "finale", "final_image"];

    let closestIdx = 0;
    let minDiff = Math.abs(percentage - beatPercentages[0]);

    for (let i = 1; i < beatPercentages.length; i++) {
      const diff = Math.abs(percentage - beatPercentages[i]);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = i;
      }
    }

    return beats[closestIdx];
  }

  getStudioCinematicStyle() {
    const styles = {
      pixar: "Bright, saturated colors; expressive character animation; visual comedy; magical realism",
      dreamworks: "Dynamic camera work; pop culture visual gags; exaggerated expressions; glossy finish",
      a24: "Naturalistic lighting; lingering takes; symmetrical compositions; muted palette; unsettling beauty",
      universal: "Balanced mainstream appeal; clear visual storytelling; genre-appropriate aesthetics"
    };
    return styles[this.config.studio_flavor] || styles.universal;
  }

  getStudioClichesToAvoid() {
    const cliches = {
      pixar: ["Overtly sentimental music cues", "Cute sidekick selling toys", "Villain redemption via hug"],
      dreamworks: ["Outdated pop culture references", "Dance party ending", "Celebrity voice stunt casting as plot"],
      a24: ["Pretentious ambiguity without meaning", "Trauma tourism", "Ending sad just to be sad"],
      universal: ["Generic chosen one narrative", "Romance subplot with no chemistry", "Explosion solves problem"]
    };
    return cliches[this.config.studio_flavor] || cliches.universal;
  }

  getProtagonistArc() {
    const arcName = this.config.emotional_curve;
    const start = this.emotionalCurve[0];
    const end = this.emotionalCurve[8];
    const change = end - start;

    if (change > 0.3) return "Positive transformation - growth through adversity";
    if (change < -0.3) return "Tragic fall - corruption or destruction";
    return "Circular irony - returns changed but circumstances similar";
  }

  // ===== RANDOM GENERATORS =====

  randomEvent() {
    return this.selectFromList([
      "an unexpected discovery",
      "a sudden loss",
      "a betrayal",
      "a mysterious arrival",
      "a system failure",
      "a forbidden revelation"
    ]);
  }

  randomGoal() {
    return this.selectFromList([
      "uncover the truth",
      "save their community",
      "prove their worth",
      "escape the system",
      "protect their loved ones",
      "prevent catastrophe"
    ]);
  }

  randomThreat() {
    return this.selectFromList([
      "destroys everything",
      "exposes the secret",
      "completes their plan",
      "takes control",
      "erases the past",
      "eliminates hope"
    ]);
  }

  randomDescription() {
    return this.selectFromList([
      `struggling with ${this.config.protagonist_flaw}`,
      "haunted by their past",
      "isolated by their choices",
      "trapped by circumstances",
      "defined by their flaw"
    ]);
  }

  randomJourney() {
    return this.selectFromList([
      "embarks on a dangerous journey",
      "forms an unlikely alliance",
      "goes undercover",
      "returns to their past",
      "challenges the system"
    ]);
  }

  randomObstacle() {
    return this.selectFromList([
      "has other plans",
      "is always one step ahead",
      "knows their weakness",
      "controls the resources",
      "manipulates from shadows"
    ]);
  }

  randomThematicResolution() {
    return this.selectFromList([
      "transformation becomes possible",
      "truth emerges",
      "connection heals",
      "acceptance arrives",
      "understanding dawns"
    ]);
  }

  randomThematicMethod() {
    return this.selectFromList([
      "confronting the past",
      "accepting help",
      "sacrificing pride",
      "choosing vulnerability",
      "embracing change"
    ]);
  }

  randomFear() {
    return this.selectFromList([
      "abandonment",
      "irrelevance",
      "losing control",
      "being exposed",
      "repeating past mistakes",
      "powerlessness"
    ]);
  }

  randomStrength() {
    return this.selectFromList([
      "resilience under pressure",
      "unconventional thinking",
      "deep empathy",
      "technical expertise",
      "moral conviction",
      "adaptability"
    ]);
  }

  randomAntagonistName() {
    return this.selectFromList(["Marcus Sterling", "Dr. Vivian Cross", "The Architect", "Catherine Wolfe", "System Prime"]);
  }

  randomMentorName() {
    return this.selectFromList(["Dr. Elias Kwan", "Maria Santos", "The Keeper", "Old Ben", "Professor Ainsley"]);
  }

  randomAllyName() {
    return this.selectFromList(["Zoe Chen", "Marcus Reed", "Dev Patel", "Riley Kim", "Sam Torres"]);
  }

  randomAntagonistMotivation() {
    return this.selectFromList([
      "believes ends justify means",
      "seeking revenge for past wound",
      "protecting a greater truth",
      "imposing order on chaos",
      "pursuing ideological purity"
    ]);
  }

  randomAntagonistMethod() {
    return this.selectFromList([
      "manipulation and misdirection",
      "overwhelming force",
      "systematic control",
      "exploiting protagonist's flaw",
      "corrupting allies"
    ]);
  }

  randomConnectionToProtagonist() {
    return this.selectFromList([
      "mirror of protagonist's path not taken",
      "former mentor/student",
      "shared trauma, opposite response",
      "blood relation",
      "ideological opposite"
    ]);
  }

  randomAntagonistFlaw() {
    return this.selectFromList([
      "hubris blinds them to consequences",
      "can't accept being wrong",
      "underestimates human element",
      "isolated by own methods",
      "obsession narrows vision"
    ]);
  }

  randomVisualSignature() {
    return this.selectFromList([
      "always wears specific color",
      "distinctive movement pattern",
      "associated with specific object",
      "lighting changes when present",
      "camera angle shifts for them"
    ]);
  }

  randomLesson() {
    return this.selectFromList([
      "accepting imperfection",
      "trusting others",
      "letting go of control",
      "facing fear directly",
      "choosing connection over safety"
    ]);
  }

  randomAllyContribution() {
    return this.selectFromList([
      "provides technical skills protagonist lacks",
      "emotional support and perspective",
      "access to resources/networks",
      "comic relief that reveals truth",
      "challenges protagonist's assumptions"
    ]);
  }

  randomAct1Conflict() {
    return `Protagonist's ${this.config.protagonist_flaw} vs. necessity of change`;
  }

  randomAct2aConflict() {
    return `Protagonist's inadequate approach vs. escalating challenges`;
  }

  randomAct2bConflict() {
    return `Protagonist's flaw-driven choices vs. consequences`;
  }

  randomAct3Conflict() {
    return `Transformed protagonist vs. final obstacle requiring synthesis`;
  }

  randomCentralQuestion() {
    return this.selectFromList([
      `Will ${this.config.protagonist_name || "protagonist"} overcome ${this.config.protagonist_flaw}?`,
      `Can the threat be stopped before it's too late?`,
      `What is the true nature of ${this.config.antagonist_force}?`
    ]);
  }

  randomResistanceReason() {
    return this.selectFromList([
      `their ${this.config.protagonist_flaw} makes them afraid`,
      "they don't believe they're capable",
      "the cost seems too high",
      "they distrust the messenger",
      "it conflicts with their identity"
    ]);
  }

  randomCommitment() {
    return this.selectFromList([
      "pursue the goal despite fear",
      "enter the antagonist's world",
      "accept the mentor's challenge",
      "take responsibility",
      "abandon safety"
    ]);
  }

  randomNewWorld() {
    return this.selectFromList([
      "unfamiliar social environment",
      "dangerous physical location",
      "new role/identity",
      "underground network",
      "antagonist's domain"
    ]);
  }

  randomBStoryCharacter() {
    return this.selectFromList([
      "a mentor figure",
      "a love interest",
      "an unlikely ally",
      "a mirror character",
      "a symbolic guide"
    ]);
  }

  randomGenrePromise() {
    const promises = {
      thriller: "tense cat-and-mouse sequences, narrow escapes",
      comedy: "escalating misunderstandings, physical comedy",
      romance: "chemistry-building moments, vulnerability",
      scifi: "exploration of speculative concepts, world-building",
      fantasy: "magic system in action, wonder and discovery",
      drama: "emotional confrontations, relationship complexity",
      action: "spectacular set-pieces, escalating stakes",
      horror: "atmospheric dread, mounting tension"
    };
    return promises[this.config.genre_mask] || "genre-appropriate sequences";
  }

  randomMidpointTwist() {
    return this.selectFromList([
      "ally reveals hidden agenda",
      "protagonist's assumption shattered",
      "antagonist springs trap",
      "apparent victory collapses",
      "new threat emerges",
      "power dynamic inverts"
    ]);
  }

  randomPressure() {
    return this.selectFromList([
      "External threat",
      "Internal team conflict",
      "Time pressure",
      "Resource depletion",
      "Antagonist's escalation"
    ]);
  }

  randomSymbolicDeath() {
    return this.selectFromList([
      "Mentor's death",
      "Relationship severed",
      "Identity shattered",
      "Hope extinguished",
      "Dream destroyed",
      "Innocence lost"
    ]);
  }

  randomRealization() {
    return this.selectFromList([
      `${this.config.protagonist_flaw} has been the real obstacle`,
      "what they wanted isn't what they needed",
      "the lesson from B-story applies to A-story",
      "they've been fighting the wrong battle",
      "true strength comes from vulnerability"
    ]);
  }

  randomNewApproach() {
    return this.selectFromList([
      "uses flaw as strength",
      "accepts help instead of solo effort",
      "addresses root cause not symptom",
      "chooses connection over victory",
      "applies thematic lesson practically"
    ]);
  }

  randomNewEquilibrium() {
    return this.selectFromList([
      "protagonist in same world but transformed",
      "world changed by protagonist's actions",
      "circular return with new perspective",
      "bittersweet acceptance",
      "hopeful uncertainty"
    ]);
  }

  randomLocation(percentage) {
    const locations = [
      "protagonist's home", "office/workplace", "public space", "antagonist's domain",
      "hidden location", "symbolic landscape", "confined space", "vast open area"
    ];
    return this.selectFromList(locations);
  }

  randomTimeOfDay(percentage) {
    if (percentage < 0.3) return this.selectFromList(["morning", "daytime"]);
    if (percentage < 0.7) return this.selectFromList(["afternoon", "evening"]);
    return this.selectFromList(["night", "late night"]);
  }

  randomScenePurpose(percentage) {
    if (percentage < 0.25) return "Establish character/world/conflict";
    if (percentage < 0.5) return "Escalate stakes, build relationships";
    if (percentage < 0.75) return "Intensify pressure, expose flaws";
    return "Resolve conflict, prove transformation";
  }

  randomSceneConflict(percentage) {
    return this.selectFromList([
      "character vs. self",
      "character vs. character",
      "character vs. environment",
      "character vs. system",
      "character vs. truth"
    ]);
  }

  randomCharacters(percentage) {
    const chars = ["protagonist"];
    if (this.random() > 0.4) chars.push("ally");
    if (percentage > 0.1 && this.random() > 0.6) chars.push("mentor");
    if (percentage > 0.3 && this.random() > 0.5) chars.push("antagonist");
    return chars;
  }

  randomVisualNote(percentage) {
    return this.selectFromList([
      "emphasize isolation through framing",
      "use color to signal emotional state",
      "callback to visual motif",
      "mirror earlier composition",
      "symbolic object in frame"
    ]);
  }

  randomPrimaryMotif() {
    return this.selectFromList([
      "mirrors/reflections (identity, truth)",
      "cages/containment (freedom, restriction)",
      "clocks/time (mortality, urgency)",
      "water (change, cleansing, depth)",
      "light/darkness (knowledge, morality)",
      "masks (deception, performance)"
    ]);
  }

  randomSecondaryMotif() {
    return this.selectFromList([
      "recurring object that changes meaning",
      "visual callback to opening image",
      "color shift tracking emotional arc",
      "architectural motif (stairs, doors, windows)",
      "natural vs artificial"
    ]);
  }

  randomColorPalette() {
    const palettes = {
      pixar: "Warm, saturated primaries; optimistic blues and golds",
      dreamworks: "High contrast; jewel tones; comedic exaggeration",
      a24: "Desaturated naturalism; sickly greens and blues; occasional vibrant accent",
      universal: "Genre-appropriate balanced palette"
    };
    return palettes[this.config.studio_flavor] || palettes.universal;
  }

  randomRecurringSymbols() {
    return [
      this.selectFromList(["broken watch", "family photo", "key", "letter", "childhood toy"]),
      this.selectFromList(["specific location revisited", "weather pattern", "song/music", "food/meal"]),
      this.selectFromList(["animal motif", "plant/growth", "technology", "art/creation"])
    ];
  }

  randomMirrorMotif() {
    return `Opening shows ${this.selectFromList(["isolation", "routine", "ignorance", "weakness"])}; Closing shows ${this.selectFromList(["connection", "freedom", "knowledge", "strength"])}`;
  }

  randomOpeningMotif() {
    return this.selectFromList([
      "repetitive routine emphasizing stagnation",
      "visual isolation despite crowds",
      "beauty hiding dysfunction",
      "controlled environment",
      "protagonist literally/figuratively trapped"
    ]);
  }

  randomIncitingEvent() {
    return this.selectFromList([
      "A mysterious message arrives",
      "A sudden death occurs",
      "A discovery is made",
      "A stranger appears",
      "A system fails catastrophically",
      "A secret is revealed"
    ]);
  }

  randomRange(min, max) {
    return Math.floor(this.random() * (max - min + 1)) + min;
  }

  selectFromList(list) {
    return list[Math.floor(this.random() * list.length)];
  }

  seededRandom(seed) {
    let state = seed;
    return function() {
      state = (state * 1664525 + 1013904223) % 4294967296;
      return state / 4294967296;
    };
  }
}
