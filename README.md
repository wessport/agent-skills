# agent-skills

Agent Skills for extending AI agent capabilities, following the [Open Agent Standard](https://agentskills.io/).

I plan to put some of the non-work specific skills I use here.

## What are Agent Skills?

Skills are portable, version-controlled packages that teach AI agents how to complete specialized tasks reliably. They provide agents with procedural knowledge and context loaded on demand.

## Available Skills

| Skill | Description |
|-------|-------------|
| [web-browser](web-browser/) | Interact with web pages via Chrome DevTools Protocol (CDP) |

### Skills with Setup Requirements

**web-browser**: Requires one-time setup to install Chrome for Testing:
```bash
cd web-browser && npm install
```
This downloads a separate browser binary that won't interfere with your normal Chrome.

See [docs/skills-catalog.md](docs/skills-catalog.md) for detailed documentation.

## Usage

Skills in this repository can be loaded by compatible AI agents (Amp, Claude Code, etc.) to extend their capabilities.

## Contributing

Add new skills by creating a directory with a `SKILL.md` file following the Open Agent Standard.
