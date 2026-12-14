import { routerAnswers } from '../demoSamples.js'
import { useState } from 'react'
import { DemoShell, Rich, Spinner } from '../components.jsx'
import { streamChat } from '../api.js'

import { modelOptions, PROVIDERS } from '../modelConfig.js'

const keyFor = ({ provider, id }) => JSON.stringify([provider, id])

function Picker({ options, value, onChange, side, disabled }) {
  return (
    <select aria-label={side === 'l' ? '左侧模型' : '右侧模型'} value={value} onChange={(e) => onChange(e.target.value)}
      className={['picker', side].join(' ')} disabled={disabled || !options.length}>
      <option value="" disabled>选择模型</option>
      {options.map((item) => (
        <option key={keyFor(item)} value={keyFor(item)}>{PROVIDERS[item.provider].label} · {item.id}</option>
      ))}
    </select>
  )
}

const SAMPLES = ['用一个比喻解释什么是「机会成本」', '写一句话的科幻小说', '反驳「努力一定有回报」']

export default function RouterDemo({ onOpenSettings }) {
  const options = modelOptions()
  const [left, setLeft] = useState('')
  const [right, setRight] = useState('')
  const leftModel = options.find((item) => keyFor(item) === left) || options[0]
  const rightModel = options.find((item) => keyFor(item) === right) || options.find((item) => item !== leftModel)
  const ready = leftModel && rightModel && leftModel !== rightModel
  const [prompt, setPrompt] = useState('')
  const [outL, setOutL] = useState('')
  const [outR, setOutR] = useState('')
  const [busy, setBusy] = useState(false)

  const [offline, setOffline] = useState(false)
  const showSample = () => {
    setPrompt(SAMPLES[0])
    setOutL(routerAnswers[0])
    setOutR(routerAnswers[1])
    setOffline(true)
  }

  const run = async (p) => {
    const text = (p ?? prompt).trim()
    if (!text || busy || !ready) return
    setOffline(false)
    setPrompt(text)
    setBusy(true)
    setOutL('')
    setOutR('')
    const one = ({ id, provider }, set) =>
      streamChat({
        system: '简洁地用中文回答。',
        messages: [{ role: 'user', content: text }],
        model: id,
        provider,
        onText: (full) => set(full),
      }).catch((e) => set(`⚠️ ${e.message || e}`))
    await Promise.all([one(leftModel, setOutL), one(rightModel, setOutR)])
    setBusy(false)
  }

  return (
    <DemoShell
      id="router" offline={offline} onSample={showSample} sampleDisabled={busy}
      intro="自己不做模型，卡在用户和模型中间做分发。同一个 prompt 路由到两个模型（可跨已配置的服务商）并排对比 —— 这就是聚合层的核心价值与软肋。"
    >
      <div className="router">
        {offline && onOpenSettings && <button className="ghost" onClick={() => { setOffline(false); setOutL(''); setOutR('') }}>切回真实模型</button>}
        {!offline && onOpenSettings && options.length < 2 && (
          <div className="cfg-note router-config-note">
            <span>选两个模型即可对比。可以从同一连接读取模型，也可以保存不同服务商的连接。</span>
            <button className="ghost" onClick={onOpenSettings}>打开模型设置</button>
          </div>
        )}
        <div className="answer-bar">
          <input
            value={prompt}
            placeholder="输入一个 prompt，同时发给两个模型对比…"
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && run()}
          />
          <button className="primary" disabled={busy || !ready || !prompt.trim()} onClick={() => run()}>
            {busy ? '生成中…' : '并排对比'}
          </button>
        </div>
        {!outL && !outR && !busy && (
          <div className="chips">
            {SAMPLES.map((s) => (
              <button key={s} disabled={!ready} onClick={() => run(s)}>{s}</button>
            ))}
          </div>
        )}
        <div className="versus">
          {[
            { v: leftModel ? keyFor(leftModel) : '', set: setLeft, out: outL, side: 'l' },
            { v: rightModel ? keyFor(rightModel) : '', set: setRight, out: outR, side: 'r' },
          ].map((c) => (
            <div className="vs-col" key={c.side}>
              {offline ? <div className="picker">{c.side === 'l' ? '示例 A · 一句话' : '示例 B · 情境展开'}</div> : <Picker options={options} value={c.v} onChange={c.set} side={c.side} disabled={busy} />}
              <div className="vs-out">
                {c.out ? <Rich text={c.out} /> : busy ? <Spinner label="" /> : <div className="placeholder">等待输出</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </DemoShell>
  )
}
