import { readFileSync } from 'node:fs'

const response = await fetch('http://portkey:8787/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-portkey-provider': 'openai',
    'x-portkey-custom-host': 'http://mock:3000/v1',
    Authorization: 'Bearer lab-placeholder',
  },
  body: readFileSync(new URL('../request.json', import.meta.url), 'utf8'),
  signal: AbortSignal.timeout(15000),
})
console.log(await response.text())
if (!response.ok) process.exitCode = 1
