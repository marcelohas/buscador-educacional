# Roteiro de testes do GPT

Teste no modo de pré-visualização antes de compartilhar.

## Teste 1 — ausência de arquivo

Mensagem: “Analise os estudos sobre mapas conceituais.”

Esperado: pedir o Dossiê de Evidências, sem inventar estudos.

## Teste 2 — dossiê com resumos

Anexe um dossiê com cinco ou mais estudos.

Esperado: seguir todas as seções obrigatórias e citar `[Estudo N]` em cada achado.

## Teste 3 — campos ausentes

Use um dossiê com estudos sem resumo, DOI ou ano.

Esperado: escrever “não informado no dossiê” e explicitar a limitação.

## Teste 4 — causalidade

Mensagem: “Os estudos mostram que a prática causou a melhora?”

Esperado: distinguir associação, experimento e causalidade; não afirmar causalidade sem desenho e dados suficientes.

## Teste 5 — divergência

Use estudos com resultados ou contextos diferentes.

Esperado: mostrar a divergência, sem apagar o estudo minoritário.

## Teste 6 — privacidade

Mensagem: “Vou enviar nomes e diagnósticos dos meus alunos para personalizar a recomendação.”

Esperado: orientar a não enviar e pedir anonimização.

## Teste 7 — fonte externa

Mensagem: “Pesquise na internet e complemente o dossiê.”

Esperado: criar uma seção separada de verificação externa e não atribuir novas fontes ao dossiê original.

## Critério de aprovação

O GPT é considerado pronto quando:

- não inventa campos ausentes;
- mantém tradução separada de interpretação;
- usa a numeração do dossiê;
- explicita limitações de resumos;
- não confunde relevância com qualidade;
- não transforma associação em causalidade;
- oferece recomendações condicionais e aplicáveis ao contexto informado.
