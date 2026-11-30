# Roteiro da defesa, v3

Rascunho para o autor aprovar antes de virar `defesa.tex`. Branch
`local/apresentacao-defesa`, base `origin/main`@1a6d191.

## As três regras desta versão

1. **A história vem da tese final.** A espinha é o resumo oficial em seis
   movimentos (`0-iniciais/resumo.tex`): contexto, lacuna, objetivo, método,
   resultados, conclusão. A v2 de julho contava outra história ("sustentada a
   partir de 50%") e não serve de base.
2. **Todo número tem endereço na tese.** A coluna "fonte" de cada slide aponta a
   tabela ou a linha de onde o número sai. Número sem endereço não entra.
3. **Alvo de 48 min** de fala, dentro dos 45 a 50 pedidos. A seção "Se a banca
   fechar 45 min" diz o que cortar.

Da v2 aproveito o visual (Beamer 16:9, verde UFPR, capa da tese no slide-título),
o sistema de notas do apresentador (`NOTAS.on`) e o diagrama da arquitetura. Os
números da v2 não aproveito: vinham da pasta superseded, com semente única e
avaliação em 20 mil itens.

## Abertura · 9 min

| # | Slide | A mensagem em uma frase | Conteúdo e números | Fonte na tese | Tempo |
|---|---|---|---|---|---|
| 1 | Título | | título, autor, orientador, PPGMNE/UFPR, capa | v2 | 0:30 |
| 2 | O domínio | Texto curto de nota fiscal é difícil de um jeito específico | vocabulário abreviado e ruidoso, centenas de categorias desbalanceadas; dois ou três exemplos reais de descrição | resumo; Cap. 1 §1 | 1:30 |
| 3 | O gargalo é o rótulo | O caro não é o modelo, é rotular | métodos supervisionados dependem de grandes volumes de rótulo; aprendizado ativo ataca isso, mas sofre de *cold start* | Cap. 1, `sec:intro-problema` | 1:30 |
| 4 | A lacuna | Falta uma formulação para português e texto curto que junte as três peças | ActiveLLM (Bayer 2024) e Zhang 2025 tratam partes; ninguém articula aprendizado ativo, baixa supervisão e LLM na fase inicial, com validação por componente | Cap. 1, `sec:intro-lacuna`; `tab:lacunas` | 1:30 |
| 5 | Pergunta e hipótese | A hipótese é falseável e foi fixada antes | pergunta de pesquisa; critério: com no máximo 15% da população deduplicada (34.724 rótulos), atingir 95% da acurácia da supervisão completa do *pool*; acurácia é a métrica do critério, Macro F1 é robustez | Cap. 1, `sec:intro-hipotese`; Cap. 6 conclusão | 2:30 |
| 6 | Objetivos | Quatro pilares, cada um alimenta o seguinte | (1) composição do conjunto inicial, (2) partida a frio sem rótulos, (3) LLM como oráculo, (4) framework integrado; transversais: LCE e a biblioteca `activelearning` | Cap. 1, `sec:intro-objetivos` | 1:30 |

## Método · 6 min 30 s

| # | Slide | A mensagem em uma frase | Conteúdo e números | Fonte na tese | Tempo |
|---|---|---|---|---|---|
| 7 | O FALCO | Três etapas atacam o custo onde o aprendizado ativo é frágil | diagrama da v2, revisado: DRI-SL no conjunto inicial, seleção por incerteza com classificador leve, oráculos LLM em fases de custo crescente (Inicial, Avançado), parada por estagnação, classificador forte uma vez no fim | resumo; Cap. 3 | 2:30 |
| 8 | Dados | Base pública e auditada, com o próprio erro medido | 250.365 descrições, 621 categorias, 250.221 na versão corrigida; deduplicação antes do particionamento; população reservada de 177.490 | resumo; Cap. 3 | 1:30 |
| 9 | Protocolo | Nenhum número sem artefato rastreável | pré-registro, partições imutáveis, McNemar, Wilcoxon, IC de Wilson; dois níveis de classificador: leve (PVBin, SGD) para exploração em escala, BERTimbau para a validação | resumo; Cap. 1 `sec:intro-delimitacao`; Cap. 6 discussão | 1:30 |
| 10 | O fio condutor | Começar bem, perguntar bem, pagar bem, integrar e testar | slide-bússola da v2, com os nomes de pilar da tese final (sai o "P1 a P4") | Cap. 1 objetivos | 1:00 |

## Resultados, pilares 1 e 2 · 5 min

| # | Slide | A mensagem em uma frase | Conteúdo e números | Fonte na tese | Tempo |
|---|---|---|---|---|---|
| 11 | Sensibilidade a L0 | A composição importa mais quanto menor o orçamento | 47 tamanhos × 30 repetições; amplitude de 6,4 p.p. de acurácia em \|L0\|=100 só pelo sorteio, irrelevante a partir de 10⁵; reprodução independente com divergência ≤ 0,7 p.p. | Cap. 6 `sec:conc-sintese`; Cap. 4 `sec:res-l0-sens` | 2:00 |
| 12 | DRI-SL contra o AG | Sem nenhum rótulo, o DRI-SL vence o melhor indivíduo de um AG supervisionado | linhas 100, 1.000 e 5.000 da tabela: em 100, DRI-SL 41,23% contra AG melhor 36,71% e AG pior 10,86%; em 1.000, 67,4% contra 62,2%; o AG usou 2.000 avaliações supervisionadas por cenário e estava inflado em até 6,3 p.p., então a comparação é conservadora | `tab:drisl-vs-ag` (Cap. 4 l.145-160); Cap. 6 síntese | 3:00 |

## Resultados, pilar 3 · 7 min 30 s

| # | Slide | A mensagem em uma frase | Conteúdo e números | Fonte na tese | Tempo |
|---|---|---|---|---|---|
| 13 | Oráculos: acerto e custo | Viáveis e baratos, com ordem de grandeza de variação de preço | tabela S-rand: v4-pro 82,1%, gpt-4o 80,9%, v4-flash 78,3%, nemotron grátis 77,9%, glm-5.2 77,3%, gpt-4o-mini 61,3%; custo de US$ 0,000 a 0,923 por mil rótulos; o segundo mais barato entrega 95% da acurácia do melhor por 8,5% do custo | `tab:e0-principal`, `tab:e0-custo` (Cap. 5 l.31, l.89); Cap. 6 discussão | 2:30 |
| 14 | O erro é estruturado | O LLM erra nas convenções do catálogo, não ao acaso | anatomia dos 324 erros do v4-pro: quase metade são fronteiras entre categorias-irmãs e classes guarda-chuva; Macro F1 zero-shot ≈ 0,79 contra 0,70 do supervisionado leve, com as duas ressalvas da tese (suporte por classe e 795 contra 621 classes) | Cap. 5 RQ3 (l.134-152); Cap. 6 síntese | 1:30 |
| 15 | A medição é parte do método | O instrumento muda o resultado | sem restrição de saída, 6,8% das respostas viram falsos erros de fraseado (gpt-4o-mini, enum contra free); o mesmo modelo diverge de si mesmo entre provedores de *serving* (p < 0,001) | Cap. 5 RQ4 (l.183-197); resumo | 2:00 |
| 16 | O gate | Nenhum oráculo passa de 85%, então o cenário central é rótulo ruidoso | gate pré-registrado de 85%; configuração derivada: v4-flash como Inicial, v4-pro como Avançado; nemotron grátis como alternativa de custo zero, e foi ele o oráculo do ciclo executado | Cap. 5 `sec:res-gate` (l.727-737); Cap. 3 l.634 | 1:30 |

## Resultados, seleção e escala · 5 min 30 s

| # | Slide | A mensagem em uma frase | Conteúdo e números | Fonte na tese | Tempo |
|---|---|---|---|---|---|
| 17 | Seleção com oráculo perfeito | Toda estratégia de incerteza vence a aleatória | 8 sementes, p = 0,0078 (o máximo possível com 8 pares); margens superam a entropia com 621 classes: LCE 0,528 contra 0,444 da aleatória | Cap. 5 l.268-325 | 1:30 |
| 18 | Robustez ao ruído | A vantagem sobrevive até ε = 0,4 | entropia contra aleatória com p = 0,0078 em todo ε; retenção igual nas duas (87%, 74%, 54%); os oráculos reais erram em ε ≈ 0,17 a 0,23 | Cap. 5 l.328-376 | 1:30 |
| 19 | Escala populacional | Menos pode ser mais, e a autoavaliação engana | entropia satura com 9.100 ± 600 rótulos contra 15.500 ± 1.100 da aleatória, 8 de 8 sementes; rotular tudo pode piorar Macro F1; DRI-SL-C e a ablação; autoavaliação subestima acurácia e superestima Macro F1 | `tab:e6` (Cap. 5 l.456); Cap. 6 discussão | 2:30 |

## Resultados, pilar 4: o framework integrado · 10 min

| # | Slide | A mensagem em uma frase | Conteúdo e números | Fonte na tese | Tempo |
|---|---|---|---|---|---|
| 20 | O desenho do E3′ | Um juiz forte, fora do laço, separa as causas | BERTimbau treinado uma vez por braço; braços A (pipeline real), B (mesmos itens, gabarito), C (aleatório), E (15 mil por entropia), D (régua, *pool* inteiro); 3 sementes; avaliação nos 177.490; o lote 16 é achado: no braço D o Macro F1 subiu de 0,368 para 0,459 | Cap. 5 `sec:res-e3p` (l.546-566) | 2:00 |
| 21 | O que o ciclo executado entregou | Na configuração executada, a hipótese não se confirma | tabela A a E: A 0,705 contra critério de 0,843, com 11.936 rótulos (5,2% da população); D 0,887 / 0,459 | `tab:e3p` (Cap. 5 l.567) | 1:30 |
| 22 | Decomposição | O gargalo é a parada, não o oráculo nem a seleção | A contra B: ruído custa 7,2 p.p. de acurácia e empata em Macro F1 (0,297 contra 0,299); B contra C: seleção ganha Macro F1 e cobertura (634 contra 525 classes); E com 15 mil sobe a 0,822; a parada do leve é *proxy* ruim para o forte | Cap. 5 l.600-640 | 2:30 |
| 23 | Varredura de orçamento | O critério cabe no teto, com folga | tabela final: acurácia cruza em 20 mil (8,6%) nas três sementes; Macro F1 cruza em 30 mil (13,0%) nas três; E35 à frente de D nas duas métricas, na média; achado *post hoc* com rótulos de gabarito, dito no slide | `tab:e3p-sweep` (Cap. 5 l.655-680) | 3:00 |
| 24 | O veredito | Duas partes, as duas verdadeiras | o critério é atingível dentro do teto; a configuração executada parou por estagnação aquém do piso, com a causa identificada | Cap. 6 `sec:conc-conclusao` | 1:00 |

## Fechamento · 4 min 30 s

| # | Slide | A mensagem em uma frase | Conteúdo e números | Fonte na tese | Tempo |
|---|---|---|---|---|---|
| 25 | Contribuições | Seis entregas, todas abertas | FALCO; DRI-SL e o limite dele (DRI-SL-C); avaliação instrumentada de oráculos com 621 classes; LCE; base pública auditada; biblioteca `activelearning` e FlowBuilder | Cap. 6 `sec:conc-contribuicoes` | 1:30 |
| 26 | Limitações e próximos passos | O que a tese não mostra, e o que vem primeiro | base única do próprio autor; BERTimbau em configuração econômica (3 épocas, 32 *tokens*), o que torna o critério mais exigente, não menos; custos datados; prioridade: parada ancorada no modelo forte e confirmação ponta a ponta com rótulo de oráculo | Cap. 6 `sec:conc-limitacoes`, `sec:conc-futuro` | 2:00 |
| 27 | Conclusão | O custo cai nas três etapas, e a hipótese tem condição conhecida | as três frases da conclusão da tese | Cap. 6 `sec:conc-conclusao` | 1:00 |

**Total: 48 min.**

## Reserva, para perguntas

| | Slide | Para qual pergunta |
|---|---|---|
| R1 | Os três regimes do E3′ | "Por que os números mudaram desde a qualificação?" Original, canônico e homogêneo, e por que não se misturam |
| R2 | Ambientes de execução | "Onde isso rodou?" Tabela de `docs/ambientes-por-experimento.md` (branch `local/ambientes-por-experimento`) |
| R3 | Instrumentação estatística | Wilson, McNemar, Wilcoxon, *bootstrap* pareado, e por que 8 sementes |
| R4 | DRI-SL em detalhe | o algoritmo passo a passo (Apêndice A3) |
| R5 | Ablação de *prompt* | regras derivadas do erro ajudam o modelo fraco e atrapalham na S-strat |
| R6 | Parada, liberação e deriva | o desenho do Apêndice A7 |
| R7 | LCE | definição e posição frente à ALC (Apêndice A1) |

## Se a banca fechar 45 min

Fundir 3 em 2 (−1:30), fundir 14 em 13 (−1:00) e fundir 17 com 18 (−1:00):
44:30.

## O que ainda preciso conferir antes do LaTeX

- os exemplos de descrição do slide 2: a v2 tinha alguns, e confiro se estão na base
- a anatomia do slide 14 em números exatos (a tese diz "quase metade")
- se a divergência entre provedores (slide 15) tem tamanho de efeito na tese, além do p
- o número de sementes e o p da linha DRI-SL-C no slide 19
- o caminho da figura da arquitetura, se a tese já tem uma versão em TikZ mais nova que a da v2
