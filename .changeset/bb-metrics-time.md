---
"@aws-cdk-blocks/bb-metrics": minor
---

Add `time(name, fn, options?)` to `Metrics` and `MetricsEmitter`. Runs `fn`, emits its wall-clock duration in milliseconds under `name` with unit `Milliseconds`, and returns `fn`'s result. The duration is emitted even when `fn` throws or rejects, and the error is rethrown unchanged. Works for both sync and async functions. `options` accepts the same `dimensions` as `emit()`.
