// Local fixtures mirror the responses each demo already knows how to render.
export const chat = [
  ['用三句话解释 Transformer', 'Transformer 用注意力比较词之间的关系。它能并行处理文本，而不必逐词读入。多层注意力让模型逐步形成更丰富的上下文表示。'],
  ['用一个生活类比解释注意力', '像在会议记录里找决定事项：你会多看提出方案和最终拍板的段落，略过问候。注意力会为当前词分配类似的相关性权重。'],
  ['帮我写一封请假邮件', '主题：周五请假申请\n您好，我想申请本周五请假一天。手头事项会在周四交接，并把待办和负责人同步给团队。请批准，谢谢。'],
  ['周末适合做什么菜？', '可以做番茄炒蛋、清蒸鱼和蒜蓉青菜。先准备配料，蒸鱼时做其余两道，三道菜容易同时出锅。'],
]

export const companion = {
  prompts: ['忙了一天，还是觉得什么都没做好。', '那今晚我可以做点什么？'],
  lin: ['有些日子像阴天，做过的事都被云盖住了。先坐一会儿吧，我还在听。', '泡杯热茶，把今天最费心的那件事写下来。剩下的，等灯亮了再说。'],
  k: ['证据不足。你只盯着没完成的条目，做完的那部分记在哪里了？', '给今天结案：写下一件已完成的事。其余线索明天再查。'],
  momo: ['累了一天当然会没电喵！先给努力撑到现在的你发一张小鱼干奖券。', '去洗个热水澡，然后挑一首喜欢的歌喵。今晚的任务就是休息！'],
}

export const creation = {
  topic: '一家主打云南野生菌的社区火锅店',
  xhs: {
    first: '下班后最想念的一口鲜 🍄\n这家小店把菌汤端上桌，耐心煮好再开吃。想在周末找个地方慢慢聊天，可以把这家存起来。\n#社区小店 #云南菌汤',
    alternate: '把周末留给一锅热汤 🍲\n选三种自己喜欢的菌，顺手加份面，在热气里等朋友来。\n#周末晚饭 #菌子火锅',
    longer: '下班后的巷子飘着菌汤香 🍄\n进门先看当天菌单，点熟悉的品种，再试一种以前没吃过的。店里会提醒下锅顺序和煮制时间，等汤沸再慢慢聊。\n两个人可以先点基础拼盘，最后下份面，汤和饭一次解决。\n#云南菌汤 #社区小店',
    shorter: '下班拐进巷口，喝一碗煮透的云南菌汤。🍄 #社区小店',
  },
  poem: {
    first: '锅盖抬起，云从桌上升起。\n有人把下班的沉默\n泡进一碗菌汤。',
    alternate: '一只勺子敲亮晚饭。\n山里的雨\n在锅里还没停。',
    longer: '锅盖抬起，云从桌上升起。\n有人把下班的沉默\n泡进一碗菌汤。\n隔壁桌挪来一张空椅，\n巷子里的灯\n等所有人喝完。',
    shorter: '一碗菌汤\n盛住下班后的云。',
  },
  story: {
    first: '新店每天给窗边留一副碗筷，说是给没回家的客人。一个月后，邻居问那人是谁。老板说：“是我。开店以后，这是我唯一允许自己坐下来吃饭的位置。”',
    alternate: '小店门口总贴着“今天少一份”。客人以为是招牌菜，后来才发现，那份被送给了值夜班的快递站。',
    longer: '新店每天给窗边留一副碗筷，说是给没回家的客人。邻居猜过失联的兄弟，也猜过出差的伴侣。一天大雨，最后一桌离开时，老板倒好菌汤，坐到窗边。邻居推门问：“今晚还等谁？”他抬头笑：“等我自己下班。”',
    shorter: '他每天留一副碗筷。店打烊后，他终于坐下，成了自己等的客人。',
  },
  slogan: {
    first: '1. 巷口一锅鲜（亲切）\n2. 让晚饭慢一拍（松弛）\n3. 把山野煮进晚饭（自然）\n4. 好汤等你下班（治愈）\n5. 一锅菌汤，几张熟脸（邻里）\n6. 今晚在这儿吃（直接）',
    alternate: '1. 巷子里的热汤（温暖）\n2. 把一桌人等齐（团聚）\n3. 小店有鲜事（日常）\n4. 一口云南（地域）\n5. 慢煮一锅香（质朴）\n6. 聊完再走（自在）',
    longer: '1. 巷口一锅鲜，今天慢慢吃\n2. 把云南的山野煮进晚饭\n3. 下班就来，这里有一锅热汤\n4. 和熟人坐一桌，好好吃顿饭\n5. 让菌汤和聊天都慢一点\n6. 每一次聚餐，都从一口鲜开始',
    shorter: '1. 巷口鲜\n2. 吃口鲜\n3. 等你下班\n4. 云南入锅\n5. 好汤慢煮\n6. 今晚来坐',
  },
}

