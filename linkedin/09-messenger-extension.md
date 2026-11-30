# Messenger Chrome extension

- Kind: feed post
- Status: draft
- Say end-to-end encryption was a requirement. Do not describe the crypto, key format, or how validation could be skipped.

## Post

I built the frontend of a messenger as a Chrome extension.

NOBKA needed a browser messenger with end-to-end encryption in the requirements. I designed the UI and UX, then implemented it with TypeScript, React and Chrome Extension Manifest V3.

The part that is easy to underbuild is the key. When a user’s key changes, the client does not get to shrug. I worked on the SDK flows that validate that change, and the related actions, through backend APIs.

Manifest V3 changes how an extension is allowed to live. The UI still had to feel like a messenger: a conversation, not a settings page that happens to send text.

TypeScript, React, Chrome Extension Manifest V3.
