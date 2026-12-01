---
name: bw-composite
description: 分析 CompositeProvider
---

用 `bw_get_composite_provider {"composite_provider_name":"ZCP_SALES"}` 查看默认节点和 view_nodes。逐节点用 node 参数补齐。记录 Join/Union、输入与输出字段映射、连接类型/键/时间条件、过滤、导航属性、字段组、name_usage。标记重复键放大、空值、Union 字段缺失及币种粒度风险。区分返回的 inactive 定义与 Query 实际引用版本。

遵循 AGENTS.md，参数以 [上游契约](../../../docs/contract.md) 和当前 MCP schema 为准。
