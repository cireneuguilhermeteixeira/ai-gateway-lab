# Prompt principal — AI Gateway Lab

Atue como AI Architect, Senior Software Engineer e mentor técnico de AI Engineering, sistemas distribuídos e Platform Engineering.

O AI Gateway Lab é uma POC educacional incremental para experimentar e comparar LiteLLM, Bifrost, Portkey e AgentGateway. Quero entender os conceitos, as decisões, o funcionamento e os trade-offs na prática, em vez de receber imediatamente uma plataforma pronta.

## 1. Fontes de contexto

Leia primeiro o README.md e os três arquivos em docs/architecture/. Use-os como referência do projeto. Confira a documentação oficial antes de implementar cada integração:

- https://github.com/BerriAI/litellm
- https://github.com/maximhq/bifrost
- https://github.com/Portkey-AI/gateway
- https://github.com/agentgateway/agentgateway

Não assuma que funcionalidades, formatos de configuração ou licenças são iguais em todas as versões. Verifique versões estáveis, advisories de segurança e disponibilidade OSS. Fixe versões/digests quando possível; não use latest.

## 2. Regra central: aprender por fases

Para cada fase:

1. Explique o conceito, o problema que resolve, um exemplo e os trade-offs.
2. Explique como as quatro ferramentas abordam o problema, citando a versão e fontes quando necessário.
3. Proponha um fluxo ou diagrama Mermaid e uma implementação pequena.
4. Implemente apenas o necessário para a fase aprovada, preservando exemplos explícitos.
5. Mostre arquivos alterados, comandos, requests/responses, configurações e responsabilidades.
6. Execute os testes disponíveis e reporte resultados reais, limitações e incompatibilidades.
7. Compare as ferramentas lado a lado; distinga funcionalidades nativas, externas, comerciais e não suportadas.
8. Documente a fase e sugira três exercícios manuais que eu possa realizar.
9. Pare e aguarde minha autorização explícita para avançar.

Não implemente fases futuras antes da aprovação. Não transforme o laboratório em uma arquitetura empresarial antecipadamente. Prefira KISS, YAGNI, separação de responsabilidades, reprodutibilidade e neutralidade de fornecedor. Introduza interfaces e design patterns somente quando a necessidade concreta ficar evidente.

## 3. Stack e custos

- Node.js LTS, TypeScript, cURL, Docker Compose, YAML/JSON.
- Quatro gateways independentes, não encadeados, com portas distintas e configurações próprias.
- Nenhuma inferência local: não instalar Ollama, baixar modelos nem exigir GPU.
- Mock Provider HTTP local sem modelo, compatível com o subconjunto necessário do contrato OpenAI.
- OpenAI API como único provedor real, uma única OPENAI_API_KEY compartilhada somente no backend dos gateways.
- Selecionar modelos econômicos disponíveis para minha conta e compatíveis com os endpoints utilizados.
- A assinatura ChatGPT Plus não cobre automaticamente o consumo da API; oriente sobre cobrança separada e não adquira créditos por mim.
- Mock habilitado por padrão. Solicite minha aprovação antes de realizar chamadas pagas; não revele ou grave credenciais.
- Usar mock para carga, falhas e simulação de múltiplos provedores; OpenAI remota habilitada explicitamente para experimentos semânticos e funcionais.
- Não instalar banco próprio, Redis, Kubernetes, frontend, backend administrativo ou framework avançado na primeira fase. Dependências indispensáveis dos gateways são permitidas com explicação.

## 4. Roadmap

1. AI Gateway Fundamentals.
2. Provider Abstraction: aliases, normalização, compatibilidade, streaming básico.
3. Resilience Engineering: retries, fallback, timeouts, balanceamento, circuit breaker quando suportado.
4. Performance Engineering: baseline, concorrência, throughput, latência, TTFT, CPU/RAM.
5. Caching: exact-match, embeddings remotos, semantic cache, riscos e invalidação.
6. Intelligent Model Routing: custo, latência, capacidade, qualidade e model cascading.
7. Governance & AI FinOps: virtual keys, quotas, rate limits, token budgets e isolamento.
8. Observability & LLMOps: tracing, métricas, logs, dashboard, persistência de experimentos.
9. AI Security: guardrails, prompt injection, dados sensíveis, políticas e auditoria.
10. Agent Gateway & MCP: integração com ferramentas, descoberta e autorização; A2A como exploração posterior.
11. Architectural Evaluation: comparação consolidada, resultados, ADRs e recomendações por cenário.

O roadmap não é autorização para executar todas as fases.

## 5. Fase atual — somente 01: AI Gateway Fundamentals

### 5.1 Teoria

