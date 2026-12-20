---
title: "fim de um ciclo, machine learning e fraudes em sistemas de pagamento"
date: "2026-12-20"
description: "uma análise do uso de aprendizado de máquina na detecção de fraudes"
---

no segundo semestre de 2021, eu ingressava na Universidade Federal do Espírito
Santo, cursando sistemas de informação. agora, 5 anos depois, eu acabei de
concluir o curso. talvez tenha levado um pouco mais tempo do que o necessário,
mas tudo dentro do planejado.

desde o segundo período, já estava trabalhando diretamente com desenvolvimento
web durante o dia e, no período da noite, cursava as disciplinas da grade. não
foi a mais fácil das minhas escolhas, mas eu faria tudo de novo se fosse necessário.

dentre os conteúdos aprendidos durante o curso, um que chamou minha atenção
certamente foi sobre inteligência artificial, não apenas pelo hype do momento,
mas porque era muito massa ver o funcionamento de uma rede neural por baixo dos
panos e ver como grande parte das tecnologias que temos hoje começou de um
simples modelo de perceptron.

<!-- colocar um desenho de um perceptron aqui, sendo desenhado "manualmente"
usando fine lines - inspirado no site do jopcmelo -->

apesar de não ter tido contato com essas tecnologias de forma profissional, pelo
menos inicialmente, essa disciplina me deixou com uma pulga atrás da orelha de
que eu poderia usar isso de alguma forma no cenário em que eu tenho trabalhado
diariamente. assim, o tema que desenvolvi no meu trabalho final foi sobre a
aplicação de aprendizado de máquina na identificação de fraudes em sistemas de
pagamentos online.

assim, ao fazer algumas pesquisas sobre o tema, esbarrei no uso de redes neurais
de grafos, que faz parte de uma área "recente" neste cenário, quando comparada
aos outros métodos tradicionalmente utilizados. como todo jovem que acha
que vai mudar o mundo, eu não queria fazer um simples "projetinho" e chamar
isso de tcc ou usar algo que já foi validado várias vezes em outros projetos.
eu estava completamente enganado. lá se foram mais de 6 meses rodando em
círculos, sem saber exatamente como eu faria isso. mas eu sabia que de alguma
forma eu faria.

<!-- aqui entra uma outra imagem animada seguindo o mesmo padrão de desenho fine line -->

justamente por ter este pensamento de querer fazer algo revolucionário, eu
fiquei agarrado por mais de dois períodos até mudar de ideia para uma
implementação mais simples, inspirada em uma postagem que encontrei em que a
ideia era basicamente usar uma estrutura de grafos para representar o
relacionamento entre as entidades envolvidas nas transações e, a partir daí,
extrair métricas e _features_ para enriquecer os dados e melhorar o resultado
do modelo.

e assim foi feito. tomei como base a estratégia usada para fazer a implementação
do meu projeto, trazendo algumas mudanças para ver como isso impactava no
resultado, como definir nós específicos para usuários e algumas _features_
baseadas na propagação de rótulos, de forma que, caso um usuário fizesse uma
nova transação já tendo tido outras fraudes conhecidas, isso fosse levado em
consideração pelo modelo. e acabou trazendo resultados bem positivos.

basicamente, os resultados apresentados pelo modelo, depois do enriquecimento
dos dados com as _features_ do grafo, foram melhores em todas as métricas. o
pr-auc foi de 0,6961, o roc-auc de 0,9507 e, olhando só os 5% das transações
com maior score, ele conseguiu pegar 69,9% das fraudes. sem o grafo, o mesmo
xgboost ficou em 0,6098, 0,9296 e 64,9%. a diferença foi de +0,0863 no pr-auc,
+0,0211 no roc-auc e 5,0 pontos percentuais no recall. e o modelo com grafo
ainda precisou de menos árvores: 2.320, contra 6.000 do modelo sem grafo.

| modelo            |  pr-auc | roc-auc | recall@k (5%) | árvores |
| ----------------- | ------: | ------: | ------------: | ------: |
| xgboost com grafo |  0,6961 |  0,9507 |         69,9% |   2.320 |
| xgboost sem grafo |  0,6098 |  0,9296 |         64,9% |   6.000 |
| diferença         | +0,0863 | +0,0211 |     +5,0 p.p. |  −3.680 |

agora, depois de ter finalizado, defendido o tcc e finalmente concluído o curso,
olhando pra trás eu vejo que tudo poderia ter sido muito mais simples e direto
do que eu criava na minha cabeça. isso acaba servindo de aprendizado pra muita
coisa na vida, em que o grande problema só existe dentro da minha cabeça e, na
prática, é muito mais simples do que parecia.

apesar dos resultados positivos, não parei as pesquisas por aqui. continuo
pesquisando e desenvolvendo um modelo mais capaz, que possa ser aplicado em
ambientes de produção. realmente pretendo trazer algo útil e que possa ser
usado por muitas pessoas futuramente. isso é só o começo.

por fim, eu preciso me lembrar, de vez em quando, de uma frase que me marcou
muito quando eu assisti a top gun: maverick, "don't think, just do". isso ainda
vai me poupar de muita coisa.
