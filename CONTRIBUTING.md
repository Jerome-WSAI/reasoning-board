# Contributing

Thanks for helping keep Reasoning Board useful and safe for everyone.

## Ground rules

1. **English only** in all public-facing files (docs, skills, agents, commands, CI messages).
2. **No personal information** — no real names, emails, phone numbers, home paths, private URLs, company-internal secrets, or machine-specific absolute paths.
3. **No secrets** — use placeholders like `<API_KEY>` and document required env vars without values.
4. **Portable paths** — prefer relative paths or documented placeholders (`${CLAUDE_PLUGIN_ROOT}`, `$PLUGIN_ROOT`).
5. **CEO-ready default** — user-facing reasoning output stays in plain language; code belongs in the repo or behind an explicit user request, not as the default chat dump.

## Pull request checklist

Before opening a PR, ensure:

- [ ] `plugin.json` files remain valid JSON with required `name`
- [ ] Skills/agents/commands keep required frontmatter (`name`, `description`)
- [ ] CI passes on your branch (required checks)
- [ ] No PII or secret-looking strings
- [ ] README / CHANGELOG updated when behavior changes

## Development flow

1. Fork or branch from `main`
2. Make a focused change
3. Run local checks:
   - `node .github/scripts/validate-plugin.js`
   - `node .github/scripts/check-public-ready.js`
4. Open a PR — automated gates must pass before merge

## Code of conduct

Be respectful. This project is intended for public use; treat every contribution as visible to strangers.
