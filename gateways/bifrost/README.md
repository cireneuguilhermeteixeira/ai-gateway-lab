# Bifrost

Gateway self-hosted v2.9.1. O JSON vincula o destino ao provedor OpenAI e permite o modelo fictício na chave local. A chamada usa `openai/mock-chat` para selecionar o provedor. O upstream recebe `mock-chat`.

```bash
docker compose up -d bifrost
jq '.model = "openai/mock-chat"' examples/request.json |
  curl --fail-with-body http://127.0.0.1:4102/v1/chat/completions \
    -H 'Content-Type: application/json' --data-binary @-
node examples/bifrost/chat.ts
```

Para uso remoto, em uma cópia local da configuração, remova `base_url`, substitua a lista de modelos pelo modelo escolhido e use `"value": "env.OPENAI_API_KEY"`. Monte a cópia e injete a variável somente no serviço com um override local do Compose. No request, use `openai/<modelo>`.

[Manual de execução](https://github.com/maximhq/bifrost/blob/dev/docs/deployment-guides/runtime-contract.mdx) · [Releases](https://github.com/maximhq/bifrost/releases) · [Advisories](https://github.com/maximhq/bifrost/security/advisories)
