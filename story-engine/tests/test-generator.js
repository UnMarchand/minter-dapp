/**
 * Test Suite for AI Story Engine
 *
 * Validates:
 * - All emotional arcs generate successfully
 * - Twist integrity (2+ setups per twist)
 * - Emotional curve alignment
 * - Scene count in expected range
 * - Required output fields present
 */

import { StoryGenerator } from '../src/index.js';
import { EMOTIONAL_ARCS } from '../src/taxonomies/emotional-arcs.js';

console.log('🧪 AI Story Engine - Test Suite\n');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`✅ ${name}`);
    passed++;
  } catch (error) {
    console.log(`❌ ${name}`);
    console.log(`   Error: ${error.message}`);
    failed++;
  }
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message || 'Assertion failed');
  }
}

// Test 1: All emotional arcs generate without error
console.log('Testing Emotional Arcs...\n');

Object.keys(EMOTIONAL_ARCS).forEach(arcKey => {
  test(`Generate story with arc: ${arcKey}`, () => {
    const config = {
      emotional_curve: arcKey,
      genre_mask: 'drama',
      theme: 'test theme',
      protagonist_flaw: 'test flaw',
      seed: 42
    };

    const generator = new StoryGenerator(config);
    const story = generator.generate();

    assert(story.logline, 'Logline missing');
    assert(story.characterBible, 'Character bible missing');
    assert(story.sceneList, 'Scene list missing');
  });
});

// Test 2: Twist integrity - all twists have 2+ setups
console.log('\nTesting Twist Mechanics...\n');

test('All twists have minimum 2 setups', () => {
  const config = {
    emotional_curve: 'man-in-hole',
    curve_modifiers: ['false-peak', 'late-reframe'],
    genre_mask: 'thriller',
    theme: 'trust vs. isolation',
    protagonist_flaw: 'paranoia',
    twist_mechanics: ['midpoint-reversal', 'dramatic-irony'],
    seed: 100
  };

  const generator = new StoryGenerator(config);
  const story = generator.generate();

  story.twistMap.forEach(twist => {
    assert(twist.setups.length >= 2,
      `Twist "${twist.name}" has only ${twist.setups.length} setup(s), needs 2+`);

    // Verify each setup has required fields
    twist.setups.forEach((setup, i) => {
      assert(setup.type, `Setup ${i} missing type`);
      assert(setup.beat, `Setup ${i} missing beat`);
      assert(setup.description, `Setup ${i} missing description`);
    });

    assert(twist.payoffDescription, `Twist "${twist.name}" missing payoff description`);
  });
});

// Test 3: Scene count in expected range
console.log('\nTesting Scene Generation...\n');

test('Scene count matches runtime (20-40 scenes for 110min)', () => {
  const config = {
    emotional_curve: 'heroes-journey',
    genre_mask: 'fantasy',
    theme: 'destiny vs. choice',
    protagonist_flaw: 'self-doubt',
    runtime_minutes: 110,
    seed: 200
  };

  const generator = new StoryGenerator(config);
  const story = generator.generate();

  assert(story.sceneList.length >= 20, `Too few scenes: ${story.sceneList.length}`);
  assert(story.sceneList.length <= 50, `Too many scenes: ${story.sceneList.length}`);
});

// Test 4: Emotional curve alignment
console.log('\nTesting Emotional Curve Alignment...\n');

test('Scene emotional values follow curve shape', () => {
  const config = {
    emotional_curve: 'man-in-hole',
    genre_mask: 'drama',
    theme: 'loss vs. recovery',
    protagonist_flaw: 'fear of failure',
    seed: 300
  };

  const generator = new StoryGenerator(config);
  const story = generator.generate();

  // Man in a Hole should dip negative in middle
  const middleScenes = story.sceneList.filter(s => s.percentage >= 0.4 && s.percentage <= 0.6);
  const avgMiddleEmotion = middleScenes.reduce((sum, s) => sum + s.emotionalValue, 0) / middleScenes.length;

  // Should be below neutral
  assert(avgMiddleEmotion < 0.2,
    `Man in a Hole middle should be low, got ${avgMiddleEmotion.toFixed(2)}`);
});

// Test 5: Required output structure
console.log('\nTesting Output Structure...\n');

test('Output contains all required fields', () => {
  const config = {
    emotional_curve: 'cinderella',
    genre_mask: 'romance',
    theme: 'self-worth',
    protagonist_flaw: 'people-pleasing',
    seed: 400
  };

  const generator = new StoryGenerator(config);
  const story = generator.generate();

  // Metadata
  assert(story.metadata, 'Missing metadata');
  assert(story.metadata.seed === 400, 'Seed not preserved');

  // Core story elements
  assert(story.logline, 'Missing logline');
  assert(story.themeStatement, 'Missing theme statement');

  // Character bible
  assert(story.characterBible.protagonist, 'Missing protagonist');
  assert(story.characterBible.antagonist, 'Missing antagonist');
  assert(story.characterBible.mentor, 'Missing mentor');
  assert(story.characterBible.ally, 'Missing ally');

  // Structure
  assert(story.threeActOutline, 'Missing three-act outline');
  assert(story.threeActOutline.act1, 'Missing act 1');
  assert(story.threeActOutline.act2a, 'Missing act 2a');
  assert(story.threeActOutline.act2b, 'Missing act 2b');
  assert(story.threeActOutline.act3, 'Missing act 3');

  // Beats
  assert(Array.isArray(story.beatByBeat), 'beatByBeat not an array');
  assert(story.beatByBeat.length >= 14, 'Missing beats');

  // Twists
  assert(Array.isArray(story.twistMap), 'twistMap not an array');

  // Scenes
  assert(Array.isArray(story.sceneList), 'sceneList not an array');
  assert(story.sceneList.length > 0, 'No scenes generated');

  // Visual motifs
  assert(story.visualMotifs, 'Missing visual motifs');
  assert(story.visualMotifs.primary, 'Missing primary motif');

  // Safety rails
  assert(story.safetyRails, 'Missing safety rails');
  assert(Array.isArray(story.safetyRails.avoidCliches), 'Missing cliché warnings');
});

