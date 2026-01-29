/**
 * Generate stories from all presets
 *
 * Usage: node examples/generate-all.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import yaml from 'js-yaml';
import { StoryGenerator } from '../src/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const presetsDir = path.join(__dirname, '..', 'presets');
const outputDir = path.join(__dirname, 'generated-stories');

console.log('🎬 Generating stories from all presets...\n');

// Create output directory
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Get all preset files
const presetFiles = fs.readdirSync(presetsDir)
  .filter(f => f.endsWith('.yaml'))
  .sort();

console.log(`Found ${presetFiles.length} presets:\n`);

let successCount = 0;
let errorCount = 0;

presetFiles.forEach((presetFile, index) => {
  const presetPath = path.join(presetsDir, presetFile);
  const presetName = path.basename(presetFile, '.yaml');

  try {
    console.log(`[${index + 1}/${presetFiles.length}] Processing: ${presetFile}`);

    // Load config
    const configContent = fs.readFileSync(presetPath, 'utf8');
    const config = yaml.load(configContent);

    // Generate story
    const generator = new StoryGenerator(config);
    const story = generator.generate();

    // Save output
    const outputFile = `${presetName}.json`;
    const outputPath = path.join(outputDir, outputFile);
    fs.writeFileSync(outputPath, JSON.stringify(story, null, 2));

    console.log(`  ✅ Generated: ${outputFile}`);
    console.log(`     Logline: ${story.logline.slice(0, 80)}...`);
    console.log(`     Scenes: ${story.sceneList.length}`);
    console.log(`     Twists: ${story.twistMap.length}\n`);

    successCount++;
  } catch (error) {
    console.log(`  ❌ Error: ${error.message}\n`);
    errorCount++;
  }
});

console.log('━'.repeat(60));
console.log(`✅ Success: ${successCount}`);
console.log(`❌ Errors: ${errorCount}`);
console.log(`📁 Output directory: ${outputDir}`);
console.log('━'.repeat(60));

if (errorCount > 0) {
  process.exit(1);
}
