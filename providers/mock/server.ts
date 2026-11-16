import { createServer } from 'node:http'

const model = 'mock-chat'
const answer = 'Um AI Gateway intermedeia chamadas entre clientes e provedores de IA.'

createServer(async (request, response) => {
  function send(status: number, payload: object) {
    response.writeHead(status, { 'Content-Type': 'application/json' })
    response.end(JSON.stringify(payload))
  }

  const path = request.url?.split('?')[0]
  if (request.method === 'GET' && path === '/v1/models') {
    send(200, {
      object: 'list',
      data: [{ id: model, object: 'model', created: 0, owned_by: 'lab' }],
    })
    return
  }

  if (request.method !== 'POST' || path !== '/v1/chat/completions') {
    send(404, { error: { message: 'Endpoint not found', type: 'invalid_request_error' } })
    return
  }

  let body
  try {
    const chunks = []
    let size = 0
    for await (const chunk of request) {
      size += chunk.length
      if (size > 65536) {
        send(413, { error: { message: 'Request too large', type: 'invalid_request_error' } })
        return
      }
      chunks.push(chunk)
    }
    body = JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    send(400, { error: { message: 'Invalid JSON', type: 'invalid_request_error' } })
    return
  }

  if (body?.model !== model || !Array.isArray(body.messages) || !body.messages.length || body.stream) {
    send(400, { error: { message: 'Expected mock-chat, messages and a non-streaming request', type: 'invalid_request_error' } })
    return
  }

  console.log(JSON.stringify({ path, model: body.model, messages: body.messages.length, temperature: body.temperature }))
  send(200, {
    id: 'chatcmpl-lab',
    object: 'chat.completion',
    created: 0,
    model,
    choices: [{ index: 0, message: { role: 'assistant', content: answer }, finish_reason: 'stop' }],
    usage: { prompt_tokens: 12, completion_tokens: 14, total_tokens: 26 },
  })
}).listen(Number(process.env.PORT ?? 3000), process.env.HOST ?? '127.0.0.1')