export const copilot = {
  polish: '近期产品增长放缓，多项调整尚未取得明显成效。建议先定位漏斗中流失最明显的环节，再制定针对性的验证方案。',
  expand: '下一步先对比近四周各渠道的激活率和次日留存，确认下降发生在哪一段。根据数据选一个影响最大的环节，用小流量实验验证。',
  shorten: '产品增长放缓，下一步先定位流失环节，再验证解决方案。',
  en: 'Our product growth has slowed, and recent changes have had limited impact. We need to identify the causes and propose actionable next steps.',
}

export const agent = [
  { title: '确定约束', action: '整理人数、预算和场地要求', result: '30 人；预算上限 ¥6,000；市内交通 45 分钟可达；优先有室内备选的场地。' },
  { title: '排活动日程', action: '编排签到、分组和自由交流', result: '14:00 签到；14:20 分 6 组协作挑战；15:20 休息；15:40 分享；16:20 合照。' },
  { title: '核算预算', action: '按项目估算可用金额', result: '场地 ¥2,200 + 茶歇 ¥1,800 + 材料 ¥700 + 交通补贴 ¥700 + 预备金 ¥600 = ¥6,000。' },
  { title: '交付执行清单', action: '列出负责人和待确认项', result: '行政确认场地与雨天方案；组织者确认分组名单、饮食偏好和紧急联系人。确认后再发通知。' },
]

export const answerSample = {
  query: '虚构的星桥阅读室周六几点开放？可以带饮料吗？',
  text: '### 周六开放时间\n星桥阅读室周六 10:00–18:00 开放。\n### 饮料规则\n可带有盖饮料，公共阅览桌附近请勿饮用敞口饮料。',
  evidence: [
    { title: '《星桥阅读室开放时间》', quote: '周六、周日 10:00–18:00。' },
    { title: '《星桥阅览公约》', quote: '馆内可携带有盖饮料；公共阅览桌附近禁止使用敞口杯。' },
  ],
}

export const routerAnswers = [
  '机会成本就像你把最后一张电影票送给朋友：成本不仅是票价，还包括你本来也可以亲自看这场电影。',
  '你有一个小时，可以跑步、看书或休息。如果选择跑步，机会成本是你放弃的备选项里价值最高的那一个，比如读完一章书。',
]

export const sales = {
  mail: '王经理您好，建议先以一个订单同步场景验证 ERP 集成。我们会给出接口清单、试点范围和工作量，供双方核对。您周二或周四是否有 30 分钟参加技术对接？\n发送需人工确认。',
  summary: '约 80 万的方案验证阶段商机。主要卡点是实施周期、数据安全和 ERP 集成成本。当前资料不足以量化赢单概率，建议先确认技术验证和预算决策人。',
  next: '1. 约技术负责人确认 ERP 接口。\n2. 用单条订单验证同步和权限。\n3. 提交分阶段报价与验收标准。',
  risk: '低价竞品压缩议价空间，先对比部署、集成和运维总成本。安全要求尚未确认，先确认数据范围和测试权限。',
}

export const support = {
  reply: '您好，理解您希望尽快处理。按示例政策，定制刻字商品不适用无理由退货。如果商品存在质量问题或刻字错误，请提供订单号和照片，我们会安排人工核实并跟进。',
  agentHints: ['核对订单是否为定制商品及签收时间。', '区分无理由申请与质量问题，核实前无需承诺退款日期。', '客户已表达投诉意向，建议交给人工坐席继续跟进。'],
  category: '售后 · 定制商品退货争议',
  priority: '高',
  escalate: true,
}

export const processPlan = {
  steps: [
    { title: '核对商机', system: 'CRM', action: '读取已确认的报价、客户主体和联系人。', approval: false },
    { title: '生成合同草稿', system: 'ERP', action: '将报价与模板合并生成草稿，交业务方确认。', approval: false },
    { title: '发起签署', system: '电子签', action: '审核合同与收件人后，再向客户发送签署邀请。', approval: true },
    { title: '核对首款并通知', system: '财务系统、企业邮箱', action: '匹配收款凭证；确认金额和通知范围后发送状态。', approval: true },
  ],
  fallback: [
    { risk: '客户主体与历史记录不一致', handling: '暂停签署并退回销售核实。' },
    { risk: '回款金额与应收金额不一致', handling: '保留对账记录，交财务处理，待确认再更新商机。' },
  ],
}

const orderRows = [
  ['上海', 580, 'paid', true], ['上海', 260, 'paid', false],
  ['深圳', 440, 'paid', true], ['深圳', 380, 'paid', true],
  ['杭州', 490, 'paid', false], ['成都', 360, 'paid', true],
  ['武汉', 240, 'paid', false], ['广州', 180, 'paid', true],
  ['上海', 999, 'refunded', true],
]

