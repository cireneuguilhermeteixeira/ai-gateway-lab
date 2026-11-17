# ADR 0001 — Baseline determinístico e gateways independentes

**Contexto.** A primeira fase precisa demonstrar a intermediação HTTP e comparar os contratos básicos sob condições equivalentes, sem consumo de inferência.

**Alternativas.** Comparar contra a API remota desde o início, encadear gateways ou testar uma rota independente por vez com um baseline direto.

**Decisão.** Usar o mesmo mock HTTP determinístico e a mesma mensagem em cinco caminhos independentes. Publicar mock, LiteLLM, Bifrost e AgentGateway apenas em loopback. Executar o Portkey v1.15.2 em perfil opcional e rede interna com o mock, sem porta publicada e sem credencial real, devido ao advisory da versão.

**Consequências.** A configuração nativa e a resposta de cada gateway ficam visíveis. O Portkey exige clientes em contêiner. A evidência cobre o contrato básico e preservação da resposta; qualidade, latência e custos reais exigem experimentos próprios.

**Evidência.** O [registro da fase](../phases/01-ai-gateway-fundamentals/README.md) inclui as respostas e os resultados dos clientes.
