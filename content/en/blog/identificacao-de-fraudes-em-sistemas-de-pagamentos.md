---
title: "end of a cycle, machine learning and fraud in payment systems"
date: "2026-12-20"
description: "an analysis of the use of machine learning in fraud detection"
---

in the second half of 2021, i started at universidade federal do espírito
santo, studying information systems. now, 5 years later, i just finished the
course. it may have taken a bit longer than needed, but everything stayed
within the plan.

since the second semester, i was already working directly with web development
during the day and, at night, taking the courses in the curriculum. it wasn't
the easiest of my choices, but i would do it all again if i had to.

among the subjects i learned during the course, one that certainly caught my
attention was artificial intelligence, not only because of the hype of the
moment, but because it was really cool to see how a neural network works under
the hood and to see how a large part of the technologies we have today started
from a simple perceptron model.

<!-- put a drawing of a perceptron here, drawn "by hand"
using fine lines - inspired by jopcmelo's site -->

even though i hadn't had contact with these technologies professionally, at
least initially, this course left me wondering whether i could use this somehow
in the setting i've been working in every day. so, the topic i developed in my
final project was the application of machine learning to identifying fraud in
online payment systems.

so, while doing some research on the topic, i came across the use of graph
neural networks, which is part of a "recent" area in this setting, when
compared to the other methods traditionally used. like every young person who
thinks they're going to change the world, i didn't want to make a simple
"little project" and call it a thesis or use something that had already been
validated many times in other projects. i was completely wrong. more than 6
months went by going in circles, without knowing exactly how i would do it.
but i knew that somehow i would.

<!-- another animated image goes here, following the same fine line drawing pattern -->

precisely because i had this idea of wanting to do something revolutionary, i
stayed stuck for more than two semesters until i changed my mind toward a
simpler implementation, inspired by a post i found in which the idea was
basically to use a graph structure to represent the relationships between the
entities involved in the transactions and, from there, extract metrics and
_features_ to enrich the data and improve the model's result.

and so it was done. i took the strategy used as a base to implement my project,
bringing some changes to see how that affected the result, such as defining
specific nodes for users and some _features_ based on label propagation, so
that, if a user made a new transaction after already having other known frauds,
that would be taken into account by the model. and it ended up bringing quite
positive results.

basically, the results shown by the model, after enriching the data with the
graph _features_, were better on every metric. pr-auc was 0.6961, roc-auc was
0.9507 and, looking only at the top 5% of transactions by score, it managed to
catch 69.9% of the frauds. without the graph, the same xgboost landed at
0.6098, 0.9296 and 64.9%. the difference was +0.0863 in pr-auc, +0.0211 in
roc-auc and 5.0 percentage points in recall. and the model with the graph also
needed fewer trees: 2,320, against 6,000 for the model without the graph.

| model               | pr-auc | roc-auc | recall@k (5%) | trees |
| ------------------- | -----: | ------: | ------------: | ----: |
| xgboost with graph  | 0.6961 |  0.9507 |         69.9% | 2,320 |
| xgboost without graph | 0.6098 | 0.9296 |         64.9% | 6,000 |
| difference          | +0.0863 | +0.0211 |      +5.0 pp | −3,680 |

now, after finishing, defending the thesis and finally completing the course,
looking back i see that everything could have been much simpler and more direct
than what i was building in my head. this ends up serving as a lesson for a lot
of things in life, where the big problem only exists inside my head and, in
practice, is much simpler than it seemed.

despite the positive results, i didn't stop the research here. i keep
researching and developing a more capable model that can be applied in
production environments. i really intend to bring something useful that can be
used by many people in the future. this is only the beginning.

finally, i need to remind myself, from time to time, of a line that stuck with
me when i watched top gun: maverick, "don't think, just do". that will still
save me from a lot.
