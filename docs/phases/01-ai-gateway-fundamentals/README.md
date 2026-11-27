# Fase 1 — AI Gateway Fundamentals

> O registro abaixo descreve o laboratório no commit `31ef023`. A configuração atual do LiteLLM usa OpenAI e PostgreSQL em um perfil separado. Veja o [guia do LiteLLM](../../../gateways/litellm/README.md) para os comandos atuais.

Registro consolidado da implementação, dos comandos e das evidências da fase. A aplicação prepara a solicitação, o gateway seleciona o destino e o provedor expõe a API usada para inferência. O modelo determina a capacidade gerativa e o servidor de inferência executa o modelo. Neste laboratório, um servidor HTTP determinístico ocupa o lugar do provedor.

Um API Gateway tradicional oferece controles de tráfego HTTP, como autenticação e encaminhamento. Um AI Gateway também conhece conceitos como modelo, formato de mensagens e tokens. Isso permite compartilhar configuração entre clientes, com o custo de um salto de rede e de um componente adicional para operar. [Fundamentos detalhados](../../architecture/01-fundamentos.md) · [ADR da topologia](../../adr/0001-baseline-e-topologia.md)

```mermaid
flowchart LR
    C[Cliente cURL ou TypeScript] -->|Baseline| M[Mock Provider]
    C --> L[LiteLLM] --> M
    C --> B[Bifrost] --> M
    C --> P[Portkey] --> M
    C --> A[AgentGateway] --> M
```

## Artefatos

- `providers/mock/server.ts` atende `GET /v1/models` e `POST /v1/chat/completions`.
- `examples/request.json` guarda a mensagem e a temperatura comuns. Cada diretório em `examples/` demonstra o contrato HTTP de um caminho.
- `docker-compose.yml` configura os serviços, as redes e o loopback. As imagens de serviço são fixadas por digest. A imagem local do Portkey usa a base Node.js fixada e `npm ci` com lockfile.
- `gateways/` guarda configurações nativas e instruções. O README principal, ROADMAP e PROGRESS encaminham ao registro da fase.
- `docs/architecture/` corrige o caminho dos arquivos existentes. O README registra as datas retrospectivas. O prompt temporário continua fora do histórico.

## Executar e reproduzir

Execute a partir da raiz com Docker Compose, cURL, jq e Node.js 24 LTS. A validação usou Linux x86_64, Docker 28.1.1, Compose 2.35.1 e Node.js 24.23.0. Use a mesma sessão de terminal para manter a chave local do LiteLLM.

```bash
export LITELLM_MASTER_KEY="sk-$(openssl rand -hex 32)"
docker compose up -d
docker compose --profile portkey up -d --build portkey
docker compose ps
docker compose logs --tail=30 mock litellm bifrost agentgateway portkey

curl --fail-with-body http://127.0.0.1:4100/v1/models
curl --fail-with-body http://127.0.0.1:4100/v1/chat/completions \
  -H 'Content-Type: application/json' --data-binary @examples/request.json
node examples/direct/chat.ts
```

Para subir somente um gateway, passe o nome do serviço a `docker compose up -d`. O Compose inclui o mock como dependência. Aguarde o listener abrir antes de chamar. O LiteLLM expõe `/health/liveliness` e o Bifrost expõe `/health` para verificação de prontidão. Os READMEs individuais têm os comandos cURL e TypeScript de cada gateway. Para encerrar os serviços e as redes do projeto, execute `docker compose --profile portkey down`.

A solicitação envia `model`, uma mensagem `user` e `temperature: 0`. O mock responde com `choices[0].message.content` e `finish_reason: stop`. `usage` contém valores fixos simulados.

```json
{
  "id": "chatcmpl-lab",
  "object": "chat.completion",
  "created": 0,
  "model": "mock-chat",
  "choices": [{
    "index": 0,
    "message": {
      "role": "assistant",
      "content": "Um AI Gateway intermedeia chamadas entre clientes e provedores de IA."
    },
    "finish_reason": "stop"
  }],
  "usage": {"prompt_tokens": 12, "completion_tokens": 14, "total_tokens": 26}
}
```

## Comparação e resultados observados

| Caminho | Instalação e configuração | Entrada em `/v1/chat/completions` | Resultado cURL / TypeScript |
|---|---|---|---|
| Direto | Node.js 24.23.0, servidor HTTP determinístico | Loopback 4100, `mock-chat` | 200 / 200 |
| [LiteLLM](../../../gateways/litellm/README.md) | Proxy v1.113.5, YAML, núcleo MIT e diretório enterprise com licença própria | Loopback 4101, `mock-chat` e bearer administrativo local | 200 / 200 |
| [Bifrost](../../../gateways/bifrost/README.md) | v2.9.1, JSON, Apache-2.0, stores de configuração e logs desabilitados | Loopback 4102, `openai/mock-chat` | 200 / 200, incluiu `extra_fields` |
| [Portkey](../../../gateways/portkey/README.md) | OSS v1.15.2, MIT, pacote npm em imagem local | Porta interna 8787, `mock-chat`, cabeçalhos de provedor e destino, bearer fictício | 200 / 200 |
| [AgentGateway](../../../gateways/agentgateway/README.md) | Standalone v1.8.1, YAML, Apache-2.0, sem Kubernetes | Loopback 4104, nome de modelo `mock-chat` seleciona o backend | 200 / 200 |

