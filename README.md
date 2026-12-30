# 食材刚刚好 · pantry-meals

[最新 V5 私人预览与测试记录](v5/README.md) · 独立体验分支，以下保留 V4 基线。

本私有仓库独立维护厨房应用。新智能体先读 [AGENTS.md](AGENTS.md)、[进度与需求](PROGRESS.md) 和[验收说明](trial/README.md)，再查本仓库分支与 PR。无需依赖旧聊天。

## 当前可用版本

- [私人验收站](https://pantry-trial-cbb.elated-orbit-2316.chatgpt.site) 与 [对应源码](trial/index.html)。本机测试库存、模拟配餐，待用户体验反馈。
- [开发入口](Pantry-V4.html) 保留原四栏和家宴菜单。工作台集成通过 integrate.mjs 在临时副本挂载，批量库存写入依赖配套脚本。
- [历史记录](HISTORY.md) 追溯 V3、V4 和本地集成。2026-12-29 从 [原平台 PR #25](https://github.com/chubinbin666/personal-website/pull/25) 的 [模块快照](https://github.com/chubinbin666/personal-website/tree/96d716c175f60e816467f61c60ccf50999618aa0/modules/pantry) 迁入。原提交链留在旧仓库。原模块说明整理为 HISTORY.md。

## 本地运行

在仓库根目录运行 `python3 -m http.server 8080 --bind 127.0.0.1`。验收页为 http://127.0.0.1:8080/trial/ ，开发页为 http://127.0.0.1:8080/Pantry-V4.html 。两者使用独立存储。不要输入真实私人信息。

- 库存测试用 Node 24 执行 `node inventory.test.mjs`。
- 验收回归需要 Python Playwright，执行 `python trial/verify.py /path/to/chromium`。
- 集成需独立的工作台源码，基线 2869f525。运行 `bash run.sh /path/to/workbench /path/to/chromium`，使用本地 SQLite 与模拟身份。模拟配餐另需 jsdom@26，运行 `node assistant.test.mjs /path/to/workbench`。工作台源码不在此仓库，缺失时可继续独立开发和验收。

提交本仓库不会自动更新线上站点。