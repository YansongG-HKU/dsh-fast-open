# Changelog

All notable changes to `dsh-fast-open` are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [SemVer](https://semver.org/).

## [1.1.6] — 2026-12-02

- 新增本 CHANGELOG（此前缺失，PLE M1 基线判 `no-changelog`）。
- 新增 `.github/workflows/release-gate.yml` 与 `scripts/verify-release.mjs`：tag 推送时校验 package.json / 运行时常量 / CHANGELOG 三处版本一致。
- 新增 `npm run verify:release` 本地入口；无行为变更。

## [1.1.5] 及更早

历史版本见 `git log`（本文件从 1.1.6 起维护）。
