# LiteLLM

Proxy self-hosted v1.113.5. O cliente envia `mock-chat` e o proxy seleciona `openai/mock-chat` no arquivo YAML. O prefixo seleciona o provedor e o upstream recebe `mock-chat`. A credencial do proxy é independente da credencial do upstream.

```bash
export LITELLM_MASTER_KEY="sk-$(openssl rand -hex 32)"
docker compose up -d litellm
curl --fail-with-body http://127.0.0.1:4101/v1/chat/completions \
  -H "Authorization: Bearer $LITELLM_MASTER_KEY" \
  -H 'Content-Type: application/json' --data-binary @examples/request.json
node examples/litellm/chat.ts
```

Para o experimento remoto, em uma cópia local da configuração, troque `openai/mock-chat` por `openai/<modelo>`, remova `api_base` e use `api_key: os.environ/OPENAI_API_KEY`. Monte a cópia e injete `OPENAI_API_KEY` apenas no serviço, com um override local do Compose. Use o alias configurado e `max_completion_tokens` compatível no request. O modo local usa a credencial fictícia do YAML e dispensa banco externo.

[Manual oficial](https://docs.litellm.ai/docs/proxy/docker_quick_start) · [Release](https://github.com/BerriAI/litellm/releases/tag/v1.113.5) · [Advisories](https://github.com/BerriAI/litellm/security/advisories)
