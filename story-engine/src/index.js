#!/usr/bin/env node

/**
 * AI Story Engine - Main Entry Point
 *
 * Usage:
 *   node src/index.js <preset-file.yaml>
 *   node src/index.js presets/pixar-family-scifi.yaml
 */

import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';
import { StoryGenerator } from './generators/story-generator.js';
import { EMOTIONAL_ARCS } from './taxonomies/emotional-arcs.js';
import { CURVE_MODIFIERS } from './taxonomies/emotional-arcs.js';
import { TWIST_TYPES } from './utils/twist-mechanics.js';

async function main() {
  const args = process.argv.slice(2);

  // If no args, show help
  if (args.length === 0) {
    showHelp();
    return;
  }

  const command = args[0];

  // Handle commands
  if (command === '--help' || command === '-h') {
    showHelp();
    return;
  }

  if (command === '--list-arcs') {
    listEmotionalArcs();
    return;
  }

  if (command === '--list-modifiers') {
    listCurveModifiers();
    return;
  }

  if (command === '--list-twists') {
    listTwistTypes();
    return;
  }

  if (command === '--list-presets') {
    listPresets();
    return;
  }

  // Otherwise, treat as config file
  const configPath = path.resolve(command);

  if (!fs.existsSync(configPath)) {
    console.error(`Error: Config file not found: ${configPath}`);
    process.exit(1);
  }

  try {
    // Load YAML config
    const configContent = fs.readFileSync(configPath, 'utf8');
    const config = yaml.load(configContent);

    console.log('🎬 AI Story Engine');
    console.log('━'.repeat(60));
    console.log(`📄 Loading config: ${path.basename(configPath)}`);
    console.log(`🎭 Emotional Arc: ${config.emotional_curve}`);
    console.log(`🎨 Studio Flavor: ${config.studio_flavor || 'universal'}`);
    console.log(`🎯 Genre: ${config.genre_mask}`);
    console.log(`⏱️  Runtime: ${config.runtime_minutes || 110} minutes`);
    console.log(`🌱 Seed: ${config.seed || 42}`);
    console.log('━'.repeat(60));
    console.log();

    // Generate story
    console.log('⚙️  Generating story...\n');
    const generator = new StoryGenerator(config);
    const story = generator.generate();

    // Output to file
    const outputDir = path.join(process.cwd(), 'story-engine', 'examples', 'generated-stories');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
    const outputFilename = `story-${config.emotional_curve}-${timestamp}.json`;
    const outputPath = path.join(outputDir, outputFilename);

    fs.writeFileSync(outputPath, JSON.stringify(story, null, 2));

    console.log('✅ Story generated successfully!\n');
    console.log('📖 LOGLINE:');
    console.log(`   ${story.logline}\n`);
    console.log('🎭 THEME:');
    console.log(`   ${story.themeStatement}\n`);
    console.log('👤 PROTAGONIST:');
    console.log(`   ${story.characterBible.protagonist.name} - ${story.characterBible.protagonist.role}`);
    console.log(`   Flaw: ${story.characterBible.protagonist.flaw}\n`);
    console.log('💥 TWISTS:');
    story.twistMap.forEach(twist => {
      console.log(`   • ${twist.name} (${twist.setups.length} setups)`);
    });
    console.log();
    console.log('🎬 SCENES:');
    console.log(`   Generated ${story.sceneList.length} scenes\n`);
    console.log('━'.repeat(60));
    console.log(`💾 Full output saved to:`);
    console.log(`   ${outputPath}`);
    console.log('━'.repeat(60));

  } catch (error) {
    console.error('❌ Error generating story:');
    console.error(error.message);
    if (error.stack) {
      console.error(error.stack);
    }
    process.exit(1);
  }
}

function showHelp() {
  console.log(`
🎬 AI Story Engine - Narrative Systems for Film Story Generation

USAGE:
  node src/index.js <config.yaml>
  node src/index.js presets/pixar-family-scifi.yaml

OPTIONS:
  --help, -h              Show this help message
  --list-arcs             List all available emotional arcs
  --list-modifiers        List all curve modifiers
  --list-twists           List all twist mechanics
  --list-presets          List all available presets

EXAMPLES:
  node src/index.js presets/pixar-family-scifi.yaml
  node src/index.js presets/a24-psychological-drama.yaml
  node src/index.js my-custom-story.yaml

OUTPUT:
  Generated stories are saved to: examples/generated-stories/

DOCUMENTATION:
  See README.md for full documentation and YAML config format.
  `);
}

function listEmotionalArcs() {
  console.log('\n📈 Available Emotional Arcs:\n');
  Object.entries(EMOTIONAL_ARCS).forEach(([key, arc]) => {
    console.log(`  ${key}`);
    console.log(`    ${arc.definition}`);
    console.log(`    Genres: ${arc.recommendedGenres.join(', ')}`);
    console.log(`    Curve: [${arc.curve.map(v => v.toFixed(2)).join(', ')}]`);
    console.log();
  });
}

function listCurveModifiers() {
  console.log('\n🔧 Available Curve Modifiers:\n');
  Object.entries(CURVE_MODIFIERS).forEach(([key, modifier]) => {
    console.log(`  ${key}`);
    console.log(`    ${modifier.description}`);
    console.log(`    Good for: ${modifier.genresGoodFor.join(', ')}`);
    console.log();
  });
}

function listTwistTypes() {
  console.log('\n🌀 Available Twist Mechanics:\n');
  Object.entries(TWIST_TYPES).forEach(([key, twist]) => {
    console.log(`  ${key}`);
    console.log(`    ${twist.description}`);
    console.log(`    Setups required: ${twist.setupsRequired}`);
    console.log(`    Payoff at: ${twist.payoffLocation}`);
    console.log();
  });
}

function listPresets() {
  console.log('\n📦 Available Presets:\n');
  const presetsDir = path.join(process.cwd(), 'story-engine', 'presets');

  if (!fs.existsSync(presetsDir)) {
    console.log('  No presets directory found.');
    return;
  }

  const presets = fs.readdirSync(presetsDir).filter(f => f.endsWith('.yaml'));

  presets.forEach(preset => {
    const presetPath = path.join(presetsDir, preset);
    const config = yaml.load(fs.readFileSync(presetPath, 'utf8'));
    console.log(`  ${preset}`);
    console.log(`    Arc: ${config.emotional_curve}`);
    console.log(`    Genre: ${config.genre_mask}`);
    console.log(`    Studio: ${config.studio_flavor}`);
    console.log();
  });
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}

export { StoryGenerator };
