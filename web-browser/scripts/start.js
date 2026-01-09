#!/usr/bin/env node

import { spawn, execSync } from "node:child_process";
import puppeteer from "puppeteer-core";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const useProfile = process.argv[2] === "--profile";

if (process.argv[2] && process.argv[2] !== "--profile") {
  console.log("Usage: start.ts [--profile]");
  console.log("\nOptions:");
  console.log(
    "  --profile  Copy your Chrome cookies/logins to the browsing session",
  );
  console.log("\nExamples:");
  console.log("  start.ts            # Start with fresh profile");
  console.log("  start.ts --profile  # Start with your Chrome profile data");
  process.exit(1);
}

// Check if Chromium with remote debugging is already running
let alreadyRunning = false;
try {
  const browser = await puppeteer.connect({
    browserURL: "http://localhost:9222",
    defaultViewport: null,
  });
  await browser.disconnect();
  alreadyRunning = true;
} catch {
  // Not running, we need to start it
}

if (alreadyRunning) {
  console.log("✓ Chromium already running on :9222");
  process.exit(0);
}

// IMPORTANT: We use Puppeteer's bundled Chromium, NOT the system Chrome.
// This ensures we never interfere with the user's Chrome windows.
// The bundled Chromium is a completely separate browser binary.

// Find the Chrome for Testing executable bundled with puppeteer
// This is a SEPARATE binary from the user's Chrome, so it won't interfere
let chromiumPath;

// Check common locations for puppeteer's Chrome for Testing
const cacheDir = `${process.env["HOME"]}/.cache/puppeteer/chrome`;
try {
  const result = execSync(
    `find "${cacheDir}" -name "Google Chrome for Testing" -type f 2>/dev/null | head -1`,
    { encoding: "utf8" }
  ).trim();
  if (result) {
    chromiumPath = result;
  }
} catch {}

if (!chromiumPath) {
  console.error("✗ Could not find Chrome for Testing.");
  console.error("  Run: cd ~/.agents/skills/web-browser && npm install puppeteer");
  process.exit(1);
}

console.log(`Using: ${chromiumPath}`);

// Setup profile directory
execSync("mkdir -p ~/.cache/amp-browser", { stdio: "ignore" });

if (useProfile) {
  // Sync profile with rsync (much faster on subsequent runs)
  execSync(
    `rsync -a --delete "${process.env["HOME"]}/Library/Application Support/Google/Chrome/Default/" ~/.cache/amp-browser/Default/`,
    { stdio: "pipe" },
  );
}

// Start Chromium in background (detached so Node can exit)
spawn(
  chromiumPath,
  [
    "--remote-debugging-port=9222",
    `--user-data-dir=${process.env["HOME"]}/.cache/amp-browser`,
    "--no-first-run",
    "--no-default-browser-check",
  ],
  { detached: true, stdio: "ignore" },
).unref();

// Wait for Chrome to be ready by attempting to connect
let connected = false;
for (let i = 0; i < 30; i++) {
  try {
    const browser = await puppeteer.connect({
      browserURL: "http://localhost:9222",
      defaultViewport: null,
    });
    await browser.disconnect();
    connected = true;
    break;
  } catch {
    await new Promise((r) => setTimeout(r, 500));
  }
}

if (!connected) {
  console.error("✗ Failed to connect to Chrome");
  process.exit(1);
}

console.log(
  `✓ Chrome started on :9222${useProfile ? " with your profile" : ""}`,
);
