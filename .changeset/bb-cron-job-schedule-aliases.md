---
'@aws-cdk-blocks/bb-cron-job': minor
'aws-cdk-blocks': minor
---

`CronJob` now accepts `@hourly`, `@daily`, `@weekly`, and `@monthly` as `schedule` values. Each alias is translated to its EventBridge cron equivalent before validation and deployment, so synth, the local mock, and the AWS runtime all treat an alias exactly like the cron expression it stands for (`@hourly` → `cron(0 * * * ? *)`, `@daily` → `cron(0 0 * * ? *)`, `@weekly` → `cron(0 0 ? * 1 *)`, `@monthly` → `cron(0 0 1 * ? *)`). The deployed `AWS::Scheduler::Schedule` resource always receives the translated cron expression. Unrecognised aliases such as `@yearly` still throw `CronJobErrors.InvalidSchedule`.
