# Greenbank, current role

- Kind: feed post, a few days after `01-leaving-nobka.md`
- Also paste the bullets into Experience. The full field text is in `00-profile.md`.
- Status: draft
- There is no public product URL. Do not invent one.

## Post

Since June 2026 I have been a backend engineer at Greenbank.

The product is a modular CRM for customer service, workforce management and business reporting. I own the API, tenant isolation and authorization.

The rule I work to is small. If one step fails, the database must not keep a half-finished write. The API is Python, Django and Django REST Framework. Handlers are CQRS-style, and the transactions are explicit.

Each organisation can reach only its own data. That shows up in onboarding, membership, SSO, and in role- and policy-based checks on both the API and the command handlers.

Private attachments, SLA reports and large activity exports sit on the same rule. So do the tests. I test permissions, tenant boundaries and failure paths. The happy path is not the test suite.

Stack: Python, Django, Django REST Framework, PostgreSQL.
