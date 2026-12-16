---
'@aws-cdk-blocks/core': patch
---

`getSdkIdentifiers()` and `getAllSdkIdentifiers()` now return shallow copies of the registry entries, so mutating a returned object no longer changes what later callers see. Added `packages/core/src/common/sdk-registry.test.ts` with full coverage.
