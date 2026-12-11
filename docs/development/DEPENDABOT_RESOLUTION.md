# Dependabot intake on `release/dev`

**2026-12-10.** The seven open Dependabot pull requests were reviewed and applied together on `chore/security-dependabot-dec`. CodeQL init and analyze move together to 4.39.5, because updating only one of them fails the CodeQL job. Next.js 16.4.6 is the current security release for this line; `next upgrade --agent=security` reports no further security update.

| Pull request                                                                                                    | Change                                                                   |
| --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| [#53](https://github.com/ncoga/ncoga-website/pull/53)                                                           | gsap 3.15.1, Next.js 16.4.6, tailwind-merge 3.7.3                        |
| [#57](https://github.com/ncoga/ncoga-website/pull/57)                                                           | Development minor and patch updates, including eslint-config-next 16.4.6 |
| [#49](https://github.com/ncoga/ncoga-website/pull/49)                                                           | pnpm/action-setup 6.1.1                                                  |
| [#55](https://github.com/ncoga/ncoga-website/pull/55)                                                           | dependency-review-action 5.0.1                                           |
| [#58](https://github.com/ncoga/ncoga-website/pull/58)                                                           | anchore/sbom-action 0.24.4                                               |
| [#59](https://github.com/ncoga/ncoga-website/pull/59) and [#60](https://github.com/ncoga/ncoga-website/pull/60) | CodeQL init and analyze 4.39.5, applied as one change                    |

Vitest and its coverage package move from 4.1.10 to 4.1.12 for the published path-traversal and mock-registration fixes. Transitive overrides in `pnpm-workspace.yaml` bring sharp to 0.35.6 and patch brace-expansion, cross-spawn, js-yaml 4, proxy-addr, body-parser, systeminformation, ip-address, and Vite inside their current major lines.

Three moderate development-only findings remain. `minimatch` 10.2.6 is required by `@typescript-eslint/typescript-estree` 8.71.1, and the published fix is minimatch 11. `glob` 7.2.3 remains through `@lhci/cli` → `chrome-launcher` → `rimraf` 3, which cannot take glob 14. Production `pnpm security:audit` reports no known vulnerabilities.

## 2026-10-16

The owner designated `release/dev` for implementation and dependency intake. Dependabot's npm and GitHub Actions targets, the pull request template, and both PR policy jobs now follow that branch. The nine existing PRs were retargeted from `main` to `release/dev`. Dependabot then closed those PRs and removed their head branches without merging them, so their reviewed changes were applied directly to `release/dev`.

| Former PR                                           | Change applied on `release/dev`                                          | Commit    |
| --------------------------------------------------- | ------------------------------------------------------------------------ | --------- |
| [#1](https://github.com/ncoga/ncoga-website/pull/1) | zizmor action 0.6.4                                                      | `1a14e08` |
| [#2](https://github.com/ncoga/ncoga-website/pull/2) | CodeQL init 4.38.3                                                       | `b93d069` |
| [#3](https://github.com/ncoga/ncoga-website/pull/3) | upload-artifact 7.0.2                                                    | `52f41ec` |
| [#4](https://github.com/ncoga/ncoga-website/pull/4) | SBOM action 0.24.3                                                       | `551d5ba` |
| [#5](https://github.com/ncoga/ncoga-website/pull/5) | CodeQL analyze 4.38.3                                                    | `7918b5e` |
| [#6](https://github.com/ncoga/ncoga-website/pull/6) | Seven production minor/patch updates                                     | `a3dd1aa` |
| [#7](https://github.com/ncoga/ncoga-website/pull/7) | Eleven development minor/patch updates; overlapping lockfile regenerated | `42e082c` |
| [#8](https://github.com/ncoga/ncoga-website/pull/8) | Motion 14.1.0; tested separately                                         | `0d7e0fc` |
| [#9](https://github.com/ncoga/ncoga-website/pull/9) | googleapis 185.0.0; tested separately                                    | `efb16af` |

## Verification

- `pnpm verify` passed after both dependency groups, after Motion 14, and after googleapis 185. It covers formatting, lint, typecheck, 21 unit tests, unused dependency analysis, and a webpack production build.
- `pnpm test:smoke` passed all 38 Chromium cases after installing the browser required by Playwright 1.64. The first attempt failed before page load because the new browser executable was absent; the successful rerun covers homepage, design preview, legacy smoke and automated accessibility cases.
- `pnpm security:audit` reported no known vulnerabilities; `pnpm security:secrets` passed.
- The homepage-only Lighthouse command passed three local runs after the dependency updates. Accessibility, best practices, and SEO scored 100 in each; performance scored 78, 91, and 94 (median 91). The configured assertions passed.

## GitHub security prerequisite

The old PR checks failed in GitHub's `actions/dependency-review-action` because Dependency Graph is disabled for the repository. The owner chose to enable Dependency Graph; the dependency-review job remains in the workflow. The local Git credential can edit PRs but does not have repository administration permission, so this setting must be changed by an administrator. After it is enabled, validate the check on the next pull request. No security job was removed.

The copied Google Sheets integration remains disconnected from NCOGA data. The googleapis upgrade passed static and unit checks, but no live Sheets account test was performed.
