import { readFileSync } from 'node:fs'

if (!process.env.LITELLM_MASTER_KEY) throw new Error('Set LITELLM_MASTER_KEY')

const response = await fetch('http://127.0.0.1:4101/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${process.env.LITELLM_MASTER_KEY}`,
  },
  body: readFileSync(new URL('../request.json', import.meta.url), 'utf8'),
  signal: AbortSignal.timeout(15000),
})
console.log(await response.text())
if (!response.ok) process.exitCode = 1
