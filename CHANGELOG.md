# 更新日志

本插件遵循 [语义化版本](https://semver.org/lang/zh-CN/)，版本号以 `package.json` 的 `version` 为唯一来源。

## 1.0.5 - 2026-12-06

- 变更：通知开关状态改存到 `~/.config/opencode/feishu-notify-state.json`，与事件规则放在同一目录；不再读取 `~/.local/share/opencode/feishu-notify-state.json`。
- 变更：用户消息卡片标题改为灰色（`grey`）；取消与中断改为深红（`carmine`），已连接改为青色（`turquoise`），避免与用户消息混淆。

## 1.0.4 - 2026-12-06

- 变更：用户消息通知的卡片标题色改为靛蓝色（`indigo`），与询问、开始等蓝色通知区分。

## 1.0.3 - 2026-12-06

- 修复：规划代理结束一轮时误用构建代理的绿色「完成」通知；现在规划代理结束为橙色「计划完成」，构建代理仍为绿色「完成」。
- 修复：`plan_exit` 的审批表单不再与「计划」通知重复发送「询问」；关闭 `plan_exit` 通知时仍按 `question` 事件通知。
- 文档：补充计划/构建完成通知的颜色区分说明。

## 1.0.2 - 2026-11-22

- 文档：安装命令改为 `opencode plugin add opencode-feishu-cards`，不再锁定版本号，安装后可正常接收插件更新。

## 1.0.1 - 2026-11-22

- 文档：重写安装流程，补充 npm 安装、全局配置位置、App ID 与 App Secret 的来源。
- 文档：补充环境变量 `${ENV_NAME}` 的设置方式、插件更新方式和配置生效验证步骤。
- 文档：故障排查改为面向 npm 用户，区分已安装插件与仓库开发环境。

## 1.0.0 - 2026-11-22

- 首个公开发布版本，包名 `opencode-feishu-cards`，发布到 npm。
- 功能与 `0.1.0` 一致，按正式发布整理包元数据：新增 `files` 白名单、`description`、`license` 与 `keywords`，补上 `LICENSE` 文件。
- `@opencode/plugin` 改为运行时依赖，TUI 入口在安装后的包中可以直接解析。

## 0.1.0 - 2026-11-22

- 首个版本，在 OpenCode `2.3.2` 上验证。
- 单向飞书通知：任务完成、出错、用户打断、权限请求、提问、计划完成、会话开始、用户消息、客户端连接。
- TUI 侧栏开关与 `/feishu on|off|toggle|status` 指令。
- 飞书卡片使用 Card JSON 2.0，长内容自动分段并补全代码围栏。
