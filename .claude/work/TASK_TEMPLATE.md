# Micro-task template

Copy one block per task into PLAN.md. The whole block is pasted into the
agent's prompt, so it must make sense to someone who has seen nothing else.

```yaml
id: B3                       # wave letter + number
title: Add POST /api/orders handler
agent: backend-dev           # exactly one owner
wave: B
after: [A1]                  # task ids that must be done first
owns:                        # ONLY files this task may create/edit; exclusive within the wave
  - src/api/orders/create.ts
  - src/api/orders/create.schema.ts
reads:                       # context the agent should read first
  - src/domain/order.ts      # contract from A1
  - src/api/users/create.ts  # pattern to copy
contract: |
  POST /api/orders
  body: { items: {sku: string, qty: int>=1}[] }   (1..50 items)
  201 -> Order (see src/domain/order.ts)
  400 -> { error: "validation", details: [...] }
  401 if no session
acceptance:
  - Rejects empty items array and qty < 1 with 400
  - Uses priceOrder() from src/domain/pricing.ts; no pricing logic in the handler
  - Persists via OrderRepo.insert in one transaction
  - `npm run typecheck` passes
verify: npm run typecheck && npx vitest run src/api/orders
notes: Follow the error-response helper used in src/api/users/create.ts.
```

## Sizing checklist
- [ ] One agent, 1-3 files, no follow-up questions needed
- [ ] Acceptance criteria checkable by the reviewer without asking the lead
- [ ] `owns:` does not overlap any other task in the same wave
- [ ] Every contract it codes against already exists (written or in code)
