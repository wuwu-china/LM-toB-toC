# LLM 范式工作台

**[打开在线演示](https://llm-paradigms-workbench.vercel.app/) · [直达 14 个范式地图](https://llm-paradigms-workbench.vercel.app/map)**

**用 14 个可交互示例，理解大模型在 B 端、C 端能做什么产品，以及怎么判断值不值得做。**

首次体验建议从「范式地图」选一个业务场景，打开 Demo 点击「体验离线示例」，再通过「产品方法论」查看设计要点、验收指标、PRD 样例与落地案例。公开演示无需注册或 API Key。真实模型、实时生成与联网能力在本地开通。

## 10 分钟体验路径

1. **2 分钟看范式地图。** 同屏比较 7 个 C 端与 7 个 B 端范式。按任务中模型扮演的角色、自治程度和责任边界选类别。
2. **4 分钟对比三组产品。** 从企业知识库问答到智能客服，比较引用原文与确认解决的差别。从创作工具到嵌入式 Copilot，比较交付独立产物与减少既有操作。从任务代理到流程自动化 Agent，比较以个人目标为中心的试跑与企业写操作的审批责任。
3. **4 分钟完成一次选型。** 在产品顾问载入示例，打开推荐的范式和方法论。拿自己的产品填一张表，写下目标人群、现行流程的耗时或成功率、AI 的责任边界、失败后的接管人，以及一条可以证伪的上线指标。

产品工作台与产品主线还串起了产品档案、范式选择、Demo、PRD、商业化及 ROI、提案和汇报。公开版可体验导航和本地工作台，并查阅静态方法论与 PRD 基线。依赖真实模型的动态生成会提示在本地配置运行。

## 14 个范式怎么选

下表的指标和风险是立项、试点与验收的设计参考。每个范式可能组合多项技术，像 RAG、工具调用、结构化输出、规则路由也可以跨范式复用。先问用户想完成什么、谁判断完成，再选择实现方式。

| 范式 | 适合先做的产品切口 | Demo 观察点 | 生产验收重点 |
| --- | --- | --- | --- |
| C1 [对话即产品](/src/pages/ChatNative.jsx) | 目标会随对话变化的通用助理 | 多轮对话与历史上下文 | 按任务评真实完成率，补测上下文遗漏和过期信息 |
| C2 [角色陪伴](/src/pages/Companion.jsx) | 以长期互动和一致人格为核心的角色体验 | 切换角色及其语气 | 分开评留存、人格一致性与高风险互动处置效果 |
| C3 [创作工具](/src/pages/CoCreation.jsx) | 文案、脚本或提纲等可编辑产物 | 选择类型并生成可迭代草稿 | 测可用稿采纳率、最终编辑负担和产物质量 |
| C4 [嵌入式 Copilot](/src/pages/Copilot.jsx) | 在现有编辑流程中改写或续写 | 选中原文、生成建议及应用 | 测任务净耗时、建议采纳与撤销率，保留原稿 |
| C5 [任务代理 Agent](/src/pages/Agent.jsx) | 目标明确、允许在限制内多步执行的个人任务 | 计划、逐步执行与结果 | 在预算内评任务完成，记录停机、接管和恢复情况 |
| C6 [答案引擎](/src/pages/AnswerEngine.jsx) | 需要综合多来源并回溯证据的搜索任务 | 结构化回答及来源 | 逐主张评证据支持，测引用可达性、时效和缺证时的处理 |
| C7 [聚合 / 路由层](/src/pages/RouterDemo.jsx) | 质量、费用或延迟差异足以影响体验的模型选择 | 用同一提示并排比较输出 | 按任务比较质量、费用、P95 延迟和切换成功率 |
| B1 [企业知识库问答](/src/pages/biz/RagDemo.jsx) | 内部制度、操作手册、产品资料自助查询 | 比较命中与未命中，回到文档原文 | 测召回、引用和拒答，越权访问列为阻断上线项 |
| B2 [行业 SaaS 副驾](/src/pages/biz/CopilotBizDemo.jsx) | 将草拟、总结等动作放进已有业务界面 | 输入上下文、生成业务辅助结果 | 测流程提效、字段正确性与人工修改量 |
| B3 [智能客服](/src/pages/biz/SupportDemo.jsx) | FAQ、售后政策和标准流程的首批意图 | 问答、规则边界及转人工演示 | 看经确认的解决、复联和升级质量，按意图、渠道拆分 |
| B4 [流程自动化 Agent](/src/pages/biz/AgentBizDemo.jsx) | 有异常兜底的工单、审批或跨系统流程 | 模拟流程、执行节点和人工审批 | 看业务状态和审计记录，测越权、重复提交、失败恢复 |
| B5 [对话式数据分析](/src/pages/biz/BiDemo.jsx) | 有清晰口径的经营问数与报表 | 用内置虚构订单计算结果 | 测查询和数值正确性，展示指标口径、时区与数据权限 |
| B6 [文档智能](/src/pages/biz/DocIntelDemo.jsx) | 合同、票据和报告的抽取、审阅或对照 | 查看字段或审阅结果及其来源 | 按字段测精确率、召回率和关键字段漏检，评人工复核负担 |
| B7 [企业 AI 平台](/src/pages/biz/PlatformDemo.jsx) | 多团队需要共用模型接入、预算和治理 | 模拟配置、策略与治理界面 | 测关键策略命中、预算偏差、故障覆盖和追踪完整性 |

## 从原型走到生产的决策

### 1. 先定业务结果与人工基线

记录当前流程在同一类任务上的成功率、耗时、人工处理量与错误后果。明确哪些结果可由系统核验，哪些要用户确认。用试点验证 AI 是否改善整个流程。例如客服可以把用户确认解决、系统推定解决、转人工、用户离开分别计数，同时观察约定窗口内的复联与重开。仅看机器人接待占比会漏掉重复求助。单位成功成本可用「模型、检索、工具、复核及返工成本总和 ÷ 经核验的成功任务数」，再和同口径人工基线比较。 [Intercom Fin 报表定义](https://www.intercom.com/help/en/articles/7837533-fin-ai-agent-reporting) · [真实客服辅助田野研究](https://www.nber.org/papers/w31161)

### 2. 把可控的步骤留给确定性程序

分类、检索、改写这些收益清晰的环节可以按固定流程交给模型。只有执行路径必须随信息变化，且收益覆盖重试与监控成本时，再引入有停止条件的 Agent。用规则限制工具和参数，由目标系统校验权限与状态。涉及退款、写入、发送或权限变更时，为高影响动作定义确认责任、幂等键、重试上限、超时和人工接管。验收以外部业务状态为准，并检查重复提交和部分成功之后能否恢复。Stripe 的编码 Agent 把确定性检查和模型节点编排在同一流程中，最终仍走代码审查。 [Anthropic 的工作流与 Agent 选型](https://www.anthropic.com/research/building-effective-agents) · [Stripe Minions 工程案例](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2)

### 3. 让业务知识、权限和数值可核对

知识库为可引用片段保存来源、版本和权限，召回阶段实施文档 ACL，淘汰过期文档。评测同时覆盖有依据、缺依据、冲突依据和越权请求。BI 用语义层固定指标定义、时间区间及权限，用经分析师验证的问题和 SQL 做回归。高价值查询应能追溯到数据快照和口径，遇到有歧义的维度先澄清。 [Azure AI Search 文档级访问控制](https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview) · [OpenAI 内部数据 Agent](https://openai.com/index/inside-our-in-house-data-agent/) · [Snowflake Verified Query Repository](https://docs.snowflake.com/en/user-guide/views-semantic/verified-query-repository)

### 4. 用评测决定放量，用线上证据触发回滚

从匿名化的真实任务建分层数据集，包含常见请求、表达噪声、缺失信息、长尾与权限边界。可确定的结果直接断言，开放文本用明确量表评分并做人工抽查。对多步 Agent 同时记录执行轨迹和最终业务状态，对不稳定任务重复跑样。模型 ID、提示词、检索索引、工具参数和评测集都要可追溯。按离线回归、影子流量、有限试点、逐步放量推进。影子流量只形成候选结果并用于对照，副作用工具必须隔离。按任务记录版本、结果、P95 延迟、成本和失败类型。上线前由负责人签字确认停流、降级或回退条件，以及用户如何纠正和接手。 [Anthropic Agent 评测方法](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) · [Google PAIR 人机交互指南](https://pair.withgoogle.com/guidebook/)

可以把下面几项直接带进试点评审。

| 验收项 | 需要写下的证据或决定 |
| --- | --- |
| 任务定义 | 首批人群、任务和流量范围，成功与失败的判定，业务负责人 |
| 基线与试点 | 人工或现有系统的同期表现，对照口径，成本、质量与延迟目标 |
| 关键边界 | 禁止访问的资源，禁止自动执行的动作，确认人和接管人 |
| 失败恢复 | 版本、失败类型、告警阈值、回滚负责人，以及回到上一步的办法 |
| 放量决策 | 扩量、延长试点或停用的条件，人工复核抽样方式 |

## 在本地接入模型

需要 Node.js 22 或更新版本及 npm。安装后默认只监听本机，Vite 在 5173，Express API 代理在 8787。

```sh
git clone https://github.com/wuwu-china/LLM-.git
cd LLM-
npm ci
npm run dev
```

打开 [本地工作台](http://127.0.0.1:5173/)，从右下角进入「模型设置」。选择连接类型，填写 API Key 和可选的 Base URL，读取服务商公布的模型列表，或手输模型 ID。测试连接会发送一条真实生成请求。保存后切换全站默认模型，模型对比可在已配置连接间选择。

| 连接 | 接口 | 官方地址下可选的代理环境变量 |
| --- | --- | --- |
| OpenAI（含 Key 已获权限的 Codex API 模型） | Responses | `OPENAI_API_KEY` |
| Claude | Anthropic Messages | `ANTHROPIC_API_KEY` |
| DeepSeek | Chat Completions | `DEEPSEEK_API_KEY` |
| Kimi | Chat Completions | `MOONSHOT_API_KEY` |
| 自定义兼容接口 | Chat Completions | 在设置中填写地址与所需凭据 |

通过设置保存的 Key 留在当前浏览器的本地存储，请求经本机代理发往所选服务商。也可由启动代理的进程提供上述环境变量，连接官方地址时在界面留空 Key。自定义地址支持 HTTPS 和本机回环 HTTP。答案引擎的真实联网检索接入 Anthropic。其他连接会显示按模型内置知识回答的提示。模型能力与权限以所连服务商为准。

## 实现与演示边界

- **Web** 使用 React、Vite 和 React Router。范式定义在 `src/paradigms.js`，样例在 `src/demoSamples.js` 和各页面。产品档案、草稿和本地模型配置沿用浏览器本地存储。
- **离线示例** 使用内置虚构数据和样例输出。知识库可以回溯样例原文，BI 按内置订单计算，审批和业务写入采用模拟流程。
- **Vercel** 构建静态公开版，提供 14 个范式、顾问样例、地图和方法论。模型设置与真实代理只在本地版使用。自测公开构建可运行 `npm run build -- --mode hosted`，再运行 `npm run preview`。
- **真实模型路径** 通过 Vite 开发代理转发到本机 Express。服务端提示词、流式输出和各协议适配集中在 `server/`，页面内的示例也会用到各自的提示词与模板。
- **企业落地需要补齐的能力** 包括租户与身份权限、数据接入和持久化、隐私分级与审计、评测流水线、限流与可观测性。此仓库提供原型和方法论，用于选型与试点设计。
- **SpaceDesign** 中的「LLM 范式工作台 · 极光暗夜」使用本地 Vite 实时预览。打开本地服务后可热更新，桥接探测路径为 `/_spacedesign-status.html`。

项目基于 [gaoweiblue-source/llm-paradigms](https://github.com/gaoweiblue-source/llm-paradigms) 演进。
