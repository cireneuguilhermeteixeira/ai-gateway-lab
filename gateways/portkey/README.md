# Portkey

Gateway OSS v1.15.2 empacotado a partir da distribuição npm oficial. Os cabeçalhos `x-portkey-provider` e `x-portkey-custom-host` escolhem o destino e o formato OpenAI. O modelo permanece `mock-chat` no corpo.

A versão possui um [advisory público](https://github.com/advisories/GHSA-rv66-rgwx-xfrj). O perfil opcional usa uma rede interna sem porta no host e recebe apenas um token fictício. A chamada paga por esta versão fica pendente de uma versão corrigida.

```bash
docker compose --profile portkey up -d --build portkey
docker run --rm --network ai-gateway-lab_portkey-lab -i curlimages/curl:8.14.1@sha256:9a1ed35addb45476afa911696297f8e115993df459278ed036182dd2cd22b67b \
  --fail-with-body http://portkey:8787/v1/chat/completions \
  -H 'x-portkey-provider: openai' -H 'x-portkey-custom-host: http://mock:3000/v1' \
  -H 'Authorization: Bearer lab-placeholder' -H 'Content-Type: application/json' \
  --data-binary @- < examples/request.json
docker compose exec -T portkey node /lab/examples/portkey/chat.ts
```

[Instalação oficial](https://github.com/Portkey-AI/gateway/blob/main/docs/installation-deployments.md) · [Release](https://github.com/Portkey-AI/gateway/releases/tag/v1.15.2) · [Advisories](https://github.com/Portkey-AI/gateway/security/advisories)
