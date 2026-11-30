# GreenProof

- Kind: feed post and the main Featured link
- Status: draft
- Link: https://aseknown.github.io/#greenproof
- Pre-launch. Not accepting payments. Do not say “live”, “customers”, or “certified climate product”.

## Post

GreenProof is a platform I am building for verified nature-impact records. It is in development and pre-launch. It does not accept payments.

The loop is ordinary to describe and strict to store. A contributor submits evidence of planting and of later care. A reviewer approves it under written rules. A company gets a report of what was funded, how it was checked, and where the limits are.

I am the founder and the lead engineer. I design the backend, the data model and the verification rules.

Four decisions I will not blur later:

- Evidence first. Contribution type, measured quantity and quality stay separate. A later survival check is follow-up care, not a second planted tree.
- The points ledger is append-only. GreenProof Points are bound to an account and are not transferable. A correction is a new entry with a reason, never a silent edit.
- I audited my own code before any public launch: authorization, the payment flow and certificate integrity. Findings and the remediation plan are recorded.
- I compared a service-only model, a points-only model and a token model. I chose points-only, with stop conditions that can be measured. A counsel-review package is prepared for a pilot in Belgium and the Netherlands.

Stack: TypeScript, NestJS, PostgreSQL, Prisma, Next.js, Docker.

Case study: https://aseknown.github.io/#greenproof
