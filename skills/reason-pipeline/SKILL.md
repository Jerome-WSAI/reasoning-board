---
name: reason-pipeline
description: >
  Runs the Reasoning Board multi-role pipeline (plan, parallel lenses, optional
  web research via available MCP tools, domain specialists when relevant, verify,
  synthesize, CEO brief). Use when the user invokes /reason, asks for a structured
  decision brief, wants advanced reasoning with evidence, or needs a plain-language
  plan that validates each contributed claim without dumping code.
---

# Reason Pipeline

## Goal

Turn an ambiguous ask into a **defensible decision brief**: what was understood, what options exist, which one wins and why, what was rejected, what remains open. Default voice: a CTO briefing a CEO — clear, non-jargony, no code unless the user explicitly asks for implementation.

## Shared state (six boxes)

Maintain one shared object. Roles write only their boxes:

| Box | Meaning | Writer |
|-----|---------|--------|
| WORDS | What the message literally says | Literal lens |
| INTENT | Why they called / what they want | Planner |
| SUCCESS | Observable “done” | Planner |
| LIMITS | Must / must-not | Constraints lens / Planner |
| ACTIONS | What was or will be done | Executor (only if requested) |
| EVIDENCE | Per-claim status: confirmed / partial / contested / rejected | Verifier |

Rules: WORDS and EVIDENCE are append-only. Parallel lenses must not read each other’s drafts — only plan + WORDS + LIMITS.

If a human cannot reconstruct the conclusion from this object alone, the run failed.

## Done-check rule

Before any role replies, every item in its “before you answer” list must be true. Otherwise reply only:

```text
NOT_DONE: <missing check> — <what is needed>
```

## Procedure

### 0. Lateral guards (always)

- **Interference:** Is a passive rule diverting from the best path? If yes, name it and propose the lighter path. If no, note “No interference.”
- **Challenge known:** List ≥2 concrete alternatives; contradict the obvious path only with a precise defect + alternative. Validate an idea only if better, feasible now, and you state what you cut.

### 1. Plan

Produce INTENT, SUCCESS, LIMITS, and a list of lenses (one-sentence charter each). Include at least one counter-argument / risk lens. Optionally route through a mental-model router skill if framing is unclear.

Load `references/workflow-contracts.md` for role contracts.

### 2. Parallel lenses

Run in parallel (isolated): literal, intent, outcome, constraints, next-step. Each emits structured claims (id, text, source, confidence).

### 3. Research (when facts are needed)

Discover available MCP / skills for **web research** and **advanced reasoning**. Prefer tools already connected; do not invent capabilities or hardcode vendor lock-in. Record findings as WORDS / claim sources. Prefer primary sources.

### 4. Domain specialists (on demand)

Detect domains touched (UX, backend, frontend, product, security, data). For each touched domain, consult the matching specialist agent. Specialists answer only their domain questions; they do not author the final brief.

### 5. Verify

For every claim: grounded? supported? within LIMITS? strongest counter considered? Stamp EVIDENCE: confirmed / partial / contested / rejected. Soft-pass (“seems true”) is rejected.

### 6. Synthesize

One shared conclusion from surviving evidence. Surface disagreements; do not silently average. Every important sentence cites evidence.

### 7. CEO brief (default output)

Use skill `ceo-brief`. Validate every retained agent contribution in the brief (or explain why discarded).

### 8. Act

Do **not** implement or dump code unless the user explicitly requests execution after the brief. If execution is requested, record ACTIONS and re-enter verify.

### 9. Proof loop exit

Exit only when: every final claim maps to confirmed/partial evidence; no contradiction with stronger evidence; LIMITS honored; at least one counter-position engaged; each accepted contribution appears as retained+evidence or discarded+reason.

## Anti-patterns

- Single mega-prompt that self-grades  
- Specialist reading another specialist’s draft before synthesis  
- Inventing sources when research finds nothing (record “not found”)  
- Absolute machine paths or personal data in outputs or files  

## References

- `references/workflow-contracts.md` — role objectives and done-checks  
- `references/domain-specialists.md` — when to call which specialist  
- `references/tooling.md` — how to pick research / reasoning tools without lock-in  
