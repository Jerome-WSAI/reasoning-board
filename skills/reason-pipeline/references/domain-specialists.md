# Domain specialists

Call a specialist **only** when the topic clearly touches that domain. Skip untouched domains.

| Domain | Call when… | Ask them… |
|--------|------------|-----------|
| UX | User journeys, usability, clarity of interface, accessibility | What would confuse a first-time user? What is the simplest interaction that still works? |
| Backend | APIs, data integrity, reliability, auth boundaries, performance | What breaks under load or bad input? What must be true for data to stay correct? |
| Frontend | Client state, rendering, responsiveness, component boundaries | What belongs on the client vs server? What fails offline or on slow networks? |
| Product | Scope, prioritization, user value, sequencing | What is the smallest useful slice? What should wait? |
| Security | Trust boundaries, secrets, authz, abuse cases | How would an attacker misuse this? What must never leak? |
| Data | Schemas, analytics truth, retention | What is the source of truth? What would make metrics lie? |

## Isolation

Specialists:

- Receive INTENT, SUCCESS, LIMITS, and a domain question list
- Do **not** read other specialists’ drafts before synthesis
- Return structured claims (id, text, confidence, assumptions)
- Do not write the CEO brief

## Output shape

```text
DOMAIN: <name>
CLAIMS:
- id: …
  text: …
  confidence: high|medium|low
  assumptions: …
OPEN_RISKS:
- …
```