export function biSample() {
  const grouped = new Map()
  for (const [city, amount, status, isNew] of orderRows) {
    if (status !== 'paid') continue
    const row = grouped.get(city) || { city, gross: 0, count: 0, newCount: 0 }
    row.gross += amount
    row.count++
    if (isNew) row.newCount++
    grouped.set(city, row)
  }
  const rows = [...grouped.values()].sort((a, b) => b.gross - a.gross).slice(0, 5)
  return {
    sql: [
      'SELECT u.city, SUM(o.amount) AS paid_amount,',
      "       1.0 * COUNT(DISTINCT CASE WHEN u.register_at >= CURRENT_DATE - INTERVAL '30 days'",
      '                         THEN u.user_id END) / NULLIF(COUNT(DISTINCT u.user_id), 0) AS new_user_rate',
      'FROM orders o JOIN users u ON o.user_id = u.user_id',
      "WHERE o.status = 'paid' AND o.created_at >= CURRENT_DATE - INTERVAL '30 days'",
      'GROUP BY u.city ORDER BY paid_amount DESC LIMIT 5;',
    ].join('\n'),
    dialect: 'PostgreSQL',
    explanation: '只计过去 30 天的已支付订单，按城市汇总、排序。新用户指近 30 天注册且付费的用户。演示数据的每行对应一位不同用户。',
    chart: { type: '柱状图', note: '按虚构订单在本地汇总。轴为城市与支付金额。' },
    rows,
  }
}

export const documentReview = {
  fields: [
    { name: '服务费', value: '人民币 60 万元', evidence: '服务费：人民币 60 万元，签订后 7 日内支付 100%。' },
    { name: '服务期限', value: '2026 年全年', evidence: '服务期：2026年1月1日至2026年12月31日。' },
    { name: '违约金', value: '合同总额的 30%', evidence: '违约金：任一方违约按合同总额 30% 支付。' },
  ],
  risks: [
    { level: '高', desc: '签约后需一次付清，示例节选未写明验收节点，建议人工复核付款条件。' },
    { level: '中', desc: '按合同总额计违约金，建议对照完整合同检查违约范围和补救条款。' },
  ],
  summary: '虚构技术服务合同，金额 60 万元，期限为 2026 年全年。建议优先复核付款与验收节点，再审查违约条款。',
}

export const platform = [
  '## 架构选型\n制度用带权限的知识库回答，账单金额只取经核身的账单系统。',
  '## System Prompt\n金额只引用账单接口字段；接口无结果时解释原因并转坐席。',
  '## 模型与成本\n普通制度问答走低成本模型；接口不稳定时启用规则模板和人工渠道。',
  '## 护栏与合规\n手机号和卡号脱敏。答复前校验身份、账期和币种。写入类动作由人工审批。',
  '## 评测与监控\n跟踪金额精确匹配率、有效引用率、正确转人工率和 P95 响应时长。',
  '## 上线与迭代\n先给坐席提供草稿，人工抽检通过后，从账单解释这个低风险场景小范围放量。',
].join('\n\n')

export const advisor = {
  product: {
    name: '知行 · 报销助手',
    positioning: '用可追溯的制度回答，减少员工反复咨询报销规则。',
    audience: '经常出差的员工、财务共享中心坐席',
    ui: '企业微信侧边栏与报销页面',
    features: '查询住宿与交通上限、引用原文、资料不足时转财务。',
    stage: '内部试点',
  },
  goal: '先减少重复咨询，试点期间跟踪有据回答率和正确转人工率。',
  result: {
    offline: true,
    recommended: 'rag',
    runnerUp: 'bizcopilot',
    why: '这是带制度证据的问答需求。提升可核验性和及时性，比增加可执行动作更优先。',
    runnerUpWhy: '规则覆盖稳定后，可在填单时提示缺漏。',
    diagnosis: [
      { title: '重复咨询已有明确边界', insight: '先覆盖住宿、交通和提单期限。' },
      { title: '答案必须可追溯', insight: '用版本明确的制度原文保证财务和员工看到同一套口径。' },
      { title: '例外情况需要人工处理', insight: '短期保留人工专线，记录未命中问题补齐知识。' },
    ],
    productProposal: '先以两份制度上线只读问答。每个关键信息附带原文引用，缺少报销凭证或制度依据时转财务。',
    demoIdea: '用企业知识库的差旅制度问住宿上限，再换成文档没有的海外出差问题，分别观察引用定位和拒答。',
    cautions: ['核对文档权限和生效日期。', '按正确答复与正确转人工分别统计。'],
  },
}
