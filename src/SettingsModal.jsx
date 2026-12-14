import { useEffect, useRef, useState } from 'react'
import { PROVIDERS, getConfig, setConfig } from './modelConfig.js'
import { discoverModels, testConnection } from './api.js'

export default function SettingsModal({ onClose }) {
  const dialog = useRef(null)
  const [cfg, setCfg] = useState(() => getConfig())
  const [models, setModels] = useState([])
  const [catalog, setCatalog] = useState(null)
  const [test, setTest] = useState(null)
  const [request, setRequest] = useState(0)
  const testing = useRef(null)
  const provider = PROVIDERS[cfg.provider]
  const connectionReady = Boolean((cfg.baseURL.trim() || provider.baseURL))
  const canSave = connectionReady && Boolean(cfg.model.trim())

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => { element.close(); testing.current?.abort() }
  }, [])

  useEffect(() => {
    if (!connectionReady || (!cfg.apiKey.trim() && !request)) return
    const abort = new AbortController()
    const timer = setTimeout(async () => {
      setCatalog({ state: 'busy', text: '正在读取模型…' })
      try {
        const result = await discoverModels(cfg, abort.signal)
        if (abort.signal.aborted) return
        setModels(result)
        setCfg((c) => ({ ...c, models: result.map((item) => item.id) }))
        setCatalog({
          state: 'ready',
          text: result.length ? `已读取 ${result.length} 个模型。请选择用于文本生成的模型。` : '接口未返回模型，可以手动输入模型 ID。',
        })
      } catch (error) {
        if (!abort.signal.aborted) setCatalog({ state: 'bad', text: `${error.message} 也可手动输入模型 ID。` })
      }
    }, request ? 0 : 650)
    return () => { clearTimeout(timer); abort.abort() }
  }, [cfg.provider, cfg.apiKey, cfg.baseURL, connectionReady, request])

  const edit = (patch, changeConnection = false) => {
    testing.current?.abort()
    setTest(null)
    if (changeConnection) {
      setModels([])
      setCatalog(null)
      setRequest(0)
    }
    setCfg((c) => ({ ...c, ...(changeConnection ? { models: [] } : {}), ...patch }))
  }

  const runTest = async () => {
    const abort = new AbortController()
    testing.current?.abort()
    testing.current = abort
    setTest({ state: 'busy', text: '正在向所选模型发送测试请求…' })
    try {
      const { text } = await testConnection(cfg, abort.signal)
      if (!abort.signal.aborted) setTest({ state: 'ok', text: `连接成功 · ${text}` })
    } catch (error) {
      if (!abort.signal.aborted) setTest({ state: 'bad', text: error.message })
    }
  }

  const save = (event) => {
    event.preventDefault()
    if (!canSave) return
    try {
      setConfig(cfg)
      onClose()
    } catch {
      setTest({ state: 'bad', text: '浏览器无法保存配置。请检查站点存储设置。' })
    }
  }

  const choices = models.length ? models : cfg.models.map((id) => ({ id, name: id }))

  return (
    <dialog className="modal model-settings" ref={dialog} aria-labelledby="model-settings-title"
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <form className="model-form" onSubmit={save} autoComplete="off">
        <div className="modal-head">
          <div>
            <h2 id="model-settings-title">模型设置</h2>
            <p className="modal-sub">连接模型 API，选择工作台使用的默认模型。</p>
          </div>
          <button type="button" className="modal-x" aria-label="关闭模型设置" onClick={onClose}>✕</button>
        </div>

        <label className="cfg-label" htmlFor="model-provider">服务连接</label>
        <select id="model-provider" className="cfg-input" value={cfg.provider}
          onChange={(e) => edit(getConfig(e.target.value), true)}>
          {Object.entries(PROVIDERS).map(([id, item]) => <option key={id} value={id}>{item.label}</option>)}
        </select>
        <p className="cfg-help">{provider.protocol}</p>

        <label className="cfg-label" htmlFor="model-base-url">API 基础地址</label>
        <input id="model-base-url" className="cfg-input" type="url" value={cfg.baseURL}
          placeholder={provider.baseURL || 'https://你的服务地址/v1'} required={!provider.baseURL} spellCheck={false}
          onChange={(e) => edit({ baseURL: e.target.value }, true)} />

        <label className="cfg-label" htmlFor="model-api-key">API Key</label>
        <input id="model-api-key" className="cfg-input" type="password" value={cfg.apiKey} autoComplete="new-password"
          placeholder={provider.env ? '输入 API Key，或使用服务端配置' : '输入接口所需的 API Key'}
          onChange={(e) => edit({ apiKey: e.target.value }, true)} />
        <p className="cfg-help">点击保存后，填写的 Key 会保存在此浏览器。{provider.env && '使用官方地址时，可留空并由服务端提供。'}</p>

        <div className="model-choice">
          <div className="model-choice-head">
            <label className="cfg-label" htmlFor="model-id">模型 ID</label>
            <button className="ghost" type="button" onClick={() => setRequest((n) => n + 1)}
              disabled={!connectionReady || catalog?.state === 'busy'}>
              {catalog?.state === 'busy' ? '读取中…' : '读取模型列表'}
            </button>
          </div>
          <input id="model-id" className="cfg-input" value={cfg.model} placeholder="从列表选择或手动输入"
            required spellCheck={false} onChange={(e) => edit({ model: e.target.value })} />
          {choices.length > 0 && (
            <select className="cfg-input model-catalog" aria-label="可用模型" value=""
              onChange={(e) => edit({ model: e.target.value })}>
              <option value="" disabled>从服务端返回的模型中选择</option>
              {choices.map(({ id, name }) => <option value={id} key={id}>{name === id ? id : `${name} · ${id}`}</option>)}
            </select>
          )}
          {catalog && <p className={catalog.state === 'bad' ? 'test-result bad' : 'cfg-help'} role="status">{catalog.text}</p>}
        </div>

        {test && <p className={test.state === 'busy' ? 'cfg-help' : `test-result ${test.state}`} role="status">{test.text}</p>}
        <div className="modal-actions">
          <button type="button" className="ghost" onClick={runTest} disabled={!canSave || test?.state === 'busy'}>
            {test?.state === 'busy' ? '测试中…' : '测试连接'}
          </button>
          <button type="submit" className="primary" disabled={!canSave}>保存并启用</button>
        </div>
      </form>
    </dialog>
  )
}
