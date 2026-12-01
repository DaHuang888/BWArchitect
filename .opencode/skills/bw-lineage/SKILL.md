---
name: bw-lineage
description: 梳理结构和代码依赖
---

从 `bw_xref {"object_type":"ADSO","object_name":"ZSALES"}` 开始。按返回的 source/target 和 direction 建边，以系统、类型、技术名及源系统去重，限制深度并标记循环。可用 `bw_get_dataflow {"object_type":"ADSO","object_name":"ZSALES","direction":"both"}` 交叉检查。注意 dataflow 的 upwards 指向 BW 目标，downwards 指向源系统。RSDS 保留 source_system。区分 BW 显式边、Routine 静态推断、外部或动态依赖。输出节点/边/证据表和未覆盖分支。

遵循 AGENTS.md，参数以 [上游契约](../../../docs/contract.md) 和当前 MCP schema 为准。
