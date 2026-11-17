const { OPENAI_API_KEY, OPENAI_MODEL, LAB_ALLOW_PAID } = process.env

if (LAB_ALLOW_PAID !== '1' || !OPENAI_API_KEY || !OPENAI_MODEL) {
  throw new Error('Set LAB_ALLOW_PAID=1, OPENAI_MODEL and OPENAI_API_KEY before a paid request')
}

const response = await fetch('https://api.openai.com/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${OPENAI_API_KEY}`,
  },
  body: JSON.stringify({
    model: OPENAI_MODEL,
    messages: [{ role: 'user', content: 'O que é um AI Gateway?' }],
    max_completion_tokens: 64,
  }),
  signal: AbortSignal.timeout(15000),
})
console.log(await response.text())
if (!response.ok) process.exitCode = 1
