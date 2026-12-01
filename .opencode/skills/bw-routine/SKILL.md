---
name: bw-routine
description: 分析 Transformation 和 Routine
---

从目标 aDSO 反查 TRFN 技术键。用 `bw_get_transformation {"transformation_name":"<TRFN_KEY>"}` 获取规则与 Routine。经典 BW 按实际可用性使用 `bw_read_metadata_tables` 的 TRFN 回退。逐项记录 start/end/expert/field、全局声明、运行时、字段映射、聚合类型、查表/FUNCTION/类调用、过滤、默认值及异常。代码不可见时标明缺口，动态 SQL、宏和外部依赖需人工确认。输出字段级映射与边界用例。

遵循 AGENTS.md，参数以 [上游契约](../../../docs/contract.md) 和当前 MCP schema 为准。
