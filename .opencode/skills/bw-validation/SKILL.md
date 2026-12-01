---
name: bw-validation
description: 核验已保存模型和 Query
---

对已存在对象获取基线和回读版本，核对设计差异。仅在注册 schema 支持的类型上使用 `bw_check {"object_type":"hcpr","object_name":"ZCP_SALES"}` 检查已保存的非活动版，记录消息和一致性结果。Query 以 bw_get_query 回读定义；由具备数据权限的验证者在独立渠道执行受控样本，归档预期与实际、过滤/权限矩阵、零值和重复键用例。输出通过、失败、未执行及恢复建议。

遵循 AGENTS.md，参数以 [上游契约](../../../docs/contract.md) 和当前 MCP schema 为准。
