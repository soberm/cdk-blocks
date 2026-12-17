---
"@aws-cdk-blocks/bb-agent": patch
"aws-cdk-blocks": patch
---

`Agent.listConversations(userId)` now accepts an optional second argument `{ limit? }`. With a `limit`, it returns the `limit` most recently updated conversations (the list is already newest-first). Without it, behaviour is unchanged. A non-integer `limit` throws `AgentErrors.InvalidUsage`; `0` or a negative value returns an empty array.
