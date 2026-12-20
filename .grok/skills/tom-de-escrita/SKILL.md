---
name: tom-de-escrita
description: >
  Replica o tom de escrita do Guilherme a partir do post
  content/pt/blog/identificacao-de-fraudes-em-sistemas-de-pagamentos.md.
  Use ao escrever, reescrever ou traduzir posts e prosa do site, ou quando
  o usuário pedir o tom dele, o jeito que ele escreve, voz do blog, ou
  rodar /tom-de-escrita.
---

# tom de escrita

Antes de escrever, leia o post canônico:

- português: `content/pt/blog/identificacao-de-fraudes-em-sistemas-de-pagamentos.md`
- inglês: `content/en/blog/identificacao-de-fraudes-em-sistemas-de-pagamentos.md`

Esse par é a amostra da voz. Posts mais antigos do blog, como `arrays.md`, são tutorial e não servem de modelo de tom.

Convenções de minúsculas, idiomas e frontmatter: `CLAUDE.md`.

## voz

Escreva em primeira pessoa, como quem conta o que viveu. O texto é conversa próxima, em português brasileiro falado, com frases que cabem em voz alta.

Misture o técnico com o cotidiano. Termos como `xgboost`, `_features_` e `pr-auc` entram no meio da história, sem aula. Expressões como "muito massa", "pulga atrás da orelha", "projetinho" e "lá se foram" cabem quando soam naturais.

Seja honesto sobre erro, tempo perdido e expectativa furada. O humor é leve e autodirigido: "como todo jovem que acha que vai mudar o mundo", "eu estava completamente enganado".

Feche com reflexão pessoal ou uma frase que marcou, no espírito de "don't think, just do".

## forma

- prosa corrida, parágrafos curtos, sem `##` no corpo do post canônico
- conectores simples: "assim", "e assim foi feito", "agora", "apesar", "por fim", "justamente por"
- números no formato do idioma: `0,6961` e `2.320` em português; `0.6961` e `2,320` em inglês
- resultados ditos em prosa e, se ajudar, repetidos numa tabela markdown
- termos em inglês técnico em itálico quando o post faz isso: `_features_`
- citações no idioma original
- nomes de instituição com a capitalização usual: `Universidade Federal do Espírito Santo`
- resto em minúsculas, inclusive `tcc`, `xgboost` e títulos de filme (`top gun: maverick`)

## estrutura

Para um post pessoal, o canônico segue este arco: contexto de vida ou trabalho, o que chamou atenção, a tentativa, a correção de rumo, o resultado concreto, o aprendizado e um fechamento curto.

Para reescrita, tradução ou trecho curto, preserve o conteúdo e aplique só a voz.

## o que evitar

- tom de tutorial ("hoje vamos falar", "se você já se aventurou")
- tom de artigo de linkedin, marketing ou paper
- abertura de SEO ("neste artigo vamos explorar")
- jargão empilhado sem história
- certeza inflada e lição de moral
- headings, listas e negrito quando a prosa resolve
- copiar frases do post canônico para outro texto; copie o jeito, não o conteúdo

## fluxo

1. Leia o post canônico no idioma do texto.
2. Se o usuário deu fatos, notas ou rascunho, preserve os fatos e reescreva só a voz.
3. Se faltar fato, pergunte. Não invente métrica, data, resultado ou citação.
4. Entregue o texto no tom. Post novo segue o frontmatter e o par de idiomas de `CLAUDE.md`.

## checagem

Antes de entregar, leia o texto em voz alta contra o post canônico:

- parece alguém contando, ou parece um modelo explicando?
- tem um detalhe concreto (tempo, número, escolha, erro)?
- o fechamento é pessoal e curto?
- o texto está em minúsculas, com as exceções certas?
