# SPARK parking workflows

- Kind: feed post
- Status: draft
- Your public part is privileges, use cases and UX, not the MQTT broker setup. Do not add broker config.

## Post

SPARK was a NOBKA product for parking lots used by an organisation or a department. The transport was MQTT. My work started before the screens.

I grouped user privileges and wrote the use cases for each kind of user. A guard, a department admin and a person who only needs a report are not the same product.

I drew the application lifecycle in Microsoft Visio so those roles had an order of operations, not a pile of buttons.

Then I designed the UX from the permission set. If the user cannot do the action, the interface does not offer it and apologise later.

This is the same habit I use now on tenant-aware APIs. Decide who may act, then build the path. The diagram was Visio then. The check is authorization code now.