As dez chamadas devolveram `chatcmpl-lab`, conteúdo idêntico e uso de 12 tokens simulados de entrada, 14 de saída, 26 no total. O mock recebeu dez POSTs com `mock-chat`, uma mensagem e temperatura zero. A consulta direta a `/v1/models` devolveu HTTP 200 com `mock-chat`. Um teste direto com JSON malformado devolveu HTTP 400.

### Ajustes descobertos na validação

- O LiteLLM exige chave administrativa na inicialização e precisa de tempo para abrir o listener. O teste usou chave efêmera, com verificação de prontidão antes da comparação. A seleção excluiu a versão 1.107.0 descrita no [relato do incidente](https://docs.litellm.ai/blog/security-incident-oct-21-2026).
- O Bifrost precisa de acesso ao catálogo de preços na inicialização desta configuração. Em rede sem saída, o startup falhou ao resolver o servidor de catálogo. A integração também exigiu `allow_private_network: true` para o mock e uma URL base sem `/v1`, pois o transporte acrescenta esse prefixo.
- O AgentGateway já cria um listener de LLM na porta interna 4000. Declarar outro listener na mesma porta impediu a inicialização. O YAML final usa apenas o listener LLM.
- A imagem Docker Hub do Portkey não publicou a tag testada com prefixo `v`. O pacote oficial permitiu fixar a versão via lockfile. A versão tem advisory ativo. O teste rodou em perfil opcional, rede interna dedicada, sem porta publicada e sem chave real. [Advisory do Portkey](https://github.com/advisories/GHSA-rv66-rgwx-xfrj)

Foram consultadas as notas de release, os avisos oficiais e as licenças. O experimento cobre as funcionalidades self-hosted descritas na tabela. Serviços comerciais, preços simulados como custo real e desempenho sob carga ficam fora desta evidência. [Licença LiteLLM](https://github.com/BerriAI/litellm/blob/v1.113.5/LICENSE) · [Licença Bifrost](https://github.com/maximhq/bifrost/blob/transports/v2.9.1/LICENSE) · [Licença Portkey](https://github.com/Portkey-AI/gateway/blob/v1.15.2/LICENSE) · [Licença AgentGateway](https://github.com/agentgateway/agentgateway/blob/v1.8.1/LICENSE)

## OpenAI remota opcional

Escolha um modelo econômico compatível com Chat Completions e disponível na conta. Confira o preço vigente e autorize o número de chamadas antes do teste. Configure `OPENAI_MODEL` e forneça `OPENAI_API_KEY` por variável de ambiente ou secret store. O cliente direto lê a chave do próprio processo. Via gateway, injete a chave apenas no serviço que faz a chamada remota e use uma configuração local separada conforme o README da ferramenta. Remova a permissão de rede privada do Bifrost na configuração remota. O Portkey fica restrito ao mock até a disponibilidade de uma versão corrigida.

```bash
# Com OPENAI_MODEL e OPENAI_API_KEY já fornecidos ao processo e o uso pago autorizado
LAB_ALLOW_PAID=1 node examples/direct/openai.ts
```

O exemplo direto limita a saída a 64 tokens e faz uma chamada quando habilitado explicitamente. A validação remota está pendente de credencial e autorização de consumo. Nenhuma chamada paga foi realizada. [Cobrança da API](https://help.openai.com/en/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform) · [Preços](https://openai.com/api/pricing/)

## Exercícios

1. Compare o JSON direto e o do Bifrost com `jq`. Identifique os campos de inferência compartilhados e os metadados de roteamento acrescentados.
2. Compare o nome do modelo enviado ao LiteLLM e ao Bifrost com o registrado no log do mock. Identifique onde cada gateway resolve o modelo.
3. Consulte o catálogo do mock e altere a mensagem em uma chamada direta. Compare o conteúdo e o uso retornados para explicar o que o teste determinístico consegue evidenciar.

## Histórico e revisão

- `58033d9` — especificação inicial, autoria em 13/11/2026 e committer em 16/12/2026. Commit preexistente preservado.
- `b40ee53` — mock, catálogo e cliente direto, 16/11/2026.
- `feat(gateways): verify four gateways against the mock provider` — integrações, comparação e documentação, 17/11/2026. Este próprio commit pode ser localizado com `git log --oneline -- docs/phases/01-ai-gateway-fundamentals`.

A próxima fase estudará aliases, formatos de erro e streaming básico em comparação direta. O início depende da aprovação explícita após a revisão desta fase.
