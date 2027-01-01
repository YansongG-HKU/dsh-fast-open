# Changelog

All notable changes to `dsh-fast-open` are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [SemVer](https://semver.org/).

## [1.1.9] — 2027-01-01

- 对齐 DeepSeek Harness 0.4.0-rc.2（Desktop）：`engines.dsh` 由 `^0.3.0-rc.2` 升到 `^0.4.0-rc.2`，package.json 与运行时版本常量同步到 1.1.9；0.4.0-rc.2 桌面运行时该插件行 active（rows>0、fiberPhase=active），本地回归 14/14 通过。
- 新增原创 `icon.svg`（36×36 透明底双箭头）并导出 `./icon`、列入 `files`；新增 locale/en.json、locale/zh.json 提供 `meta`，并加入 `./locale/*.json` 导出与 `files`。
- 同步远端许可证变更：LICENSE、README 与 package.json 的 license 更新为 MITNC-1.0（`SEE LICENSE IN LICENSE`）。

## [1.1.8] — 2026-12-15

- 对齐 DeepSeek Harness 0.3.0-rc.2（Desktop）：`engines.dsh` 由 `^0.3.0-rc.1` 升到 `^0.3.0-rc.2`，`SERVICE_VERSION`（index.js）与 package.json 同步到 1.1.8（手写 client.js 无版本常量、本版未改）；0.3.0-rc.1 → 0.3.0-rc.2 的唯一升级项是自动电脑操作从可选组合包移入内置插件设置（cua-bundle-retired），本插件未使用该组合包或相关配置，其余公开扩展点无变化；0.3.0-rc.2 桌面运行时该插件行 active，本地回归 14/14 通过。

## [1.1.7] — 2026-12-13

- 对齐 DeepSeek Harness 0.3.0-rc.1（Desktop，React 19 Client）：`engines.dsh` 收紧为 `^0.3.0-rc.1`，运行时常量与 README 兼容性说明同步到本版；Host/Client 公开扩展点在 0.2.2-rc.5 → 0.3.0-rc.1 之间没有本插件依赖的破坏性变化，本地回归 14/14 通过。

## [1.1.6] — 2026-12-02

- 新增本 CHANGELOG（此前缺失，PLE M1 基线判 `no-changelog`）。
- 新增 `.github/workflows/release-gate.yml` 与 `scripts/verify-release.mjs`：tag 推送时校验 package.json / 运行时常量 / CHANGELOG 三处版本一致。
- 新增 `npm run verify:release` 本地入口；无行为变更。

## [1.1.5] 及更早

历史版本见 `git log`（本文件从 1.1.6 起维护）。
