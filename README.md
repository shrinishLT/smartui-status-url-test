# SmartUI status URL test (TE-40514)

Checks which commit status URL the SmartUI CLI sends when the customer passes none.

The workflow runs the released CLI (npm) and the CLI built from `LambdaTest/smartui-cli` branch `feat/TE-40514`, each in three setups:

| Step | Environment | Released CLI | Branch CLI |
|---|---|---|---|
| GitHub Actions as-is | `GITHUB_REPOSITORY` set | statuses URL | statuses URL (unchanged) |
| Jenkins style | `GIT_URL` = repository URL | repository URL (wrong) | statuses URL |
| Any other CI | `CI=true`, origin on github.com | none | statuses URL |

The URL each build sent is read from SmartUI's prod `integration_info` table, keyed by the build names `<step>-<cli>-<run id>`.
