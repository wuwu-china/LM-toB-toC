import { Link, useSearchParams } from 'react-router-dom'
import { byId } from '../paradigms.js'
import './ParadigmMap.css'

const GROUPS = [
  { title: '理解与响应', caption: '给出信息或反馈', business: ['rag', 'support', 'bi'], consumer: ['chat', 'companion', 'answer'] },
  { title: '协作与创作', caption: '产出供人修改', business: ['bizcopilot', 'docintel'], consumer: ['create', 'copilot'] },
  { title: '规划与执行', caption: '接手多步任务', business: ['bizagent'], consumer: ['agent'] },
  { title: '分发与治理', caption: '组织模型能力', business: ['platform'], consumer: ['router'] },
]

const NOTES = {
  rag: [
    '员工常问的问题经常散落在手册、知识库和历史工单里。先做一类制度问答，让关键结论能回到原文。',
    '文档权限和版本在检索时生效。证据缺失、过期或冲突时，交给制度负责人处理。',
    '准确引用率、无依据时的正确拒答率。',
  ],
  support: [
    '用订单状态和政策处理高频售后。先做一个工单类型的坐席草稿，再用真实接管数据决定自动化范围。',
    '政策冲突、投诉和例外退款由坐席接手。交接时带上已核对的信息与证据。',
    '客户确认解决率、误承诺率、转人工后的重复询问率。',
  ],
  bi: [
    '适合把常用经营指标开放给业务人员自助查询。先为高频问题配好指标口径和已验证查询。',
    '按用户权限读取数据。遇到「收入」等口径歧义时先确认定义，再运行查询。',
    '结果与标准报表的一致率、口径澄清后完成率。',
  ],
  chat: [
    '当问题类型多、难以提前设计表单时，通用对话是低门槛入口。先验证用户是否能从第一轮回答继续完成任务。',
    '保留停用生成和清空会话的入口。缺少必要信息时，助手应当澄清问题。',
    '首轮任务完成率、重试率、首字延迟。',
  ],
  companion: [
    '适合用户在不同情境下反复与同一角色互动。角色语气、互动节奏和记忆比回答覆盖面更重要。',
    '用户可以查看或清除记忆。安全与越界场景单独评测，避免用留存掩盖风险。',
    '人设一致率、主动回访率、安全场景通过率。',
  ],
  answer: [
    '当用户为查证一个问题要打开多个页面时，结构化答案可以压缩查找时间。让每个关键判断都能溯源。',
    '标明资料时效与冲突。来源不足时说明缺口，让用户能够继续核查。',
    '引用支持结论的比例、核实任务耗时。',
  ],
  bizcopilot: [
    '在 CRM 或业务系统里读当前对象、补齐上下文、给出下一步。选一项高频操作检验价值，例如拟写商机跟进。',
    '写回前让人审核变更，沿用宿主系统权限并保留审计记录。',
    '建议采纳率、单次操作时长、异常写回次数。',
  ],
  docintel: [
    '适合大量重复表单、发票或合同的抽取与审阅。先从一种版式和几个关键字段起步。',
    '每个关键字段标出页码或原文位置。低置信或高风险字段进入人工复核。',
    '关键字段准确率、人工复核率、每份文档处理时长。',
  ],
  create: [
    '用户愿意反复调整的文案、图像和草稿适合做成可迭代产物。把版本、局部修改和导出做成一条流程。',
    '用户决定采用哪个版本。提供对比、撤销和核查素材来源的入口。',
    '产物采纳率、从首次生成到可用产物的时长。',
  ],
  copilot: [
    '适合本来就发生在主界面的高频操作，例如改写选区、解释术语或补全表单。直接带入现场上下文。',
    '给出可预览的修改，用户确认后应用，并允许撤销。',
    '应用率、应用后撤销率、原任务完成耗时。',
  ],
  bizagent: [
    '当流程已有明确规则且跨多个系统时，先跑通一个可验证的流程，如合同草稿到签署申请。',
    '付款、对外发送、写回等动作由系统强制审批。失败要能暂停、重试与追溯。',
    '端到端完成率、重复执行率、人工接管耗时。',
  ],
  agent: [
    '用户能描述目标、步骤因任务而异时，用代理交付可验收的成果，例如研究摘要或计划书。',
    '展示计划、进度与中间产物。涉及不可逆动作时等用户确认，并支持中止。',
    '成果验收率、失败后恢复率、每成功任务成本。',
  ],
  platform: [
    '当多个业务团队反复接入模型、做评测与监控时，平台化才有共同收益。先统一高频能力。',
    '统一模型权限、配额、审计和发布门槛。业务团队仍负责本场景的验收标准。',
    '新应用接入耗时、评测覆盖率、故障恢复时间。',
  ],
  router: [
    '当不同模型的质量、延迟和成本差异会影响任务结果时，聚合有价值。先用同一组任务验证差异。',
    '让用户看到实际使用的模型与回退原因，明确上下文和隐私的传递范围。',
    '质量达标率、每成功任务成本、回退后成功率。',
  ],
}

