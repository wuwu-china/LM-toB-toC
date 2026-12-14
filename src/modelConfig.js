const KEY = 'llm_model_config_v2'
const LEGACY_KEY = 'llm_model_config_v1'
export const IS_HOSTED_DEMO = import.meta.env.MODE === 'hosted'

export const PROVIDERS = {
  openai: { label: 'OpenAI', protocol: 'Responses API', baseURL: 'https://api.openai.com/v1', env: 'OPENAI_API_KEY' },
  anthropic: { label: 'Claude (Anthropic)', protocol: 'Messages API', baseURL: 'https://api.anthropic.com', env: 'ANTHROPIC_API_KEY' },
  deepseek: { label: 'DeepSeek', protocol: 'Chat Completions', baseURL: 'https://api.deepseek.com/v1', env: 'DEEPSEEK_API_KEY' },
  kimi: { label: 'Kimi (Moonshot)', protocol: 'Chat Completions', baseURL: 'https://api.moonshot.cn/v1', env: 'MOONSHOT_API_KEY' },
  compatible: { label: '自定义兼容接口', protocol: 'Chat Completions', baseURL: '', env: '' },
}

const validProvider = (provider) => Object.hasOwn(PROVIDERS, provider)
const emptyConfig = (provider) => ({ provider, model: '', apiKey: '', baseURL: '', models: [] })

function readState() {
  if (IS_HOSTED_DEMO) return { active: 'openai', profiles: {} }
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    if (validProvider(saved?.active) && saved.profiles) return saved
    const old = JSON.parse(localStorage.getItem(LEGACY_KEY))
    if (validProvider(old?.provider)) {
      const { provider, model = '', apiKey = '', baseURL = '' } = old
      const retired = provider === 'deepseek' && ['deepseek-chat', 'deepseek-reasoner'].includes(model)
      return { active: provider, profiles: { [provider]: { model: retired ? '' : model, apiKey, baseURL: provider === 'anthropic' ? '' : baseURL } } }
    }
  } catch {}
  return { active: 'openai', profiles: {} }
}

export function getConfig(provider) {
  const { active, profiles } = readState()
  const id = validProvider(provider) ? provider : active
  return { ...emptyConfig(id), ...profiles[id] }
}

export function setConfig({ provider, model, apiKey, baseURL, models }) {
  const { profiles } = readState()
  profiles[provider] = { model: model.trim(), apiKey: apiKey.trim(), baseURL: baseURL.trim(), models }
  localStorage.setItem(KEY, JSON.stringify({ active: provider, profiles }))
  localStorage.removeItem(LEGACY_KEY)
}

export function modelOptions() {
  const { active, profiles } = readState()
  return [active, ...Object.keys(profiles).filter((id) => id !== active && validProvider(id))].flatMap((provider) => {
    const { model, models } = getConfig(provider)
    if (!model) return []
    return [...new Set([model, ...models])].map((id) => ({ provider, id }))
  })
}

export function withConfig(body = {}) {
  const { provider, model, apiKey, baseURL } = getConfig(body.provider)
  return { apiKey, baseURL, ...body, provider: body.provider || provider, model: body.model || model }
}
