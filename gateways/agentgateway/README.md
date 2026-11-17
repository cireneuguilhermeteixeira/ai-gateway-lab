# AgentGateway

Standalone v1.8.1. O listener de LLM usa o modelo da mensagem para selecionar o backend customizado com contrato Chat Completions. O arquivo YAML aponta esse backend ao mock e dispensa Kubernetes.

```bash
docker compose up -d agentgateway
curl --fail-with-body http://127.0.0.1:4104/v1/chat/completions \
  -H 'Content-Type: application/json' --data-binary @examples/request.json
node examples/agentgateway/chat.ts
```

Para uso remoto, em uma cópia local da configuração, use `name: <modelo>`, `provider: openAI` e `params: {apiKey: "$OPENAI_API_KEY"}`. Monte a cópia e injete a variável somente no serviço com um override local do Compose. Envie o mesmo nome do modelo no request.

[Docker oficial](https://agentgateway.dev/docs/standalone/latest/documentation/setup/install/docker/) · [OpenAI](https://agentgateway.dev/docs/standalone/latest/integrations/llm/providers/openai/) · [Advisories](https://github.com/agentgateway/agentgateway/security/advisories)
