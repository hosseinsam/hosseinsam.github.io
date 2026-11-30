# AI agents orchestration

- Kind: feed post
- Status: draft
- This is architecture work on an existing backend. Do not write “we launched agents” or name a model vendor.

## Post

Adding agents to a backend that already has rules is an architecture problem before it is a prompt problem.

I have been writing that boundary for an existing system. The questions I want answered in the design, not in production surprises:

- Where does task state live, and who is allowed to change it?
- What is a handoff between agents, and what is just a function call that should stay a function call?
- If the run is a graph, which edges are allowed to write, and which may only propose?
- Which documents describe the system the agents read, and which documents are private implementation notes they must not cross?

An agent that can call a handler is still subject to the handler. Tenant checks, authorization and transactions do not move into the prompt.

I am not announcing a public product. This post is the shape of the work.
