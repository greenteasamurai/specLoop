#!/usr/bin/env node

import { existsSync, mkdirSync, copyFileSync, readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const TEMPLATES_DIR = join(__dirname, '..', 'templates');
const PACKAGE_JSON = join(__dirname, '..', 'package.json');

const COLORS = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  red: '\x1b[31m',
};

function log(message, color = 'reset') {
  console.log(`${COLORS[color]}${message}${COLORS.reset}`);
}

function logSuccess(message) {
  log(`✓ ${message}`, 'green');
}

function logInfo(message) {
  log(`→ ${message}`, 'cyan');
}

function logWarning(message) {
  log(`⚠ ${message}`, 'yellow');
}

function logError(message) {
  log(`✗ ${message}`, 'red');
}

function showVersion() {
  const pkg = JSON.parse(readFileSync(PACKAGE_JSON, 'utf-8'));
  console.log(`spec-loop v${pkg.version}`);
}

function showHelp() {
  console.log(`
${COLORS.bright}spec-loop${COLORS.reset} - The Spec-Loop Method for AI-assisted development

${COLORS.bright}USAGE${COLORS.reset}
  npx spec-loop <command> [options]

${COLORS.bright}COMMANDS${COLORS.reset}
  init          Initialize Spec-Loop in current directory
  init --force  Overwrite existing files
  help          Show this help message
  version       Show version number

${COLORS.bright}WHAT IT CREATES${COLORS.reset}
  CLAUDE.md                    Agent instructions with Spec-Loop methodology
  .claude/commands/spec.md     Spec phase slash commands
  .claude/commands/loop.md     Loop phase slash commands
  .claude/settings.json        Hook configuration
  .claude/hooks/check-spec.js  Enforces spec-before-code rule

${COLORS.bright}EXAMPLES${COLORS.reset}
  npx spec-loop init           # Set up in current project
  npx spec-loop help           # Show help

${COLORS.bright}LEARN MORE${COLORS.reset}
  https://github.com/greenteasamurai/spec-loop
`);
}

function copyTemplate(templateName, destPath, force = false) {
  const sourcePath = join(TEMPLATES_DIR, templateName);

  if (!existsSync(sourcePath)) {
    logError(`Template not found: ${templateName}`);
    return false;
  }

  if (existsSync(destPath) && !force) {
    logWarning(`Skipping ${destPath} (already exists, use --force to overwrite)`);
    return false;
  }

  // Ensure directory exists
  const destDir = dirname(destPath);
  if (!existsSync(destDir)) {
    mkdirSync(destDir, { recursive: true });
  }

  try {
    copyFileSync(sourcePath, destPath);
    logSuccess(`Created ${destPath}`);
    return true;
  } catch (err) {
    logError(`Failed to create ${destPath}: ${err.message}`);
    return false;
  }
}

function init(force = false) {
  const cwd = process.cwd();

  log('\n📦 Initializing Spec-Loop Method\n', 'bright');

  // Copy CLAUDE.md
  copyTemplate('CLAUDE.md', join(cwd, 'CLAUDE.md'), force);

  // Copy slash commands
  copyTemplate('.claude/commands/spec.md', join(cwd, '.claude', 'commands', 'spec.md'), force);
  copyTemplate('.claude/commands/loop.md', join(cwd, '.claude', 'commands', 'loop.md'), force);

  // Copy settings and hooks
  copyTemplate('.claude/settings.json', join(cwd, '.claude', 'settings.json'), force);
  copyTemplate('.claude/hooks/check-spec.js', join(cwd, '.claude', 'hooks', 'check-spec.js'), force);

  console.log('');
  log('🎉 Spec-Loop initialized!', 'green');
  console.log('');
  log('Next steps:', 'bright');
  logInfo('1. Review CLAUDE.md and customize for your project');
  logInfo('2. Start Claude Code in this directory');
  logInfo('3. Use /spec or /loop commands to begin');
  console.log('');
  log('Documentation: https://github.com/greenteasamurai/spec-loop', 'cyan');
  console.log('');
}

// Parse arguments
const args = process.argv.slice(2);
const command = args[0];
const force = args.includes('--force') || args.includes('-f');

switch (command) {
  case 'init':
    init(force);
    break;
  case 'version':
  case '--version':
  case '-v':
    showVersion();
    break;
  case 'help':
  case '--help':
  case '-h':
  case undefined:
    showHelp();
    break;
  default:
    logError(`Unknown command: ${command}`);
    showHelp();
    process.exit(1);
}
