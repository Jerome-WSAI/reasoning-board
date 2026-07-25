# Testing Reasoning Board

Three layers. Run them in order.

## 1. Static gates (fast, no model)

From the repository root:

```bash
node .github/scripts/validate-plugin.js
node .github/scripts/check-public-ready.js
```

Expected: both print `PASSED`.

These also run on every push and pull request via GitHub Actions (`Public Ready`).

## 2. Live smoke via Cursor Agent CLI

Requires Cursor Agent authentication and network.

```bash
cd /path/to/reasoning-board

agent --mode ask --trust -p --output-format text \
  "Read skills/ceo-brief/SKILL.md and skills/reason-pipeline/SKILL.md. Then answer ONLY with a CEO brief for: Should a new open-source CLI ship website-first or CLI-first? No code."
```

Pass criteria:

- Output contains the CEO brief sections (`WHAT WE UNDERSTOOD`, `OPTIONS CONSIDERED`, `RECOMMENDATION`, `EVIDENCE SNAPSHOT`, `NEXT MOVE`, `NOT VERIFIED`)
- No implementation code
- A recommendation with “why this / why not the other”

Windows PowerShell example:

```powershell
Set-Location <repo-root>
agent --mode ask --trust -p --output-format text "Read skills/ceo-brief/SKILL.md and skills/reason-pipeline/SKILL.md. Then answer ONLY with a CEO brief for: Should a new open-source CLI ship website-first or CLI-first? No code."
```

## 3. Interactive UI test (Cursor)

1. Ensure the plugin is available under `~/.cursor/plugins/local/reasoning-board` (clone or junction to this repo).
2. Reload the Cursor window.
3. In chat, run:

```text
/reason Should we prioritize X or Y for launch? CEO brief only, no code.
```

If `/reason` is not listed yet, paste the same ask and say: “Follow the reason-pipeline skill from the Reasoning Board plugin.”

## 4. Optional: Claude Code plugin-dir

```bash
claude --plugin-dir /path/to/reasoning-board -p "/reason <ask>"
```

Requires a valid Claude Code login. If OAuth is expired, use layer 2 instead.

## Suggested fixture asks

Neutral prompts (no personal data):

1. Website-first vs CLI-first for a new open-source tool  
2. Build a thin API now vs delay API until three paying users  
3. Monorepo vs two repos for a small team shipping a CLI + docs site  

## What “good” looks like

| Check | Good |
|-------|------|
| Voice | CTO briefing a CEO |
| Structure | All CEO brief sections present |
| Evidence | Retained vs discarded claims listed |
| Domains | Specialists only when touched |
| Safety | No secrets, no absolute personal paths, no code dump by default |
