import { readFileSync } from 'node:fs'

const response = await fetch('http://127.0.0.1:4104/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: readFileSync(new URL('../request.json', import.meta.url), 'utf8'),
  signal: AbortSignal.timeout(15000),
})
console.log(await response.text())
if (!response.ok) process.exitCode = 1
