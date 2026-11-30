# CRM, transactions and tenants

- Kind: feed post. Technical follow-up to `02-greenbank.md`, not another “I joined” announcement.
- Status: draft
- Stay at this level. Do not name internal endpoints, schemas or customer data.

## Post

A CRM write is rarely one row.

Customer-service work, workforce changes and a report that has to agree with both of them will touch several tables. If the third write fails and the first two stay, support will trust a state the business never approved.

On the Greenbank CRM I treat that as the design constraint. REST handlers in Django and Django REST Framework run the change as one explicit transaction. A failed step rolls back. There is no “we will clean it up in a job” for the primary write.

Tenant isolation sits next to that. Onboarding and membership decide which organisation a user belongs to, and queries do not get a second chance to leak across that line.

The same boundary covers private attachments and activity exports. An export over a large date range is still the organisation’s data, and it still has to finish or fail as a whole.

I test the failure, the wrong tenant and the missing permission. A test that only saves a valid form is not a test of this system.

Python, Django, Django REST Framework, PostgreSQL.
