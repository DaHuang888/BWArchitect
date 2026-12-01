# BWArchitect

面向 SAP BW 的中文 OpenCode 工作台。用自然语言分析对象、数据血缘和业务逻辑，设计模型与 Query，并验证已经保存的变更。

## 安装

需要 Git、Node.js 22+、npm 和 OpenCode 1.x（已检查 1.15.4）。在本仓库根目录用 PowerShell 执行：

```powershell
git clone https://github.com/dnic-dev/bw-modeling-mcp.git .upstream
git -C .upstream checkout --detach e5808cb2ca2e4208a92e4770e7700bec51b277e4
npm --prefix .upstream ci
npm --prefix .upstream run build
node scripts/check-contract.mjs
node scripts/check-stdio.mjs
$env:BW_MCP_ENTRY = (Resolve-Path .upstream/dist/stdio.js).Path
$env:BW_URL = 'https://bw-dev.example.invalid:443'
$env:BW_CLIENT = '001'
$env:BW_LANGUAGE = 'EN'
$env:BW_PLATFORM = 'auto'
```

把 URL 替换成获准的实际系统地址。使用企业凭证管理方式向当前进程注入 `BW_USER` 和 `BW_PASSWORD`，或设置 `BW_COOKIE_FILE` 指向工作区外的受控 cookie 文件。企业 CA 用 `NODE_EXTRA_CA_CERTS` 指向受信任的 PEM。环境变量由本地子进程继承。不同系统使用独立进程与配置，选用 SAP 只读账号。

MCP 默认开启，OpenCode 放行上游暴露的全部 BW 工具。配置连接后，执行 `opencode mcp list`，启动 `opencode`，选择 `bw-analyst` 并先运行系统盘点。OpenCode 可使用已有企业模型配置。Linux/macOS 使用等价的 POSIX 环境变量导出与绝对路径。

## 从分析到验收

| 阶段 | Agent | 产出 |
|---|---|---|
| 对象、血缘、Routine、CompositeProvider、Query | bw-analyst | 实例能力、对象清单、字段依赖和指标口径 |
| 模型与 Query 开发设计 | bw-designer | 变更顺序、工具候选、传输与回退计划 |
| 保存后验证 | bw-reviewer | 回读差异、适用的模型一致性检查、业务验收记录 |

示例提示词见 [工作流](docs/workflows.md)。版本、参数和能力限制见 [上游契约](docs/contract.md)。审批和数据边界见 [安全说明](docs/security.md)。

```text
opencode.json          本地 MCP 与工具权限
AGENTS.md              项目规则
.opencode/agents/      分析、设计、验证角色
.opencode/skills/      七个场景 Skills
docs/                  工作流、兼容性与安全
scripts/               离线源码契约检查
```

升级时更新固定提交，核对对应的 README、TOOLS、schema 与作用域，运行离线检查，并在 DEV 对只读连接重新验收。OpenCode v2 使用不同的 [MCP 配置结构](https://opencode.ai/docs/mcp-servers/)，本配置基线为 v1。
