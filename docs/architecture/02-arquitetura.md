# 02 — Arquitetura inicial e evolução

[Voltar ao README](../../README.md)

## Decisões iniciais

- Node.js LTS e TypeScript para exemplos e mock; Docker Compose para serviços.
- Um único provedor real: OpenAI API. Uma chave para os gateways de laboratório, protegida e usada somente no lado servidor.
- Mock HTTP determinístico como baseline sem GPU e sem custo de inferência.
- Gateways independentes, cada um com sua configuração e endpoint.
- Nenhum frontend, banco próprio, cache distribuído ou cluster no primeiro MVP. Dependências obrigatórias dos gateways podem ser adicionadas com justificativa.
- Nenhum adapter unificado antes de conhecer as diferenças nativas.

## Fluxo de requisição

```mermaid
sequenceDiagram
    participant C as Cliente
    participant G as Gateway selecionado
    participant P as Mock ou OpenAI
    C->>G: Solicitação e modelo lógico
    G->>G: Validação e mapeamento configurado
    G->>P: Solicitação no contrato do provedor
    P-->>G: Resposta ou erro
    G-->>C: Resposta do gateway
```

Também executar C → P diretamente como controle. O mock e a OpenAI são destinos alternativos, não etapas em série.

## Estrutura proposta após início da fase 1

```text
ai-gateway-lab/
  README.md
  ROADMAP.md
  PROGRESS.md
  docker-compose.yml
  .env.example
  .gitignore
  gateways/
    litellm/README.md
    bifrost/README.md
    portkey/README.md
    agentgateway/README.md
  providers/mock/
  examples/
    direct/
    litellm/
    bifrost/
    portkey/
    agentgateway/
  docs/
    architecture/
    phases/01-ai-gateway-fundamentals/README.md
    adr/
```

Não criar todos os diretórios futuros vazios. Arquivos de infraestrutura acima são propostas, não arquivos executáveis já entregues.

## Componentes futuros, conforme necessidade

| Problema observado | Componente possível |
|---|---|
| Repetição de cliente e normalização de erros | GatewayAdapter e Provider Registry |
| Falhas difíceis de reproduzir | Mock programável, seeds e fault injection |
| Necessidade de medir concorrência | k6, coletor de métricas, baselines |
| Reuso de respostas | Cache nativo, Redis, embeddings remotos |
| Estado de experimentos e relatórios | PostgreSQL, JSON/CSV, dashboard |
| Rastreabilidade | OpenTelemetry e ferramentas de visualização |
| Ferramentas de agentes | MCP client/server e políticas |

Cada adoção deverá possuir uma justificativa, teste e ADR quando houver decisão relevante.

## Modelo de segurança

- Secret real em variável de ambiente/secret store; exemplos usam valores fictícios.
- Não incluir segredo no frontend, logs, traces, comandos gravados ou commits. Restringir serviços locais a interfaces privadas.
- Chaves administrativas separadas da chave de inferência quando a ferramenta exigir; um único provedor real não significa que todos os endpoints devem compartilhar autenticação administrativa.
- Limitar chamadas externas a destinos aprovados; desabilitar modelos pagos por padrão e exigir opt-in para qualquer inferência real.
- Verificar versões, licenças e advisories antes de executar imagens. O LiteLLM divulgou um incidente na versão 1.107.0 em outubro de 2026; não usar artefatos comprometidos ([relato oficial](https://docs.litellm.ai/blog/security-incident-oct-21-2026)).
- Não usar containers privilegiados ou montar o socket do Docker.

## Fronteiras e limites

- Uma chave real da OpenAI permite usar modelos autorizados na conta, não modelos da Anthropic/Google.
- Fallback entre modelos de um único provedor não remove risco de indisponibilidade desse provedor. Falhas independentes serão simuladas.
- A disponibilidade das funcionalidades de cada gateway depende da versão e edição; validar na fase correspondente.
- A arquitetura não exige GPU local. O custo real depende do modelo e do total de tokens; consultar preços antes dos testes.
