# 01 — Fundamentos de AI Gateway

[Voltar ao README](../../README.md)

## O problema

Aplicações que chamam diretamente uma API de IA passam a depender de contratos HTTP, nomes de modelos, autenticação, tratamento de erros e medição de consumo de cada provedor. Um gateway oferece uma camada intermediária para aplicar políticas comuns e, quando suportado, traduzir formatos ou escolher destinos.

| Componente | Papel |
|---|---|
| Cliente | Envia a solicitação, interpreta a resposta e aplica regras de negócio. |
| AI Gateway | Intermedeia requisições e pode controlar acesso, roteamento, consumo e resiliência. |
| Provedor | Oferece a API que executa a inferência e cobra pelo consumo, quando aplicável. |
| Modelo | Implementa a capacidade de geração, classificação ou embeddings. |
| Inference server | Executa o modelo e gerencia seus recursos computacionais. |
| Mock Provider | Simula o contrato de um provedor sem executar um modelo real. |

## API Gateway tradicional versus AI Gateway

Um API Gateway comum pode oferecer autenticação, encaminhamento, rate limiting e observabilidade. Um AI Gateway adiciona preocupações específicas da inferência: tokens, preços por modelo, streaming, model aliases, compatibilidade de payloads e, em algumas versões, fallbacks, caching semântico e políticas de conteúdo. Há sobreposição entre as categorias.

## Contrato compatível com a OpenAI

Um subconjunto útil para este laboratório:

- `GET /v1/models`: catálogo de modelos.
- `POST /v1/chat/completions`: geração de resposta a partir de mensagens.
- `POST /v1/embeddings`: vetores numéricos, introduzidos na fase de caching.
- Streaming via SSE (quando suportado): entrega incremental.

Compatibilidade não implica equivalência total. Autenticação, campos adicionais, structured outputs, tool calling e formatos de erro podem variar.

Exemplo conceitual de requisição:

```json
{
  "model": "mock-chat",
  "messages": [{"role": "user", "content": "O que é um AI Gateway?"}]
}
```

Na chamada real, o modelo deverá ser selecionado entre os disponíveis para a conta OpenAI e adequado ao endpoint.

## Conceitos a introduzir em ordem

| Conceito | Significado | Por que estudar |
|---|---|---|
| Provider abstraction | Contrato comum entre cliente e destinos | Reduz acoplamento, sem esconder diferenças importantes |
| Model alias | Nome lógico associado a um destino | Separa configuração da lógica do cliente |
| Timeout e retry | Limites de espera e novas tentativas | Reduz falhas transitórias, mas pode aumentar carga e custos |
| Fallback | Alternativa ao destino indisponível | Melhora recuperação; pode mudar a qualidade ou o preço |
| Load balancing | Distribuição entre destinos | Pode melhorar utilização; depende de saúde e capacidade |
| Streaming / TTFT | Entrega incremental e tempo até o primeiro token | Mede experiência além do tempo total |
| Response cache | Reuso de respostas | Evita chamadas, mas exige isolamento e invalidação |
| Embeddings | Vetores que representam significado | Permitem recuperação e comparação semântica |
| Semantic cache | Reuso por similaridade, não igualdade literal | Economiza inferência com risco de falso hit |
| Model routing | Escolha do destino segundo critérios | Equilibra custo, qualidade e latência |
| Token budgeting | Limites de consumo por usuário ou tarefa | Controla custos e abuso |
| LLMOps | Operação e evolução de aplicações de IA | Torna erros, consumo e regressões visíveis |
| Evals | Testes sistemáticos de qualidade | Evita confiar somente na latência ou no custo |
| MCP | Integração padronizada de ferramentas/contexto | Amplia o estudo de LLM gateway para agent gateway |
| A2A | Comunicação entre sistemas de agentes | Extensão futura; não é requisito do primeiro MVP |

## O que o mock prova (e o que não prova)

O mock permite testar contrato, latência introduzida pelo gateway, distribuição, erros, timeouts e políticas. Não prova qualidade semântica de respostas, precisão de embeddings ou custo real. Para estes, usar uma quantidade controlada de chamadas remotas.

## Exercícios da primeira fase

1. Fazer a mesma chamada diretamente ao mock e por cada gateway.
2. Identificar o modelo pedido, a resposta e os campos de consumo.
3. Explicar o caminho de uma requisição, incluindo quem conhece a API key real e quem realiza a inferência.
