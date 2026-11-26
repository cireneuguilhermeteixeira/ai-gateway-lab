# LiteLLM com OpenAI e painel administrativo

O perfil `litellm` inicia o proxy v1.113.5 e o PostgreSQL. O proxy publica a porta 4101 no loopback e encaminha o alias `openai-lab` à OpenAI. O banco usa uma rede interna, sem porta publicada, e um volume para persistência.

No `.env`, configure `LITELLM_MASTER_KEY` para acesso ao proxy e ao painel, e `OPENAI_API_KEY` para a chamada à OpenAI. `OPENAI_MODEL` é opcional. O padrão é `gpt-5-mini`, sujeito ao acesso da conta. O perfil usa uma senha de banco padrão para desenvolvimento local. Para definir uma senha própria antes da primeira inicialização, preencha `LITELLM_DB_PASSWORD` com uma senha compatível com URL, como a saída de `openssl rand -hex 24`. O PostgreSQL aplica essa variável ao inicializar um volume vazio.

```bash
docker compose --env-file .env up -d litellm
docker compose --env-file .env ps litellm litellm-db
curl --fail-with-body http://127.0.0.1:4101/health/liveliness
```

Se você guardou as novas credenciais em `.env.litellm`, passe `--env-file .env --env-file .env.litellm` para usar a chave OpenAI do primeiro arquivo e as credenciais locais do segundo. Use a master key do arquivo efetivamente aplicado para entrar no painel.

Se o mock ainda estiver rodando de uma execução anterior e você só quiser usar LiteLLM, pare-o com `docker compose --env-file .env stop mock`. Os outros gateways dependem dele.

Abra <http://127.0.0.1:4101/ui/> e entre com o usuário `admin` e o valor de `LITELLM_MASTER_KEY` do seu `.env`. As migrações do banco rodam na inicialização do proxy.

Para chamar a OpenAI pelo proxy após autorizar o consumo, carregue em `LITELLM_API_KEY` uma chave virtual com acesso a `openai-lab` e use Node.js 24:

```bash
LAB_ALLOW_PAID=1 node examples/litellm/chat.ts
```

O exemplo usa Responses API e o alias `openai-lab`, que também pode ser selecionado no Codex CLI. O cliente usa a credencial do LiteLLM. A chave da OpenAI vai ao serviço do proxy.

```bash
docker compose --env-file .env stop litellm litellm-db
```

[Configuração do painel](https://docs.litellm.ai/docs/proxy/configuration/ui) · [Codex CLI](https://docs.litellm.ai/docs/proxy/client_setup/codex_cli) · [Release](https://github.com/BerriAI/litellm/releases/tag/v1.113.5)

## Cadastrar mais modelos

No dashboard, abra **Models + Endpoints → Add Model**. Selecione **OpenAI**, escolha um modelo disponível na sua conta e defina um nome distinto para o cliente usar. Deixe **Existing Credentials** sem seleção e informe literalmente `os.environ/OPENAI_API_KEY` em **API Key**. Deixe **API Base** vazio para usar o endereço padrão da OpenAI.

Os modelos cadastrados no painel ficam no PostgreSQL e aparecem em **All Models**. O alias `openai-lab` continua definido no YAML. **Test Connection** e mensagens enviadas pelo **Playground** podem consumir a API. [Gestão de modelos no painel](https://docs.litellm.ai/docs/proxy/ui_credentials)

## Chave virtual e clientes de terminal

Em **Virtual Keys**, crie uma chave e selecione os modelos que ela pode acessar. Ajuste o orçamento conforme o teste. Guarde a chave em um arquivo local ignorado pelo Git, como `.env.litellm-cli`, com permissão `600` e a variável `LITELLM_API_KEY`.

```bash
export LITELLM_API_KEY="$(sed -n 's/^LITELLM_API_KEY=//p' .env.litellm-cli)"
curl --fail-with-body -sS http://127.0.0.1:4101/v1/models \
  -H "Authorization: Bearer $LITELLM_API_KEY" | jq
```

A consulta lista os modelos disponíveis à chave sem disparar inferência. Para o Codex CLI, permita na chave um alias compatível com Responses API. O exemplo usa `openai-lab`. O alias `gpt-3.5-turbo`, usado no teste de chave virtual, deve ser chamado via Chat Completions.

```bash
codex --model openai-lab \
  -c 'model_provider="litellm_lab"' \
  -c 'model_providers.litellm_lab.name="LiteLLM Lab"' \
  -c 'model_providers.litellm_lab.base_url="http://127.0.0.1:4101/v1"' \
  -c 'model_providers.litellm_lab.env_key="LITELLM_API_KEY"' \
  -c 'model_providers.litellm_lab.wire_api="responses"'
```

Enviar mensagens pode consumir a API. Consulte **Usage** para acompanhar o tráfego da chave. [Chaves virtuais](https://docs.litellm.ai/docs/proxy/virtual_keys) · [Codex CLI](https://docs.litellm.ai/docs/proxy/client_setup/codex_cli)
