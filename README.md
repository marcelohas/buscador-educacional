# EvidênciaEdu

Pesquisa acadêmica para a prática docente. Este repositório contém o ciclo completo do MVP: busca acadêmica em múltiplas fontes, processamento transparente, seleção, dossiê Markdown e exportações.

## Tecnologias e arquitetura

HTML5, CSS3 e módulos JavaScript, sem framework, backend, banco de dados, autenticação, chave privada ou etapa de compilação. O estado da pesquisa e da seleção usa `sessionStorage`; preferências de acessibilidade usam `localStorage`.

Os módulos de interface, estado, armazenamento, consulta e renderização já estão separados. As integrações futuras entrarão em `js/adapters/` e deverão retornar o modelo interno comum sem interromper a aplicação quando uma fonte falhar.

## Executar localmente

Como os módulos JavaScript e os arquivos JSON são protegidos pelo navegador, não abra os arquivos HTML diretamente. No Windows, dê dois cliques em `iniciar-evidenciaedu.bat`. O navegador abrirá o endereço correto automaticamente.

Como alternativa, inicie manualmente o servidor local incluído na raiz:

```bash
node servidor-local.js
```

Abra `http://127.0.0.1:8000`. A extensão Live Server também funciona. Não abra o HTML diretamente por `file://`: o layout aparecerá, mas os campos e botões não funcionarão.

## Publicar no GitHub Pages

Envie os arquivos à branch principal. Em **Settings → Pages**, selecione **Deploy from a branch**, a branch principal e a pasta `/ (root)`. Não há build.

## Configurar o GPT

Em uma etapa posterior, defina `gptUrl` em `js/config.js`. Nunca coloque tokens ou chaves nesse arquivo público.

## Adicionar sinônimos

Edite `data/synonyms-pt-en-es.json`, mantendo uma chave canônica e listas `pt`, `en` e `es`.

## Adicionar uma base

Crie um módulo independente em `js/adapters/`. Ele deverá receber uma consulta normalizada, aplicar timeout, tratar rede/CORS e devolver registros no modelo interno. A orquestração futura usará `Promise.allSettled()`.

## Limitações atuais

- A OpenAlex é consultada diretamente pelo navegador; disponibilidade e CORS dependem da base e da rede do usuário.
- A classificação usa sinais textuais e deve ser conferida por uma pessoa.
- BibTeX permanece reservado para uma etapa posterior.
- A seleção fica apenas durante a sessão atual.

## Privacidade

Não há cadastro nem servidor. Não insira nomes, notas, diagnósticos ou dados pessoais de estudantes. Futuras bases receberão os termos pesquisados.

## Próximos passos

Ampliar sinônimos e regras, avaliar a cobertura das fontes e preparar BibTeX.

## Fontes adicionais — Etapa 5

- **ERIC:** busca direta com período e metadados educacionais. Se houver bloqueio de CORS, o sistema registra a falha e fornece um link externo.
- **Crossref:** busca opcional de metadados e enriquecimento sob demanda quando um estudo sem DOI é selecionado.
- **Europe PMC:** busca opcional com resumo e texto completo para temas ligados a saúde e desenvolvimento.
- **SciELO:** somente pesquisa externa e identificação de possíveis registros SciELO. Não há scraping ou importação automática.

As fontes selecionadas são executadas com `Promise.allSettled()`. A falha de uma fonte não interrompe as demais.

## Dossiê e exportações — Etapa 4

A tela de resultados exporta apenas os estudos selecionados. Markdown é o formato principal e inclui dados da pesquisa, bases, termos em três idiomas, critérios, avisos, instruções para o GPT e os registros numerados. CSV e JSON também estão disponíveis, assim como impressão pelo navegador. Os arquivos são gerados localmente com `Blob` e não são enviados a um servidor.

O botão **Salvar pesquisa** guarda somente a estratégia no `localStorage`, por solicitação explícita. **Limpar dados locais** remove pesquisas, seleção e preferências. O botão do GPT usa `gptUrl` em `js/config.js`; ele apenas abre o endereço configurado e nunca envia o arquivo automaticamente.

## Integração OpenAlex — Etapa 3

O adaptador em `js/adapters/openalex.js` consulta a API pública sem chave secreta, aplica período e filtros compatíveis, percorre páginas com cursor e respeita os limites de `js/config.js`. Ele reconstrói resumos invertidos e mapeia DOI, autores, periódico, idioma, tópicos, citações, acesso aberto e links. Timeout, rede e possíveis bloqueios do navegador geram mensagens simples e não quebram o processamento. Um e-mail de contato opcional pode ser definido em `openAlexContactEmail`; não inclua dados que você não queira publicar.

## Processamento da Etapa 2

Cada registro é normalizado e validado. Duplicidades são comparadas, nesta ordem, por DOI, identificador acadêmico, título normalizado e similaridade conservadora com mesmo primeiro autor e ano. Registros fundidos preservam as fontes e os campos mais completos. A classificação metodológica lê regras editáveis em `data/evidence-rules.json`. A pontuação mede relevância para a pergunta e apresenta todos os acréscimos e descontos; não representa qualidade científica.

Os testes de normalização, deduplicação e classificação ficam em `tests/` e são abertos pelo mesmo servidor estático.

## Licença

MIT. Consulte `LICENSE`.
