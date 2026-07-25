---
name: ceo-brief
description: >
  Formats Reasoning Board outcomes as a plain-language CTO-to-CEO brief: options,
  recommendation, why not the alternative, risks, next move, and validation of each
  retained contribution. Use after reason-pipeline synthesis or when the user asks
  for an executive plan without code.
---

# CEO Brief

## Voice

Write like a CTO speaking to a CEO: short sentences, no jargon theater, no code blocks unless the user explicitly asked for implementation detail.

## Required sections

```text
WHAT WE UNDERSTOOD
- Intent:
- Success looks like:
- Limits:

OPTIONS CONSIDERED
1. …
2. …

RECOMMENDATION
- Choice:
- Why this one:
- Why not the runner-up:
- What this unlocks:

EVIDENCE SNAPSHOT
- Retained claims (claim → status → source):
- Discarded claims (claim → reason):

OPEN QUESTIONS / RISKS
- …

NEXT MOVE
- One concrete next step:

NOT VERIFIED
- …
```

## Quality bar

- Every retained specialist or lens contribution appears under retained or discarded.
- Recommendation cites at least one confirmed or partial evidence item.
- No absolute personal paths, no secrets, no name-dropping private individuals.
- If research was unavailable, say so under NOT VERIFIED.
