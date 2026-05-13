#!/usr/bin/env node

/**
 * LLM SEO Playbook — Build Script
 * 
 * Usage:
 *   node build.js                    → builds all vertical configs
 *   node build.js hair-salons        → builds one specific vertical
 *   node build.js --list             → lists available configs
 */

const fs = require('fs');
const path = require('path');

const TEMPLATE_PATH = path.join(__dirname, 'template.html');
const CONFIGS_DIR   = path.join(__dirname, 'configs');
const DIST_DIR      = path.join(__dirname, 'dist');
const BASE_CONFIG   = 'base.json';

// ─── helpers ────────────────────────────────────────────────────────────────

function loadConfig(filename) {
  const filePath = path.join(CONFIGS_DIR, filename);
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  // Merge with base if this config extends it
  if (raw._extends && raw._extends !== filename) {
    const base = loadConfig(raw._extends);
    return { ...base, ...raw };
  }
  return raw;
}

function applyConfig(template, config) {
  let output = template;
  for (const [key, value] of Object.entries(config)) {
    if (key.startsWith('_')) continue; // skip meta keys
    const regex = new RegExp(`\\{\\{${key}\\}\\}`, 'g');
    output = output.replace(regex, value);
  }
  // Warn on any remaining unfilled variables
  const remaining = output.match(/\{\{[A-Z_]+\}\}/g);
  if (remaining) {
    console.warn(`  ⚠  Unfilled variables: ${[...new Set(remaining)].join(', ')}`);
  }
  return output;
}

function slugFromFilename(filename) {
  return filename.replace('.json', '');
}

function buildVertical(configFilename) {
  if (configFilename === BASE_CONFIG) return; // skip base

  const slug   = slugFromFilename(configFilename);
  const config = loadConfig(configFilename);
  const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');
  const output = applyConfig(template, config);

  const outDir  = path.join(DIST_DIR, slug);
  const outFile = path.join(outDir, 'index.html');

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outFile, output, 'utf8');
  console.log(`  ✓  ${slug} → dist/${slug}/index.html`);
}

// ─── main ───────────────────────────────────────────────────────────────────

const args = process.argv.slice(2);

if (args.includes('--list')) {
  const configs = fs.readdirSync(CONFIGS_DIR).filter(f => f.endsWith('.json') && f !== BASE_CONFIG);
  console.log('\nAvailable verticals:\n');
  configs.forEach(c => console.log(`  • ${slugFromFilename(c)}`));
  console.log('');
  process.exit(0);
}

console.log('\n🔨 Building LLM SEO Playbook...\n');

fs.mkdirSync(DIST_DIR, { recursive: true });

if (args.length > 0) {
  // Build specific vertical(s)
  args.forEach(slug => {
    const filename = slug.endsWith('.json') ? slug : `${slug}.json`;
    if (!fs.existsSync(path.join(CONFIGS_DIR, filename))) {
      console.error(`  ✗  Config not found: ${filename}`);
    } else {
      buildVertical(filename);
    }
  });
} else {
  // Build all verticals
  const configs = fs.readdirSync(CONFIGS_DIR).filter(f => f.endsWith('.json') && f !== BASE_CONFIG);
  configs.forEach(buildVertical);
}

console.log('\n✅ Done. Output in /dist\n');
