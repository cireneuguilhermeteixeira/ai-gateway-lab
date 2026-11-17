import { readFileSync } from 'node:fs'

const response = await fetch('http://127.0.0.1:4102/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    ...JSON.parse(readFileSync(new URL('../request.json', import.meta.url), 'utf8')),
    model: 'openai/mock-chat',
  }),
  signal: AbortSignal.timeout(15000),
})
console.log(await response.text())
if (!response.ok) process.exitCode = 1
