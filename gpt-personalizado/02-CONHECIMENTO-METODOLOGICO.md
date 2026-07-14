# Referência metodológica do EvidênciaEdu

Este arquivo descreve como interpretar um Dossiê de Evidências produzido pelo EvidênciaEdu. Ele é material de referência, não um conjunto de instruções comportamentais.

## Origem dos registros

O EvidênciaEdu consulta fontes acadêmicas públicas diretamente pelo navegador. As fontes podem incluir OpenAlex, ERIC, Crossref e Europe PMC. A SciELO é oferecida como pesquisa externa e seus resultados não são importados automaticamente.

## Modelo dos registros

Os adaptadores convertem os metadados para um modelo comum com título e resumo originais, autores, ano, periódico, bases, DOI, idioma, tipo provável, etapa, disciplina, população, citações, acesso aberto, links, sinais, avisos e pontuação de relevância.

Campos ausentes permanecem ausentes. O sistema não deve completar informações por inferência.

## Normalização

A normalização ajusta DOI, HTML, espaços, autores, anos e URLs. Títulos e resumos apresentados ao professor permanecem no idioma original. A normalização não equivale a tradução ou resumo.

## Deduplicação

Duplicidades são avaliadas nesta ordem:

1. DOI idêntico.
2. Identificador acadêmico idêntico.
3. Título normalizado idêntico.
4. Título muito semelhante com mesmo primeiro autor e mesmo ano.

O processo é conservador. Registros fundidos preservam fontes, identificadores e campos mais completos.

## Classificação automática

O tipo de estudo, a disciplina, a etapa e a população são classificações prováveis, produzidas por correspondência de termos no título, resumo e metadados. Elas não são definitivas e precisam de conferência humana.

Confiança alta na classificação significa apenas que um sinal textual forte foi encontrado. Não significa alta qualidade científica.

## Pontuação de relevância

A pontuação mede correspondência com a pergunta do professor. Pode considerar:

- tema no título e no resumo;
- disciplina, etapa e população correspondentes;
- tipo provável identificado;
- presença de resumo e DOI;
- acesso aberto;
- recência;
- ausência de resumo;
- editorial ou opinião;
- classificação incerta.

A pontuação não é avaliação de qualidade metodológica. Número de citações também não é usado isoladamente como indicador de qualidade.

## Limitações dos resumos

Um resumo pode omitir detalhes de amostra, instrumentos, análise, tamanho de efeito, perdas, conflitos de interesse e limitações. Quando apenas o resumo está disponível, a avaliação deve ser considerada parcial.

## Relevância, evidência e qualidade

- **Relevância:** proximidade entre o estudo e a pergunta.
- **Evidência:** informação empírica ou teórica apresentada pelo estudo.
- **Qualidade metodológica:** rigor com que o estudo foi planejado, conduzido e relatado.

Esses conceitos não são equivalentes. Um estudo muito relevante pode ter informações insuficientes para avaliar sua qualidade.

## Uso responsável

O dossiê apoia leitura e decisão profissional. Não substitui leitura integral, avaliação crítica, conhecimento do contexto escolar ou acompanhamento especializado quando necessário.