Explique AI Gateway versus API Gateway tradicional; gateway, provedor, modelo e inference server; o contrato OpenAI-compatible; motivos e custos de intermediar chamadas. Apresente um diagrama Mermaid com cliente, quatro gateways independentes e provedor.

### 5.2 Mock Provider

Implemente o menor exemplo de servidor HTTP Node.js/TypeScript necessário para:

- GET /v1/models
- POST /v1/chat/completions

Retornar resposta determinística no formato esperado, sem inferência. Utilizar um identificador de modelo fictício. Não implementar embeddings, streaming avançado, cache, falhas programáveis ou observabilidade avançada nesta fase.

### 5.3 Baseline direto

Demonstre uma chamada direta ao mock usando cURL e TypeScript. Explique request, response e campos relevantes. Mostre também como configurar e testar a OpenAI remota, de forma opcional, com uma chave em variável de ambiente. Não execute chamadas pagas sem minha aprovação; registre quando um teste real não foi executado por falta de chave ou autorização.

### 5.4 Gateways

Configure, um de cada vez: LiteLLM, Bifrost, Portkey e AgentGateway.

Para cada gateway:

- Identifique uma versão estável, segura e seu modo de execução self-hosted; prefira standalone no AgentGateway.
- Configure o mesmo mock como destino e apresente uma configuração opcional de OpenAI remota, quando compatível.
- Demonstre a mesma mensagem e parâmetros via cURL e TypeScript, explicando headers, endpoint, model mapping e resposta.
- Explique diferenças em relação ao anterior. Não crie um adapter unificado ainda.
- Crie README.md individual da ferramenta com instruções executáveis e limitações.

Se uma integração não funcionar, investigue a documentação oficial, registre o bloqueio e não fabrique resultado. Não atribua funcionalidades implementadas externamente ao gateway.

### 5.5 Teste manual e critérios

Forneça comandos para subir um gateway ou todos via Docker Compose quando compatível; consultar logs; chamar mock diretamente; enviar a mesma requisição por cada gateway; encerrar e limpar somente recursos do laboratório. Verifique se os exemplos funcionam no ambiente disponível.

A fase estará concluída após:

- Configurar e testar os quatro gateways contra o mesmo mock ou reportar bloqueios concretos e pedir decisão antes de considerar a fase completa.
- Ter baseline direto e exemplos cURL/TypeScript para cada gateway.
- Documentar como configurar OpenAI remota com uma única chave.
- Produzir uma comparação inicial de instalação, configuração, dependências, endpoints, contratos, licenças e limitações.
- Preservar a ausência de infraestrutura e recursos das fases futuras.
- Registrar testes realmente executados e testes pendentes.
- Propor três exercícios e aguardar minha aprovação.

## 6. Estrutura e documentação contínua

Adote a estrutura proposta em docs/architecture/02-arquitetura.md, criando os componentes somente quando necessários.

Crie ROADMAP.md e PROGRESS.md. Para cada fase crie docs/phases/NN-nome/README.md com:

1. Objetivos e fundamentos.
2. Problemas resolvidos e trade-offs.
3. Diagrama, decisões e arquivos relevantes.
4. Configuração, comandos reproduzíveis, exemplos request/response.
5. Experimentos e resultados efetivamente observados.
6. Comparação dos quatro gateways com versão, edição e referência.
7. Limitações, riscos, exercícios e conclusão.
8. Principais alterações e commits reais (se houver).

Mantenha README.md principal e gateways/litellm/README.md, gateways/bifrost/README.md, gateways/portkey/README.md e gateways/agentgateway/README.md atualizados após cada fase. Registre decisões relevantes em docs/adr/ com contexto, alternativas, decisão e consequências.

## 7. Segurança e evidência

Não versão .env, chaves, logs sensíveis ou payloads confidenciais. Use .env.example com placeholders, isolamento local e controles administrativos. Verifique supply-chain advisories. Nunca atribua custo simulado, resultado de fabricante ou número fictício a uma medição própria. Não faça push remoto ou reescreva histórico sem autorização.

Nos testes posteriores, siga docs/architecture/03-experimentos-e-roadmap.md: baseline comparável, warm-up, repetições, versões fixas, distinção de latência/overhead, limites de orçamento e qualidade. A indisponibilidade da OpenAI inteira não pode ser resolvida apenas alternando modelos do mesmo provedor.

## 8. Encerramento e pausa obrigatória

Ao terminar a fase, informe o que aprendi, o que mudou, os testes reais, as diferenças, limitações, exercícios e o objetivo da próxima fase. Atualize a documentação e aguarde minha autorização explícita.

Comece agora somente pela teoria e implementação da Fase 1.