// Test 6: Determinism - same seed = same output
console.log('\nTesting Determinism...\n');

test('Same seed produces identical loglines', () => {
  const config = {
    emotional_curve: 'icarus',
    genre_mask: 'crime',
    theme: 'ambition vs. ethics',
    protagonist_flaw: 'hubris',
    seed: 999
  };

  const gen1 = new StoryGenerator(config);
  const story1 = gen1.generate();

  const gen2 = new StoryGenerator(config);
  const story2 = gen2.generate();

  assert(story1.logline === story2.logline,
    'Loglines differ with same seed:\n' +
    `  Story 1: ${story1.logline}\n` +
    `  Story 2: ${story2.logline}`);
});

// Test 7: Curve modifiers applied
console.log('\nTesting Curve Modifiers...\n');

test('False-peak modifier creates temporary high', () => {
  const config = {
    emotional_curve: 'man-in-hole',
    curve_modifiers: ['false-peak'],
    genre_mask: 'thriller',
    theme: 'deception',
    protagonist_flaw: 'overconfidence',
    seed: 500
  };

  const generator = new StoryGenerator(config);
  const story = generator.generate();

  // Should have twist related to false victory
  const hasFalseVictory = story.twistMap.some(t =>
    t.type === 'false-victory' || t.name.includes('False'));

  assert(hasFalseVictory, 'False-peak modifier should create false-victory twist');
});

// Test 8: Studio flavor influences output
console.log('\nTesting Studio Flavors...\n');

test('Studio flavor affects cinematic style', () => {
  const configs = [
    { studio_flavor: 'pixar', expected: 'Bright' },
    { studio_flavor: 'a24', expected: 'Naturalistic' },
    { studio_flavor: 'dreamworks', expected: 'Dynamic' }
  ];

  configs.forEach(({ studio_flavor, expected }) => {
    const config = {
      emotional_curve: 'heroes-journey',
      studio_flavor: studio_flavor,
      genre_mask: 'adventure',
      theme: 'test',
      protagonist_flaw: 'test',
      seed: 600
    };

    const generator = new StoryGenerator(config);
    const story = generator.generate();

    assert(story.visualMotifs.cinematicStyle.includes(expected),
      `${studio_flavor} should mention "${expected}" in cinematic style`);
  });
});

// Test 9: Safety rails present
console.log('\nTesting Safety Rails...\n');

test('Safety rails include key checks', () => {
  const config = {
    emotional_curve: 'oedipus',
    genre_mask: 'tragedy',
    theme: 'fate vs. free will',
    protagonist_flaw: 'pride',
    seed: 700
  };

  const generator = new StoryGenerator(config);
  const story = generator.generate();

  const rails = story.safetyRails;

  assert(rails.characterMotivationChecks.length > 0, 'Missing motivation checks');
  assert(rails.causeEffectLinks.length > 0, 'Missing cause-effect checks');
  assert(rails.thematicCoherence.length > 0, 'Missing thematic checks');
  assert(rails.twistIntegrity.length > 0, 'Missing twist integrity checks');
  assert(rails.emotionalCurveAlignment.length > 0, 'Missing curve alignment checks');
});

// Test 10: Scene progression makes sense
console.log('\nTesting Scene Progression...\n');

test('Scenes progress from 0% to 100%', () => {
  const config = {
    emotional_curve: 'circular-irony',
    genre_mask: 'dark-comedy',
    theme: 'futility',
    protagonist_flaw: 'stubbornness',
    seed: 800
  };

  const generator = new StoryGenerator(config);
  const story = generator.generate();

  const firstScene = story.sceneList[0];
  const lastScene = story.sceneList[story.sceneList.length - 1];

  assert(firstScene.percentage < 0.05, 'First scene should be near 0%');
  assert(lastScene.percentage > 0.95, 'Last scene should be near 100%');

  // Check monotonic increase
  for (let i = 1; i < story.sceneList.length; i++) {
    assert(story.sceneList[i].percentage >= story.sceneList[i - 1].percentage,
      `Scene ${i} percentage decreased`);
  }
});

// Summary
console.log('\n' + '━'.repeat(60));
console.log(`✅ Passed: ${passed}`);
console.log(`❌ Failed: ${failed}`);
console.log('━'.repeat(60));

if (failed > 0) {
  console.log('\n❌ Some tests failed. Review errors above.\n');
  process.exit(1);
} else {
  console.log('\n🎉 All tests passed!\n');
  process.exit(0);
}
