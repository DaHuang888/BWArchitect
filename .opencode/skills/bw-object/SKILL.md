---
name: bw-object
description: 对象识别与系统能力盘点
---

先读取 `bw_system_profile {}`。用 `bw_search {"search_term":"ZSALES*","object_type":"ADSO"}` 确认候选。多义时保留候选及其 InfoArea，等待目标被确认。按类型选已注册的 getter，同时查找版本、对象状态和所在包。输出对象卡、证据与缺口。

遵循 AGENTS.md，参数以 [上游契约](../../../docs/contract.md) 和当前 MCP schema 为准。
