---
name: reason
description: Run the Reasoning Board pipeline and return a CEO-ready brief (plain language, no code by default).
argument-hint: "<decision or question>"
---

Run the Reasoning Board pipeline on the user argument and any attached context.

## Instructions for you (the agent)

1. Load and follow the `reason-pipeline` skill end-to-end.
2. Discover available MCP / skills for web research and advanced reasoning; use them when facts are needed. Do not invent tool results.
3. Detect touched domains (UX, backend, frontend, product, security, data). Consult matching specialist agents in parallel only for touched domains.
4. Enforce done-checks: if a role is incomplete, use `NOT_DONE` and repair before continuing.
5. Produce the final user-visible answer via the `ceo-brief` skill.
6. **Do not** put implementation code in the chat unless the user explicitly asks for code after the brief.
7. Never include personal data, secrets, or absolute personal machine paths.

User ask:

$ARGUMENTS
