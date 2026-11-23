const { LAB_ALLOW_PAID, LITELLM_API_KEY } = process.env

if (LAB_ALLOW_PAID !== '1' || !LITELLM_API_KEY) {
  throw new Error('Set LAB_ALLOW_PAID=1 and LITELLM_API_KEY before a paid request')
}

const response = await fetch('http://127.0.0.1:4101/v1/responses', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${LITELLM_API_KEY}`,
  },
  body: JSON.stringify({
    model: 'openai-lab',
    input: 'Responda em uma frase. O que é um AI Gateway?',
    max_output_tokens: 128,
  }),
  signal: AbortSignal.timeout(30000),
})

console.log(await response.text())
if (!response.ok) process.exitCode = 1
