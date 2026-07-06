# dorny-paths-filter-selective-ci-monorepo

Companion repository for the article at https://monorepo.nicedx.com/dorny-paths-filter-selective-ci-monorepo/.

A three-runtime polyglot monorepo (Rust + TypeScript + Python) wired to GitHub Actions with `dorny/paths-filter@v3`. The workflow skips the language-specific build steps when the incoming commit or pull request only touched files outside that language's tree, cutting average CI wall-clock 40-60% on realistic PR mixes.

## What this project demonstrates

1. A three-language monorepo shape (`services/rust-daemon/`, `services/ts-web/`, `services/py-worker/`) where each language lives in its own subtree with its own manifest.
2. A naive baseline CI workflow that unconditionally installs every toolchain and builds every service on every push — the "everything is always slow" starting point.
3. A selective CI workflow using `dorny/paths-filter@v3` that computes per-language change flags in a fast `filter` job, then gates each build job on the corresponding flag.
4. The `fetch-depth: 2` correction that keeps `paths-filter` accurate on `pull_request` events, where `actions/checkout` defaults to a shallow single commit.
5. A docs-only escape hatch: markdown changes in `docs/**` skip all three builds entirely.
6. A pull-request base override that makes the filter compare against the merge target, not the last pushed commit.

## Tech stack

- Rust 1.75+ (cargo workspace with one binary crate)
- TypeScript 5.4 on Bun 1.1
- Python 3.11 managed by uv 0.4
- GitHub Actions with `dorny/paths-filter@v3`
- `actions/checkout@v4` and language-specific setup actions

## Prerequisites

- Rust toolchain (install via https://rustup.rs)
- Bun 1.1+ (install via https://bun.sh)
- Python 3.11 + uv (install uv via https://docs.astral.sh/uv/getting-started/installation/)
- Git 2.35+ (needed for `fetch-depth` accuracy on pull_request events)

## Quick start

```bash
git clone https://github.com/vytharion/dorny-paths-filter-selective-ci-monorepo
cd dorny-paths-filter-selective-ci-monorepo

# Rust
cargo build --manifest-path services/rust-daemon/Cargo.toml
cargo test  --manifest-path services/rust-daemon/Cargo.toml

# TypeScript
cd services/ts-web && bun install && bun test && cd ../..

# Python
cd services/py-worker && uv sync && uv run pytest -q && cd ../..
```

Expected output: `cargo test` prints `test result: ok. 1 passed`, `bun test` reports 1 pass, `pytest` reports 1 pass. When any of them fail on your machine, the toolchain install is the culprit — the code itself is 20-line placeholders.

## License

MIT.
