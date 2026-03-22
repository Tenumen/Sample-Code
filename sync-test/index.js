/**
 * Claude Code Sync Test Project
 * Used to verify code synchronization across multiple devices.
 */

const os = require('os');
const fs = require('fs');
const path = require('path');

const SYNC_LOG = path.join(__dirname, 'sync-log.json');

function getDeviceInfo() {
  return {
    hostname: os.hostname(),
    platform: os.platform(),
    arch: os.arch(),
    timestamp: new Date().toISOString(),
  };
}

function loadLog() {
  if (!fs.existsSync(SYNC_LOG)) return [];
  return JSON.parse(fs.readFileSync(SYNC_LOG, 'utf8'));
}

function saveLog(entries) {
  fs.writeFileSync(SYNC_LOG, JSON.stringify(entries, null, 2));
}

function logSync() {
  const device = getDeviceInfo();
  const entries = loadLog();
  entries.push(device);
  saveLog(entries);
  console.log(`Sync recorded from: ${device.hostname} (${device.platform}/${device.arch}) at ${device.timestamp}`);
  console.log(`Total sync entries: ${entries.length}`);
}

function showHistory() {
  const entries = loadLog();
  if (entries.length === 0) {
    console.log('No sync history found.');
    return;
  }
  console.log('\n--- Sync History ---');
  entries.forEach((e, i) => {
    console.log(`[${i + 1}] ${e.hostname} | ${e.platform}/${e.arch} | ${e.timestamp}`);
  });
}

const cmd = process.argv[2];
if (cmd === 'history') {
  showHistory();
} else {
  logSync();
}
