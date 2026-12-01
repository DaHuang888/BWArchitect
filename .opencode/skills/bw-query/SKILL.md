---
name: bw-query
description: 分析 Query 定义和指标口径
---

用 `bw_get_query {"query_name":"ZQ_SALES","format":"text"}` 取定义，必要时以 raw 交叉核对。关联 provider 字段、固定过滤和变量、行列和自由特性、CKF/RKF、公式、聚合顺序、单元格、条件和异常。递归追踪可重用定义并防止循环。比较有无数据、币种转换、零分母、层级日期及权限造成的预期差异。输出指标口径表、版本和验收用例。

遵循 AGENTS.md，参数以 [上游契约](../../../docs/contract.md) 和当前 MCP schema 为准。
