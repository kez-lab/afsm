# Maven Central 0.1.0 release — 2026-12-24

- Release tag: `v0.1.0` -> commit
  `a5dd8f6ccf3d333c2bf069df3b7d489f1aaced4d`.
- GitHub release `v0.1.0`: published `2026-12-24T12:41:44Z`
  (<https://github.com/kez-lab/afsm/releases/tag/v0.1.0>).
- Release docs commit: `6e41dd6c93e3e96f4ec9f3c01c1ce29412998958`
  (`docs: update installation and release docs for Maven Central 0.1.0`).

## Maven Central reachability (HTTP 200)

```text
https://repo1.maven.org/maven2/io/github/kez-lab/afsm-core/0.1.0/afsm-core-0.1.0.pom
https://repo1.maven.org/maven2/io/github/kez-lab/afsm-graph-ksp/0.1.0/afsm-graph-ksp-0.1.0.pom
https://repo1.maven.org/maven2/io/github/kez-lab/afsm-graph-gradle-plugin/0.1.0/afsm-graph-gradle-plugin-0.1.0.pom
https://repo1.maven.org/maven2/io/github/kez-lab/afsm/graph/io.github.kez-lab.afsm.graph.gradle.plugin/0.1.0/io.github.kez-lab.afsm.graph.gradle.plugin-0.1.0.pom
```

## Hosted checks on the docs commit

- CI run `51587186554`: success.
- Pages run `51587186672`: success.
- Public docs endpoint: <https://kez-lab.org/afsm/> HTTP 200.

## Local verification

- `./gradlew :afsm-core:test :afsm-runtime:test :afsm-viewmodel:test :afsm-test:test`
  passed on `6e41dd6` (BUILD SUCCESSFUL).
- Not re-run in this session: `./scripts/verify-release-local.sh` and
  `./scripts/verify-central-release.sh 0.1.0`. `docs/release-readiness.md`
  records those release-gate passes; this note only covers the checks above.
