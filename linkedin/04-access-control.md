# Authentication and authorization

- Kind: feed post
- Status: draft
- Do not describe bypasses, tokens, or internal policy names.

## Post

Logging in and being allowed to do a thing are different problems. I keep them apart.

Authentication answers who you are. On the systems I work on, that includes SSO. Authorization answers what this person may do to this record, in this organisation.

A role is not the whole answer. Some checks are role-based. Some are policy. Some are the object itself: this attachment, this export, this membership. Least privilege means the handler asks again at the resource, not only at the menu.

I put those checks in one place, on the API and on the command handlers, so a new screen cannot invent a softer rule.

The tests I care about are the forbidden ones. Wrong role. Right role, wrong tenant. Right tenant, wrong object. A suite that only walks the allowed path will ship the hole.

This is the access-control work behind the Greenbank CRM, and it is the same muscle I used earlier on device permissions, parking roles and messenger key changes.
