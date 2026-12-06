import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { opencodeConfigDir } from "./paths"

export interface NotifyState {
  enabled: boolean
}

const DEFAULT_STATE: NotifyState = { enabled: true }

/** 状态与事件规则一起放在 OpenCode 配置目录；允许用环境变量覆盖，便于测试。 */
export function statePath(): string {
  if (process.env.FEISHU_NOTIFY_STATE_PATH) return process.env.FEISHU_NOTIFY_STATE_PATH
  return join(opencodeConfigDir(), "feishu-notify-state.json")
}

export function readNotifyState(): NotifyState {
  const path = statePath()
  if (!existsSync(path)) return { ...DEFAULT_STATE }
  try {
    const parsed: unknown = JSON.parse(readFileSync(path, "utf8"))
    if (typeof parsed === "object" && parsed !== null && typeof (parsed as NotifyState).enabled === "boolean") {
      return { enabled: (parsed as NotifyState).enabled }
    }
  } catch {
    // 文件损坏时按默认开启处理，避免因为通知状态导致插件失效。
  }
  return { ...DEFAULT_STATE }
}

export function writeNotifyState(state: NotifyState): void {
  const path = statePath()
  mkdirSync(dirname(path), { recursive: true })
  const temporary = `${path}.tmp`
  writeFileSync(temporary, `${JSON.stringify({ enabled: state.enabled }, null, 2)}\n`, "utf8")
  renameSync(temporary, path)
}

export function setNotifyEnabled(enabled: boolean): NotifyState {
  const state = { enabled }
  writeNotifyState(state)
  return state
}
