import { useEffect, useRef, useState } from 'react'
import { streamChat, streamDemo } from './api.js'
import { Spinner } from './components.jsx'

const SANDBOX = 'allow-scripts allow-forms allow-popups allow-modals'
// Generated pages can send prompts through the bridge without reading model credentials.
const BOOT = `<script>
window.AI = function(prompt, opts){
  opts = opts || {};
  return new Promise(function(resolve, reject){
    var channel = new MessageChannel();
    channel.port1.onmessage = function(event){
      var result = event.data;
      if(result.error || result.done){
        channel.port1.close();
        if(result.error) reject(new Error(result.error));
        else resolve(result.text);
      }else if(opts.onToken){ opts.onToken(result.text); }
    };
    var host = window.parent === window ? window.opener : window.parent;
    if(!host){ channel.port1.close(); reject(new Error('请从工作台打开预览')); return; }
    host.postMessage({type:'paradigm-ai',prompt:String(prompt),system:opts.system,maxTokens:opts.max_tokens}, '*', [channel.port2]);
  });
};
<\/script>`

function clean(html) {
  let h = (html || '').trim()
  const m = h.match(/```(?:html)?\s*([\s\S]*?)```\s*$/)
  if (m) h = m[1].trim()
  // drop any stray prose before the first tag
  const lt = h.indexOf('<')
  if (lt > 0) h = h.slice(lt)
  return h
}

function buildDoc(html) {
  const theme = getComputedStyle(document.documentElement)
  const bg = theme.getPropertyValue('--bg').trim()
  const text = theme.getPropertyValue('--text').trim()
  return (
    '<!doctype html><html><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<style>*{box-sizing:border-box}body{margin:0;background:' + bg + ';color:' + text +
    ';font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif}</style></head><body>' +
    BOOT + clean(html) + '</body></html>'
  )
}

export default function DemoSandbox({ spec, paradigm, productName }) {
  const [html, setHtml] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [chars, setChars] = useState(0)
  const [showCode, setShowCode] = useState(false)

  const frame = useRef(null)
  const popout = useRef(null)
  useEffect(() => {
    const pending = new Set()
    const handle = async (event) => {
      const fromInline = frame.current && event.source === frame.current.contentWindow
      const fromPopout = popout.current && event.source === popout.current.source
      const { data, ports } = event
      if ((!fromInline && !fromPopout) || data?.type !== 'paradigm-ai' || !ports[0]) return
      const port = ports[0]
      const controller = new AbortController()
      pending.add(controller)
      try {
        const text = await streamChat({
          messages: [{ role: 'user', content: String(data.prompt || '').slice(0, 12000) }],
          system: typeof data.system === 'string' ? data.system.slice(0, 4000) : undefined,
          max_tokens: Math.min(2048, Math.max(1, Math.floor(Number(data.maxTokens) || 800))),
          signal: controller.signal,
          onText: (text) => port.postMessage({ text }),
        })
        port.postMessage({ done: true, text })
      } catch (error) {
        port.postMessage({ error: error.message })
      } finally {
        pending.delete(controller)
        port.close()
      }
    }
    window.addEventListener('message', handle)
    return () => {
      window.removeEventListener('message', handle)
      pending.forEach((controller) => controller.abort())
    }
  }, [])

  const gen = async () => {
    if (busy) return
    setBusy(true); setErr(''); setHtml(''); setChars(0); setShowCode(false)
    try {
      const full = await streamDemo({ spec, paradigm, productName, onText: (f) => setChars(f.length) })
      setHtml(full)
    } catch (e) {
      setErr(e.message || String(e))
    } finally {
      setBusy(false)
    }
  }

  const openNew = () => {
    const popup = window.open('', '_blank')
    if (!popup) { setErr('浏览器阻止了预览窗口，请允许弹窗后重试。'); return }
    const preview = popup.document.createElement('iframe')
    preview.title = '生成的 Demo'
    preview.setAttribute('sandbox', SANDBOX)
    preview.style.cssText = 'display:block;width:100%;height:100vh;border:0'
    popup.document.title = '生成的 Demo'
    popup.document.body.style.margin = '0'
    popup.document.body.replaceChildren(preview)
    const source = preview.contentWindow
    popout.current = { source }
    popup.addEventListener('message', (event) => {
      if (event.source === source && event.data?.type === 'paradigm-ai' && event.ports[0]) {
        window.dispatchEvent(new MessageEvent('message', {
          data: event.data, source, ports: event.ports,
        }))
      }
    })
    preview.srcdoc = buildDoc(html)
  }

  return (
    <div className="demo-sandbox">
      {!html && !busy && (
        <button className="primary demo-build-btn" onClick={gen}>🛠️ 把这个 Demo 做出来（真实可交互）</button>
      )}
      {busy && <div className="demo-gen"><Spinner label={`正在生成可交互 Demo${chars ? `（已 ${chars} 字）` : ''}`} /></div>}
      {err && <div className="error-box">⚠️ {err}</div>}
      {html && !busy && (
        <div className="demo-live">
          <div className="demo-bar">
            <span className="demo-bar-title">▶ 可交互原型 · 内部 AI 真实调用当前模型</span>
            <div className="demo-bar-actions">
              <button onClick={() => setShowCode((s) => !s)}>{showCode ? '看预览' : '</> 代码'}</button>
              <button onClick={openNew}>⤢ 新窗口</button>
              <button onClick={gen}>🔄 重做</button>
            </div>
          </div>
          {showCode ? (
            <pre className="demo-code">{clean(html)}</pre>
          ) : (
            <iframe
              className="demo-frame"
              title="生成的 Demo"
              ref={frame}
              sandbox={SANDBOX}
              srcDoc={buildDoc(html)}
            />
          )}
        </div>
      )}
    </div>
  )
}
