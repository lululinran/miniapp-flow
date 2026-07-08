# Miniapp Flow

> AI 辅助小程序全栈开发工作流 Skill 原型  
> 从 Prompt，到文档型 Skill，再到带工具和验证流程的 Skill。

这个项目不是为了证明我已经做出了完整自动化系统，而是展示我如何理解 AI 能力封装：从一次性 Prompt，到可复用的文档型 Skill，再到可以携带脚本、验证规则和评估流程的工具型 Skill。

## 为什么做这个项目

我后来对 Skill 的理解，不是“更长的 Prompt”。

Prompt 更像一次性自然语言指令；Skill 更像一个自然语言触发的函数。它有触发条件、输入输出、执行逻辑，也可以携带资源、脚本、API 或 MCP 工具。

这个仓库记录的是我的思考过程：我先把实习中参与过的 AI 辅助小程序开发流程抽象出来，再逐步把它从“大 Prompt”改造成更接近工程化能力封装的 Skill。

## 思想演进

```mermaid
flowchart LR
  A["v0 Prompt<br/>一次性大提示词"] --> B["v1 Doc Skill<br/>文档型工作流"]
  B --> C["v2 Tool-backed Skill<br/>脚本 + 评估 + 阶段校验"]

  A1["把人工流程写清楚"] -.-> A
  B1["拆阶段、定边界、写自检"] -.-> B
  C1["加入结构检查、API 校验、测试入口、eval"] -.-> C
```

## 核心工作流

```mermaid
flowchart TD
  R["需求 Requirements"] --> P["PRD + UI"]
  P --> D["DB + API"]
  D --> S["Egg.js Server"]
  S --> F["uni-app x Client"]
  F --> T["Tests / Review"]
  T --> DEP["Deploy Notes"]

  T -- "发现需求缺失" --> P
  T -- "发现接口/字段不一致" --> D
  T -- "发现后端分层问题" --> S
  T -- "发现前端状态缺失" --> F
```

## 仓库结构

```text
.
├── v0_prompt/
│   └── original-workflow-prompt.md
├── v1_doc-skill/
│   └── miniapp-flow-doc/
│       ├── SKILL.md
│       └── references/
└── v2_tool-backed-skill/
    ├── miniapp-flow/
    │   ├── SKILL.md
    │   ├── references/
    │   └── scripts/
    │       ├── check-egg-structure.js
    │       ├── validate-api-format.js
    │       └── run-tests.sh
    └── evals/
        ├── case-01-simple-crud/
        ├── case-02-auth-flow/
        └── case-03-order-or-payment-flow/
```

## 三个版本分别解决什么

| 版本 | 形态 | 解决的问题 | 局限 |
| --- | --- | --- | --- |
| v0 | Prompt | 把人工开发流程先写清楚 | 不稳定，缺少边界和验证 |
| v1 | 文档型 Skill | 拆阶段、定义输入输出、约束和自检 | 仍主要依赖模型遵守文字规则 |
| v2 | 工具型 Skill 原型 | 加入脚本、eval、失败回流和可验证检查 | 还没有完成真实项目的大规模验证 |

## v2 的能力封装

```mermaid
flowchart TB
  Skill["miniapp-flow Skill"] --> Docs["references/<br/>阶段规范"]
  Skill --> Scripts["scripts/<br/>可执行检查"]
  Skill --> Evals["evals/<br/>对比评估"]

  Docs --> D1["PRD/UI"]
  Docs --> D2["DB/API"]
  Docs --> D3["Backend"]
  Docs --> D4["Frontend"]
  Docs --> D5["Test/Deploy"]

  Scripts --> S1["Egg.js 结构检查"]
  Scripts --> S2["API 文档格式检查"]
  Scripts --> S3["测试命令入口"]

  Evals --> E1["baseline-output"]
  Evals --> E2["skill-output"]
  Evals --> E3["review-report"]
```

## 工具脚本

v2 里已经放了三个轻量脚本，它们不是为了替代 Agent，而是给 Agent 提供可调用的验证能力。

```bash
node v2_tool-backed-skill/miniapp-flow/scripts/check-egg-structure.js <project-root>
node v2_tool-backed-skill/miniapp-flow/scripts/validate-api-format.js <project-root>
bash v2_tool-backed-skill/miniapp-flow/scripts/run-tests.sh <project-root>
```

脚本职责：

- `check-egg-structure.js`：检查 Egg.js 后端是否有 `app/controller`、`app/service`、router、config、test 等结构。
- `validate-api-format.js`：检查 `/API/*.md` 是否包含接口、返回结构、错误码、鉴权和 DB 映射信息。
- `run-tests.sh`：发现常见 Node/Egg.js 测试入口并运行。

## 评估方式

我不会把这个项目包装成“全自动生成项目神器”。当前更诚实的定位是：一个可以继续验证的 Skill 原型。

评估方式是对比同一组输入下的两种输出：

```mermaid
flowchart LR
  Input["同一份 PRD / UI / DB / API"] --> Base["不用 Skill<br/>baseline-output"]
  Input --> Exp["使用 miniapp-flow<br/>skill-output"]
  Base --> Review["review-report"]
  Exp --> Review
  Review --> Metrics["需求覆盖 / API 一致性 / DB 映射 / 代码结构 / 测试覆盖 / 可运行性 / review 问题数"]
```

已准备的 eval case：

- `case-01-simple-crud`
- `case-02-auth-flow`
- `case-03-order-or-payment-flow`

## 面试表达

我现在认为，Skill 的本质不是 Prompt 模板，而是能力封装。Prompt 是自然语言指令，Skill 是自然语言可调用的函数。

一个成熟 Skill 不应该只有文字，还应该有资源、工具、接口、验证和迭代记录。

我目前写的版本还比较初步，主要完成了流程和边界抽象；如果继续完善，我会优先补两块：一是工具化，比如结构检查、API 校验、自动测试脚本；二是 eval，用真实 case 验证它是否比单次 Prompt 更稳定。

## 当前状态

当前版本已经完成：

- v0 Prompt 记录
- v1 文档型 Skill
- v2 工具型 Skill 原型
- 中文 README 和可视化说明
- 三个 eval case 骨架
- 三个工具脚本原型

还没有完成：

- 真实 baseline-output 和 skill-output 对比
- 多项目验证
- MCP 接入项目管理、代码仓库、设计稿或数据库工具
