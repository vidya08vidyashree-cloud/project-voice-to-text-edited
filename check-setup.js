#!/usr/bin/env node

/**
 * System Setup Verification Script
 * Checks if the project is properly set up for all systems
 * 
 * Usage: node check-setup.js
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('╔════════════════════════════════════════════════════════════╗');
console.log('║      Voice Recording App - System Setup Verification       ║');
console.log('╚════════════════════════════════════════════════════════════╝\n');

let allOk = true;

// 1. Check Node.js version
console.log('📋 Checking Node.js version...');
try {
  const nodeVersion = execSync('node --version', { encoding: 'utf-8' }).trim();
  const version = nodeVersion.replace('v', '').split('.')[0] + '.' + nodeVersion.split('.')[1];
  const majorMinor = parseFloat(version);

  if (majorMinor >= 20.19 || majorMinor >= 22.12) {
    console.log(`   ✅ Node.js ${nodeVersion} (meets requirement 20.19+ or 22.12+)\n`);
  } else {
    console.log(`   ❌ Node.js ${nodeVersion} (needs 20.19+ or 22.12+)\n`);
    console.log('   FIX: Download from https://nodejs.org/ and install\n');
    allOk = false;
  }
} catch (error) {
  console.log('   ❌ Node.js not found\n');
  console.log('   FIX: Download and install from https://nodejs.org/\n');
  allOk = false;
}

// 2. Check npm
console.log('📋 Checking npm...');
try {
  const npmVersion = execSync('npm --version', { encoding: 'utf-8' }).trim();
  console.log(`   ✅ npm ${npmVersion}\n`);
} catch (error) {
  console.log('   ❌ npm not found\n');
  allOk = false;
}

// 3. Check if node_modules exists
console.log('📋 Checking dependencies...');
if (fs.existsSync('./node_modules')) {
  console.log('   ✅ node_modules found\n');
} else {
  console.log('   ❌ node_modules not found\n');
  console.log('   FIX: Run: npm install\n');
  allOk = false;
}

// 4. Check package.json
console.log('📋 Checking package.json...');
if (fs.existsSync('./package.json')) {
  console.log('   ✅ package.json found\n');
} else {
  console.log('   ❌ package.json not found\n');
  allOk = false;
}

// 5. Check required files
console.log('📋 Checking project files...');
const requiredFiles = [
  './src/App.jsx',
  './src/main.jsx',
  './src/App.css',
  './src/services/AudioCaptureService.js',
  './src/services/DeepgramService.js',
  './src/services/SystemCompatibilityChecker.js',
  './index.html',
  './vite.config.js',
];

requiredFiles.forEach((file) => {
  if (fs.existsSync(file)) {
    console.log(`   ✅ ${file}`);
  } else {
    console.log(`   ❌ ${file} - MISSING`);
    allOk = false;
  }
});
console.log();

// 6. Check for .gitignore (optional but good)
console.log('📋 Checking optional files...');
if (fs.existsSync('./.gitignore')) {
  console.log('   ✅ .gitignore found\n');
} else {
  console.log('   ⚠️  .gitignore not found (optional)\n');
}

// 7. Detect OS
console.log('📋 Detecting operating system...');
const os = process.platform;
let osName = 'Unknown';
if (os === 'win32') osName = 'Windows';
if (os === 'darwin') osName = 'macOS';
if (os === 'linux') osName = 'Linux';

console.log(`   🖥️  Operating System: ${osName}\n`);

// 8. Platform-specific notes
console.log('📝 Platform-Specific Notes:\n');

if (osName === 'Windows') {
  console.log('   Windows Setup:');
  console.log('   1. Make sure microphone is plugged in');
  console.log('   2. Settings → Privacy & Security → Microphone → Allow');
  console.log('   3. Restart your browser after permission change\n');
} else if (osName === 'macOS') {
  console.log('   macOS Setup:');
  console.log('   1. System Preferences → Security & Privacy → Microphone');
  console.log('   2. Allow your browser to access microphone');
  console.log('   3. Restart browser and reload page\n');
} else if (osName === 'Linux') {
  console.log('   Linux Setup:');
  console.log('   1. Install PulseAudio: sudo apt-get install pulseaudio');
  console.log('   2. Check microphone: pactl list sources short');
  console.log('   3. Adjust levels: pavucontrol\n');
}

// Summary
console.log('╔════════════════════════════════════════════════════════════╗');
if (allOk) {
  console.log('║                    ✅ ALL CHECKS PASSED                    ║');
  console.log('║                                                            ║');
  console.log('║  You can now start the development server:                ║');
  console.log('║                                                            ║');
  console.log('║                      npm run dev                           ║');
  console.log('║                                                            ║');
  console.log('║  Then open: http://localhost:5173                         ║');
} else {
  console.log('║                   ❌ SETUP INCOMPLETE                      ║');
  console.log('║                                                            ║');
  console.log('║  Please fix the issues above before continuing.           ║');
  console.log('║                                                            ║');
  console.log('║  For help, see: CROSS_PLATFORM_GUIDE.md                   ║');
}
console.log('╚════════════════════════════════════════════════════════════╝\n');

process.exit(allOk ? 0 : 1);
