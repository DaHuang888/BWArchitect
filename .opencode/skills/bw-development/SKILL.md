---
name: bw-development
description: 制定 BW 模型和 Query 开发计划
---

先建立基线与影响面，输出目标粒度、字段、键、单位、装载策略与可回退的对象顺序。模型一般从必要的 InfoObject 和 aDSO 开始，随后 Transformation/DTP、HCPR、Query，具体门槛依据依赖和系统能力。针对 Query 明确 provider、行列、过滤、变量、结构、公式、显示与复用。每一步注明候选上游工具、运行时 schema 待核对项、对象版本、包、传输、验收、回退及操作者。直接创建 Query 的上游路径为 $TMP，传输型交付需单独确认；Query 保存后直接回读，无独立激活步骤。交付计划后，执行前按 AGENTS.md 确认具体 DEV 变更审批。

遵循 AGENTS.md，参数以 [上游契约](../../../docs/contract.md) 和当前 MCP schema 为准。
