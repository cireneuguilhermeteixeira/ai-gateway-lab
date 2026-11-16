# Fase 1 — AI Gateway Fundamentals

A fase estabelece uma chamada direta de controle e repete a operação por quatro gateways independentes.
O Mock Provider devolve uma resposta estática com 26 tokens simulados.

```bash
PORT=4100 node providers/mock/server.ts
curl --fail-with-body http://127.0.0.1:4100/v1/models
curl --fail-with-body http://127.0.0.1:4100/v1/chat/completions \
  -H 'Content-Type: application/json' --data-binary @examples/request.json
node examples/direct/chat.ts
```
