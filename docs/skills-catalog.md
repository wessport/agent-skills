# Skills Catalog

Catalog of available Agent Skills.

## Browser Automation

### web-browser

**Location**: `web-browser/`

**Description**: Interact with web pages via Chrome DevTools Protocol (CDP). Uses Chrome for Testing (bundled with Puppeteer) - a separate browser binary that will NOT interfere with your normal Chrome windows.

**Key Features**:
- Start debugging browser on port 9222 (reuses existing session if running)
- Navigate tabs, evaluate JavaScript, take screenshots
- Interactive element picker for identifying page elements
- Optional `--profile` flag to copy cookies/logins from your Chrome

**Example Use Cases**:
- Scrape data from authenticated web pages
- Automate form filling and navigation
- Debug web UI issues interactively
- Take screenshots of web pages

**Setup**: Run `npm install` in the skill directory to download Chrome for Testing.

---

## Adding New Skills

1. Create a directory matching the skill name
2. Add a `SKILL.md` file following the [Open Agent Standard](https://agentskills.io/specification)
3. Update this catalog with the new skill entry
