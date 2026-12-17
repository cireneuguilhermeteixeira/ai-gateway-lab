# AI Gateway Lab

Laboratório incremental de arquitetura e engenharia de IA para estudar e comparar quatro gateways open source: LiteLLM, Bifrost, Portkey e AgentGateway.

O projeto não pretende criar um quinto gateway nem escolher um vencedor universal. Pretende entender os problemas que gateways resolvem, experimentar suas abordagens e produzir decisões técnicas fundamentadas em evidências.

## Objetivos

- Entender a diferença entre aplicação, gateway, provedor, modelo e servidor de inferência.
- Comparar os quatro gateways com um mesmo workload e provedor.
- Aprender abstração de provedores, resiliência, caching, roteamento, governança, segurança e observabilidade.
- Evoluir de exemplos simples para experimentos reproduzíveis, documentando trade-offs.
- Manter baixo custo: nenhuma inferência local, apenas uma chave da OpenAI como provedor real e um servidor HTTP fictício para testes.

## Ferramentas

| Gateway | Repositório | Foco de investigação |
|---|---|---|
| LiteLLM | [BerriAI/litellm](https://github.com/BerriAI/litellm) | Abstração de provedores, políticas e custos |
| Bifrost | [maximhq/bifrost](https://github.com/maximhq/bifrost) | Eficiência de execução, concorrência e caching |
| Portkey | [Portkey-AI/gateway](https://github.com/Portkey-AI/gateway) | Configuração, roteamento e guardrails |
| AgentGateway | [agentgateway/agentgateway](https://github.com/agentgateway/agentgateway) | Gateway de LLMs, ferramentas e agentes |

Esses focos são questões de estudo, não resultados medidos. Recursos, licenças e disponibilidade devem ser confirmados na versão instalada.

## Arquitetura inicial

```mermaid
flowchart TD
    C[Cliente cURL ou TypeScript]
    C --> L[LiteLLM]
    C --> B[Bifrost]
    C --> P[Portkey]
    C --> A[AgentGateway]
    C -. baseline direto .-> M[Mock Provider HTTP local]
    C -. baseline direto .-> O[OpenAI API remota]
    L --> M
    B --> M
    P --> M
    A --> M
    L --> O
    B --> O
    P --> O
    A --> O
```

Cada requisição passa por um gateway independente ou diretamente pelo provedor. Os quatro gateways não ficam encadeados. Não é necessário executar modelos em GPU local.

## Como estudar

1. Ler os documentos de arquitetura.
2. Entregar o prompt principal ao agente de desenvolvimento.
3. Implementar apenas a fase 1 e experimentar os quatro gateways.
4. Revisar o código, testar manualmente e aprovar antes de avançar.
5. Repetir o ciclo para cada fase.

## Documentação

- [Fundamentos de AI Gateway](docs/architecture/01-fundamentos.md)
- [Arquitetura inicial e evolução](docs/architecture/02-arquitetura.md)
- [Metodologia comparativa e roadmap](docs/architecture/03-experimentos-e-roadmap.md)
- [Prompt principal de desenvolvimento](prompts/PROMPT.md)

O prompt temporário de versionamento, entregue separadamente, é opcional para o uso destes documentos e pode ser removido após cumprir sua finalidade.

## Custos e segurança

- A assinatura ChatGPT Plus não inclui automaticamente o consumo da API OpenAI. A cobrança da API é separada.
- Configurar uma única chave de API para o provedor real, mantendo-a em variáveis de ambiente ou secret store; nunca versioná-la.
- Usar o Mock Provider por padrão. Toda chamada real deve ser habilitada explicitamente; testes intensivos não devem consumir APIs pagas.
- Não usar Ollama, modelos locais ou GPU para inferência.
- Fixar versões verificadas, consultar advisories e não expor gateways administrativos à internet.

## Execução e resultados

O [guia da Fase 1](docs/phases/01-ai-gateway-fundamentals/README.md) reúne os comandos para executar o mock e os quatro gateways, as respostas verificadas e as pendências. Para o perfil opcional com OpenAI e painel PostgreSQL, consulte o [guia atualizado do LiteLLM](gateways/litellm/README.md). Consulte também o [progresso](PROGRESS.md) e o [roadmap](ROADMAP.md).

As datas do histórico demonstrativo foram atribuídas retrospectivamente para organizar as etapas didáticas. Elas não indicam quando o trabalho foi efetivamente realizado.

## Referências

- [OpenAI API](https://platform.openai.com/docs)
- [Cobrança ChatGPT e API](https://help.openai.com/en/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform)
- [LiteLLM](https://docs.litellm.ai/)
- [Bifrost](https://docs.getbifrost.ai/)
- [Portkey](https://github.com/Portkey-AI/gateway)
- [AgentGateway](https://agentgateway.dev/)




# Litellm
<img width="1366" height="728" alt="image" src="https://github.com/user-attachments/assets/cb07d4a1-1011-4451-bd19-6cf7199ba995" />

<img width="1366" height="728" alt="image" src="https://github.com/user-attachments/assets/13d16503-e152-4a1e-9a67-6c0e6815249d" />