function ParadigmNodes({ ids, selectedId, onSelect }) {
  return (
    <div className="paradigm-map-nodes">
      {ids.map((id) => {
        const item = byId(id)
        return (
          <button key={id} type="button" data-paradigm={id} className="paradigm-map-node"
            aria-pressed={id === selectedId} aria-controls="paradigm-map-detail" onClick={() => onSelect(id)}>
            <span className="paradigm-map-dot" aria-hidden="true" />
            {item.title}
          </button>
        )
      })}
    </div>
  )
}

export default function ParadigmMap() {
  const [params, setParams] = useSearchParams()
  const requested = params.get('paradigm')
  const selectedId = Object.hasOwn(NOTES, requested) ? requested : 'rag'
  const selected = byId(selectedId)
  const [scenario, boundary, measurement] = NOTES[selectedId]

  function select(id) {
    setParams({ paradigm: id }, { replace: true })
  }

  return (
    <main className="paradigm-map" aria-labelledby="paradigm-map-title">
      <header className="paradigm-map-header">
        <h1 id="paradigm-map-title">LLM 产品范式地图</h1>
        <p>把 B 端与 C 端放在同一张图里，按模型承担的工作来选产品形态。</p>
      </header>

      <div className="paradigm-map-layout">
        <div className="paradigm-map-board">
          <table className="paradigm-map-table" aria-label="按模型职责对比 B 端和 C 端范式">
            <colgroup><col className="paradigm-map-role" /><col /><col /></colgroup>
            <thead>
              <tr>
                <th scope="col">模型职责</th>
                <th scope="col">B 端<span>业务流程与结果</span></th>
                <th scope="col">C 端<span>个人任务与体验</span></th>
              </tr>
            </thead>
            <tbody>
              {GROUPS.map(({ title, caption, business, consumer }) => (
                <tr key={title}>
                  <th scope="row">{title}<span>{caption}</span></th>
                  <td><ParadigmNodes ids={business} selectedId={selectedId} onSelect={select} /></td>
                  <td><ParadigmNodes ids={consumer} selectedId={selectedId} onSelect={select} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="paradigm-map-note">同一产品可以组合多个范式。先确定首个用户任务，再选择 AI 要承担的职责。</p>
        </div>

        <aside className="paradigm-map-detail" id="paradigm-map-detail" data-paradigm={selectedId} aria-labelledby="paradigm-map-selected">
          <div aria-live="polite">
            <span className="paradigm-map-category">{selected.category === 'toB' ? 'B 端' : 'C 端'} · {selected.en}</span>
            <h2 id="paradigm-map-selected">{selected.title}</h2>
            <dl>
              <div><dt>适合做什么</dt><dd>{scenario}</dd></div>
              <div><dt>人和系统各管什么</dt><dd>{boundary}</dd></div>
              <div><dt>先验证什么</dt><dd>{measurement}</dd></div>
            </dl>
          </div>
          <div className="paradigm-map-actions">
            <Link className="primary" to={`/p/${selectedId}`}>体验 Demo</Link>
            <Link className="guide-link" to={`/guide/${selectedId}`}>阅读方法论</Link>
          </div>
        </aside>
      </div>
    </main>
  )
}
