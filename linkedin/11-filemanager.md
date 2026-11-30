# File manager on an encrypted serial port

- Kind: feed post
- Status: draft
- Do not publish the command bytes, key-handling steps, or the wire format.

## Post

Some of the NOBKA software never had a browser.

I built a desktop file manager in C# that talks to a device over an encrypted serial port. Copy a file to Windows, write a file back, see the directories the device actually has.

The work under the window:

- Commands such as copy, encrypt and delete, designed alongside the VHDL work on the device.
- Parsing the serial output into directories and files.
- Reading and writing at byte level, because a file is not a convenient API response here.
- Compression and key burning as product features, not as an afterthought.
- The use cases first, then a UI with the hotkeys a file manager needs if someone is going to live in it.

The lesson I still use: when the other side is a device, your loading spinner is a lie unless you know which bytes you are waiting for.

C#, serial communication, a real file manager.
