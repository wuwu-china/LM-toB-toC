import Anthropic from '@anthropic-ai/sdk'
import OpenAI from 'openai'
import { PROVIDERS } from '../src/modelConfig.js'

const LOOPBACK = new Set(['localhost', '127.0.0.1', '[::1]'])
const safeFetch = (url, options) => fetch(url, { ...options, redirect: 'error' })

export function resolve(b = {}) {
  return { provider: b?.provider || 'openai', model: typeof b?.model === 'string' ? b.model.trim() : '' }
}

function connection(b = {}) {
  const { provider } = resolve(b)
  if (!Object.hasOwn(PROVIDERS, provider)) throw new Error('请选择有效的服务连接。')
  const preset = PROVIDERS[provider]
  const supplied = typeof b.baseURL === 'string' ? b.baseURL.trim() : ''
  let url
  try { url = new URL(supplied || preset.baseURL) }
  catch { throw new Error('请输入有效的 API 基础地址。') }
  const local = LOOPBACK.has(url.hostname)
  if ((url.protocol !== 'https:' && !(local && url.protocol === 'http:')) || url.username || url.password || url.search || url.hash) {
    throw new Error('API 地址须为 HTTPS（本机回环地址可用 HTTP），且不能包含凭据、查询参数或片段。')
  }
  let baseURL = url.href.replace(/\/+$/, '')
  if (provider === 'anthropic') baseURL = baseURL.replace(/\/v1$/, '')
  if (provider === 'deepseek' && baseURL === 'https://api.deepseek.com') baseURL = preset.baseURL
  // Keep server credentials bound to the preset endpoint.
  const official = baseURL === preset.baseURL
  const apiKey = (typeof b.apiKey === 'string' && b.apiKey.trim()) || (official && process.env[preset.env])
  if (!apiKey && !local) throw new Error('请输入 API Key。官方地址也可以使用服务端环境变量。')
  const options = { baseURL, timeout: 60_000, maxRetries: 0, fetch: safeFetch }
  return { provider, options, apiKey: apiKey || '' }
}

export function anthropicClient(b) {
  const { provider, options, apiKey } = connection(b)
  if (provider !== 'anthropic') throw new Error('此功能需要 Anthropic Messages 接口。')
  return new Anthropic({ ...options, apiKey, authToken: null })
}

function openaiClient(b) {
  const { options, apiKey } = connection(b)
  return new OpenAI({ ...options, apiKey: apiKey || 'local', organization: null, project: null, defaultHeaders: apiKey ? {} : { Authorization: null } })
}

export async function listModels(b) {
  const { provider } = resolve(b)
  const request = { timeout: 12_000 }
  const page = provider === 'anthropic'
    ? await anthropicClient(b).models.list({ limit: 100 }, request)
    : await openaiClient(b).models.list(request)
  const models = new Map()
  for await (const item of page) {
    if (typeof item?.id === 'string' && item.id) {
      models.set(item.id, { id: item.id, name: item.display_name || item.name || item.id })
    }
  }
  return [...models.values()]
}

function selectedModel(b) {
  const { model } = resolve(b)
  if (!model) throw new Error('请在「模型设置」中选择或填写模型 ID。')
  return model
}

function instructions(b) {
  if (!b.format?.schema) return b.system
  return [b.system, '只输出一个 JSON 对象，符合以下 JSON Schema，不要额外说明：', JSON.stringify(b.format.schema)].filter(Boolean).join('\n')
}

function responsesParams(b, maxTokens) {
  return { model: selectedModel(b), instructions: instructions(b), input: b.messages, max_output_tokens: maxTokens, store: false }
}

function chatParams(b, maxTokens) {
  const system = instructions(b)
  const model = selectedModel(b)
  const messages = system ? [{ role: 'system', content: system }, ...b.messages] : b.messages
  return { model, messages, max_tokens: maxTokens }
}

function anthropicParams(b, maxTokens) {
  const official = !b.baseURL || b.baseURL.replace(/\/+$/, '').replace(/\/v1$/, '') === PROVIDERS.anthropic.baseURL
  const params = { model: selectedModel(b), max_tokens: maxTokens, messages: b.messages }
  if (b.system || b.format) params.system = official ? b.system : instructions(b)
  if (b.format && official) params.output_config = { format: b.format }
  return params
}

export async function* streamText(b) {
  const { provider } = resolve(b)
  const maxTokens = b.max_tokens || 4096
  if (provider === 'anthropic') {
    const stream = anthropicClient(b).messages.stream(anthropicParams(b, maxTokens))
    for await (const ev of stream) {
      if (ev.type === 'content_block_delta' && ev.delta.type === 'text_delta') yield ev.delta.text
    }
  } else if (provider === 'openai') {
    const stream = await openaiClient(b).responses.create({ ...responsesParams(b, maxTokens), stream: true })
    for await (const ev of stream) {
      if (ev.type === 'response.output_text.delta') yield ev.delta
      if (ev.type === 'error' || ev.type === 'response.failed') throw new Error('模型生成失败，请检查当前模型和连接。')
    }
  } else {
    const stream = await openaiClient(b).chat.completions.create({ ...chatParams(b, maxTokens), stream: true })
    for await (const chunk of stream) {
      const text = chunk.choices?.[0]?.delta?.content
      if (text) yield text
    }
  }
}

export async function completeText(b) {
  const { provider } = resolve(b)
  const maxTokens = b.max_tokens || 2048
  if (provider === 'anthropic') {
    const client = anthropicClient(b)
    const params = anthropicParams(b, maxTokens)
    try {
      const result = await client.messages.create(params)
      return result.content.filter((part) => part.type === 'text').map((part) => part.text).join('')
    } catch (error) {
      if (!params.output_config || error.status !== 400 || !/output_config|structured output|json.schema/i.test(error.message)) throw error
      delete params.output_config
      const result = await client.messages.create({ ...params, system: instructions(b) })
      return result.content.filter((part) => part.type === 'text').map((part) => part.text).join('')
    }
  }
  if (provider === 'openai') {
    const result = await openaiClient(b).responses.create(responsesParams(b, maxTokens))
    return result.output_text ?? (result.output || []).flatMap((item) =>
      item.type === 'message' ? (item.content || []).filter((part) => part.type === 'output_text').map((part) => part.text) : []
    ).join('')
  }
  const result = await openaiClient(b).chat.completions.create(chatParams(b, maxTokens))
  return result.choices?.[0]?.message?.content || ''
}
