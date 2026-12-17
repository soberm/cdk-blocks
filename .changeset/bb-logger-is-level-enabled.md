---
"@aws-cdk-blocks/bb-logger": minor
"aws-cdk-blocks": minor
---

Logger: add `isLevelEnabled(level)` to `Logger`, `ChildLogger`, and `ChildLoggerImpl`. Returns `true` when messages at that level will be emitted (at or above the configured minimum) and `false` when they would be silently dropped. A child logger answers with its parent's configured level.
