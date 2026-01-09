# Web Browser Skill

A minimal CDP-based browser automation skill for AI agents. Uses Chrome DevTools Protocol to interact with web pages—clicking, navigating, evaluating JavaScript, and taking screenshots.

## Key Features

- **Safe by design**: Uses Chrome for Testing (bundled with Puppeteer), completely separate from your system Chrome
- **Profile sync**: Optionally copy your Chrome cookies/logins with `--profile`
- **Interactive picker**: Let the user click elements for the agent to interact with

## Setup

```bash
cd web-browser
npm install
```

This installs Puppeteer, which downloads Chrome for Testing to `~/.cache/puppeteer/chrome/`.

## Usage

```bash
# Start the debugging browser
./scripts/start.js              # Fresh profile
./scripts/start.js --profile    # Copy your Chrome cookies/logins

# Navigate
./scripts/nav.js https://example.com
./scripts/nav.js https://example.com --new   # New tab

# Evaluate JavaScript
./scripts/eval.js 'document.title'
./scripts/eval.js 'document.querySelectorAll("a").length'

# Take a screenshot
./scripts/screenshot.js

# Interactive element picker
./scripts/pick.js "Click the login button"
```

## How It Works

1. `start.js` launches Chrome for Testing on port 9222 with remote debugging
2. Other scripts connect via CDP to control the browser
3. The browser uses its own profile at `~/.cache/amp-browser` (never touches your real Chrome data)

## Installing as an Agent Skill

Copy to your skills directory:

```bash
cp -r web-browser ~/.agents/skills/
```

Then agents with skill loading capabilities can use it automatically.
