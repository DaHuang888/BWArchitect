# 工具契约与兼容性

基线为 bw-modeling-mcp 2.1.1，源码提交 `e5808cb2ca2e4208a92e4770e7700bec51b277e4`。以实际注册 schema、平台探测和 SAP 权限共同决定可用性。[README](https://github.com/dnic-dev/bw-modeling-mcp/blob/e5808cb2ca2e4208a92e4770e7700bec51b277e4/README.md) · [TOOLS](https://github.com/dnic-dev/bw-modeling-mcp/blob/e5808cb2ca2e4208a92e4770e7700bec51b277e4/TOOLS.md) · [注册与调度](https://github.com/dnic-dev/bw-modeling-mcp/blob/e5808cb2ca2e4208a92e4770e7700bec51b277e4/src/index.ts) · [读写分类](https://github.com/dnic-dev/bw-modeling-mcp/blob/e5808cb2ca2e4208a92e4770e7700bec51b277e4/src/scopes.ts) · [环境变量实现](https://github.com/dnic-dev/bw-modeling-mcp/blob/e5808cb2ca2e4208a92e4770e7700bec51b277e4/src/bw-client.ts)

| 环境 | 能力与条件 |
|---|---|
| BW/4HANA | 上游支持建模 REST、ADT 和报表。以实际 SP、服务启用和授权为准。 |
| BW 7.5 on HANA | 上游记录 HTTP 406 对应 Accept 头增强。经典 TRFN/DTP 和经典 Provider 可用 ADT DataPreview 回退。REST 写工具仅适用于实际发布资源的对象，经典报表 REST 不可依赖。 |
| BW Bridge | 上游支持 cookie 文件。检查会话、服务端点和角色；部署支持不能推导出每项功能均可用。 |
| BTP Cloud Foundry | 上游有 XSUAA HTTP、Destination 和角色集合。此仓库提供本地 stdio 配置，托管部署需单独集成。 |
| OpenCode 1.15.4 / Node 24 | 配置解析已验证。上游要求 Node 22+。 |
| OpenCode v2 / 其他 BW 部署 | 需要迁移或补充现场验证。 |

## 核心调用

以下为原生 MCP 名称。配置固定 `BW_TOOL_MODE=full`，OpenCode v1 暴露 `bw_<原生名称>`。以下是常用参数，完整参数看已注册 schema。

| 工具 | 参数 |
|---|---|
| `bw_system_profile` | `{}` |
| `bw_search` | `search_term`，可选 `object_type` |
| `bw_xref` | `object_type`、`object_name`，RSDS 使用 `source_system` |
| `bw_get_dataflow` | `object_type`、`object_name`，可选 `direction`、`levels`、`format`，RSDS 使用 `source_system` |
| `bw_get_transformation` | `transformation_name`，可选 `format` |
| `bw_read_metadata_tables` | `object_type`、`object_name`，例如 `TRFN` 与实际技术键 |
| `bw_get_composite_provider` | `composite_provider_name`，可选 `node` |
| `bw_get_query` | `query_name`，可选 `format` |
| `bw_check` | `object_type`（小写，如 `hcpr`）、`object_name`。实际支持类型见 schema，Query 不在其中。 |

## 能力范围

- 已实现于上游并在此项目选用：对象搜索、引用、结构血缘、Transformation 规则、HCPR 和 Query 定义读取，以及支持类型的已保存模型一致性检查。
- 有限支持：Routine 源码取决于 ADT 和平台。动态查表、外部系统、真实运行路径和行级结果需额外证据。HCPR、Query 的返回版本要分别记录。
- 设计与审批后的 DEV 执行可使用上游工具：`bw_create_adso`、`bw_create_composite_provider`、`bw_update_composite_provider`、`bw_create_query`、`bw_update_query_layout`、`bw_update_query_filter`、`bw_update_query_key_figures`。Query 创建接受 `query_name`，非复制时还需 `infoprovider`，可选 `description` 与 `copy_from`，创建范围为 `$TMP`。
- 需要扩展或独立渠道：Query 的传输包创建、经典平台缺失 REST 资源的写入、自动验证业务报表结果。报表读取遵循实际端点和数据访问权限。
