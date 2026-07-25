# Reasoning Board

A Cursor / Claude Code plugin that runs a **structured reasoning pipeline**: clarify the ask, gather evidence (including web research when available), consult domain specialists only when relevant, verify claims, and return a **CEO-ready brief** — in plain language, with trade-offs explained. Code is not the default deliverable.

## Why this exists

A single mega-prompt mixes exploration with self-grading. Reasoning Board separates roles:

1. **Plan** — intent, success criteria, limits, which lenses to run  
2. **Read in parallel** — isolated angles (literal, intent, outcome, constraints, next step)  
3. **Research** — use available MCP / web tools when facts are needed  
4. **Domain specialists** — UX, backend, frontend, product, security — only if the topic touches them  
5. **Verify** — every claim gets a status (confirmed / partial / contested / rejected)  
6. **Synthesize** — one shared conclusion; disagreements stay visible  
7. **CEO brief** — why this option, why not the alternative, what it unlocks next  

Shared state uses six plain boxes: **WORDS · INTENT · SUCCESS · LIMITS · ACTIONS · EVIDENCE**.

## Install

### Cursor (local plugin)

```bash
git clone https://github.com/OWNER/reasoning-board.git ~/.cursor/plugins/local/reasoning-board
```

Reload the IDE window so skills and commands are picked up.

### Claude Code

```bash
claude --plugin-dir /path/to/reasoning-board
```

Or add the marketplace entry once published.

Replace `OWNER` with the GitHub organization or user that hosts this repository.

## Testing

See [docs/TESTING.md](docs/TESTING.md) for static gates, CLI smoke, and interactive checks.

## Usage

```text
/reason <your question or decision>
```

Optional: attach context files. The agent will follow the pipeline and answer with a brief suitable for an executive conversation — not a code dump.

Entry skill: `reason-pipeline`. Brief format: `ceo-brief`.

If you already use a mental-model router (for example first-principles or pre-mortem), the pipeline may invoke it when the framing is unclear.

## What you get

A short executive brief that covers:

- What we understood you want  
- Options considered  
- Recommended choice and why  
- Why not the runner-up  
- Risks and open questions  
- Next concrete move  
- What was not verified  

## Requirements

- Cursor or Claude Code with plugin support  
- Optional: web-research MCP tools already configured in your environment (Parallel, Tavily, Firecrawl, etc.). The plugin **does not** bundle API keys and will use whatever is available.  

## Repository guarantees

This project is meant to be **public**. Every push and pull request runs automated checks for:

- Valid plugin manifests  
- Required skill/agent/command frontmatter  
- Secret-looking strings  
- Personal-data / absolute-path patterns  
- Markdown link/hygiene basics  

See `.github/workflows/public-ready.yml`.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). English only. No personal information. No secrets.

## Security

See [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) — Reasoning Board Contributors

## Disclaimer

Mental-model and multi-agent scaffolds improve structure; they do not guarantee correctness. Always apply human judgment on high-stakes decisions.
