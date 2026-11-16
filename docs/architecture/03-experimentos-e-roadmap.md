# 03 — Experimentos, trade-offs e roadmap

[Voltar ao README](../../README.md)

## Método de desenvolvimento

Cada fase é uma unidade de estudo: teoria → implementação pequena → teste manual → experimentos → documentação → revisão do usuário. Somente avançar após aprovação explícita. O agente não deve antecipar as demais fases.

| Fase | Objetivo e evidência mínima |
|---|---|
| 01 Fundamentos | Mock simples, chamada direta e chamadas básicas pelos quatro gateways; configurar OpenAI de forma opcional. |
| 02 Provider Abstraction | Comparar contratos, aliases, formatos de erro e streaming básico; abstrair somente após observar diferenças. |
| 03 Resiliência | Simular 429/503/timeouts; medir recuperação, tentativas, fallback e amplificação de tráfego. |
| 04 Performance | Baseline direto, warm-up, repetições, p50/p95/p99, throughput, erro, CPU/RAM e TTFT. |
| 05 Caching | Comparar sem cache, cache exato e semântico; testar falsos hits e isolamento. |
| 06 Model Routing | Comparar escolha por custo, latência e capacidade; medir qualidade com dataset pequeno. |
| 07 Governança e FinOps | Quotas, virtual keys, isolamento, rate limits e controle de orçamento. |
| 08 Observabilidade | Traces, logs sem dados sensíveis, métricas e dashboard com resultados reais. |
| 09 Segurança | Prompt injection, guardrails, permissões, credenciais e auditoria. |
| 10 Agent Gateway e MCP | Ferramentas MCP, descoberta, permissões e integração com agentes; A2A opcional. |
| 11 Avaliação arquitetural | Consolidar evidências, ADRs, recomendações e limites de generalização. |

## Comparação inicial: hipóteses, não conclusões

| Gateway | Questões a investigar |
|---|---|
| LiteLLM | Como centraliza provedores, chaves e custos? Qual overhead de seu runtime na versão testada? |
| Bifrost | Que eficiência de CPU/memória apresenta em concorrência? Quais políticas e caches são nativos na versão OSS? |
| Portkey | Como configura destinos e estratégias condicionais? O que exige produto hospedado ou recursos pagos? |
| AgentGateway | Como organiza rotas e políticas? O que exige configuração adicional ou Kubernetes? Como evolui para MCP? |

Não atribuir funcionalidades ausentes ao produto. Marcar suportado, não suportado, não testado ou restrito à edição comercial, com evidência e versão.

## Protocolos experimentais

1. Fixar versões, configurações, máquina, dataset e perfis de carga.
2. Testar cada gateway isoladamente com o mesmo mock; baseline direto nas mesmas condições.
3. Separar latência total, latência do upstream e overhead observado. Não estimar diferença de quantis como se fosse distribuição de overhead por requisição; preferir medições pareadas quando viáveis.
4. Aquecer os serviços, repetir cenários, registrar concorrência e requests/s separadamente.
5. Registrar falhas, timeouts, tentativas reais no mock e possíveis custos duplicados.
6. Para caching, testar igualdade, equivalência semântica e perguntas parecidas com intenção diferente; isolar usuários, modelos e parâmetros.
7. Para qualidade, utilizar tarefas verificáveis com respostas esperadas. Avaliações por LLM, se utilizadas, devem ter limitações documentadas.
8. Para inferência real, usar poucas chamadas, mesmo modelo e parâmetros; custo observado ou estimado deve ser explicitamente identificado.
9. Nunca confundir resultados simulados, dados de fabricante e medições próprias.

## Matriz de trade-offs

| Dimensão | Benefício | Possível custo |
|---|---|---|
| Retry | Resiliência transitória | Mais tráfego/latência e possível cobrança duplicada |
| Fallback | Recuperação de falhas | Alteração de modelo, qualidade e preço |
| Cache semântico | Menos inferência | Respostas inadequadas, invalidação e isolamento |
| Routing por custo | Economia | Resposta de menor qualidade |
| Observabilidade | Diagnóstico e auditoria | Overhead, armazenamento e privacidade |
| Self-hosting | Controle e flexibilidade | Atualizações, operação e segurança |
| Abstração de provedor | Menor acoplamento | Perda de funcionalidades específicas ou semântica |

## Documentação de cada fase

Criar `docs/phases/NN-nome/README.md` ao iniciar a fase. Incluir teoria, diagramas, configuração, comandos, testes reais, comparação das quatro ferramentas, exercícios, trade-offs, limitações e referências.

Atualizar os READMEs individuais de `gateways/`, além de ROADMAP.md e PROGRESS.md. ADRs em `docs/adr/` devem registrar contexto, alternativas, decisão, consequências e evidências.

Nenhuma medição foi executada neste pacote inicial.
