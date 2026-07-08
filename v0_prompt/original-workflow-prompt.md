# 原始工作流 Prompt

这是最早的版本：把人工开发流程写成一个较大的 Prompt，让 Agent 按阶段完成小程序全栈开发。

## 核心逻辑

```text
需求 -> PRD + UI
PRD + UI -> DB + API
DB + API -> server code
server code + DB + API -> frontend code + 测试用例
最后测试部署
```

## 关键约束

- 后端阶段专注 Egg.js，根据 `/API/*.md` 和 `/DB/*.sql` 实现 `/server`。
- 前端阶段专注 uni-app x，根据 `/UI` 和 `/API/*.md` 实现 `/client`。
- 每个阶段都需要 `/BestExample/<Stage>/` 作为最佳实践参考。
- 禁止后端 hardcode 配置，必须写测试。
- 前端禁止用截图替代真实组件，必须处理页面状态和路由。

## 当时的问题

这个版本有价值，但它仍然更像一次性 Prompt：

- 触发条件不清晰。
- 阶段输入、输出、验收标准不够稳定。
- 没有工具脚本验证结构、API 文档或测试。
- 没有 baseline vs skill-output 的评估流程。

后续版本把它拆成文档型 Skill，再进一步加入脚本和 eval。
