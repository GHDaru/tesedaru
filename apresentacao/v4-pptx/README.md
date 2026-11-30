# Defesa, v4 (PowerPoint)

Mesma defesa da v3, refeita como `.pptx` com a skill
[academic-pptx](https://github.com/Gabberflast/academic-pptx-skill) por cima da skill de
PPTX da Anthropic. A v3 (HyperFrames, em `../v3/`) continua intacta; esta é outra versão,
para comparar. A referência é a tese entregue à banca (`tese daru.pdf`, idêntica à release
`pdf-latest`): título, números e fontes seguem esse PDF.

## O que a skill acadêmica mudou

| Regra da skill | Como ficou aqui |
|---|---|
| Título de ação: frase completa com a conclusão | os 26 slides principais; lidos em sequência, contam o argumento |
| Uma figura por slide de resultado, com anotação | gráficos nativos do PowerPoint (editáveis), cada um com uma caixa dizendo o que ver |
| Fundo branco, uma fonte, até três cores | Calibri; verde UFPR, azul e vermelho para alerta |
| Corpo de texto com no mínimo 20 pt, até ~40 palavras | texto cortado em relação à v3 |
| Trilha de seções em deck com mais de 15 slides | trilha discreta no topo |
| Conclusões como último slide principal, com contato | slide 26, fica na tela durante as perguntas |
| Slide de referências | slides 27 e 28, só com obras citadas nos slides, como na bibliografia da tese |
| Apêndice rotulado para as perguntas | Reservas R1 a R7, as mesmas da v3. Não se chamam "Apêndice A a G" para não confundir com os apêndices da tese |
| Marcar o que cortar se faltar tempo | slides 3, 13, 16 e 17 têm "pode cortar" no rodapé |

São 26 slides para 47 minutos de fala. Cada nota do apresentador começa com o tempo do
slide e o acumulado, por exemplo `[3:00 | 41:00]`.

## Arquivos

| Arquivo | O que é |
|---|---|
| `defesa-v4.pptx` | a apresentação |
| `defesa-v4.pdf` | a mesma, convertida pelo LibreOffice (plano B e conferência visual) |
| `gerar-defesa.js` | o gerador: todo texto e número está nele, com a fonte da tese ao lado |

Editar direto no PowerPoint funciona: o deck usa layouts, tema e seções, então trocar a cor
ou a fonte do tema muda tudo de uma vez. Mas se o deck for regerado, as edições manuais se
perdem. Para mudança de conteúdo, prefira editar `gerar-defesa.js` e regerar:

```powershell
npm install --prefix "$HOME\.cache\pptx-tools" pptxgenjs
$env:NODE_PATH = "$HOME\.cache\pptx-tools\node_modules"; node apresentacao\v4-pptx\gerar-defesa.js
```

Sem a variável `PPTX_SKILL_DIR` o gerador não aplica as cores do tema ao arquivo (o
PowerPoint mostraria a paleta padrão do Office nos elementos que usam cor do tema). Com a
skill de PPTX instalada, aponte `PPTX_SKILL_DIR` para a pasta dela antes de rodar.

## O que a skill scientific-slides acrescentou

A skill [scientific-slides](https://github.com/K-Dense-AI/scientific-agent-skills) foi usada
só pelas regras e pelo validador; a geração de slides por imagem (API externa) não foi usada.

- Contraste: o cinza de fontes, trilha e "pode cortar" passou de 3,6:1 para 5,4:1 (`5F6E68`).
- Tamanhos: trilha de 10 para 11 pt, "pode cortar" de 9 para 11 pt, título da capa 33 pt.
  O slide tem 10 pol. de largura; no padrão de 13,3 pol. isso equivale a 14,7 e 44 pt.
- Citações da bibliografia da tese na abertura (Song; Alsmadi e Gan; Settles; Zhang et al.)
  e no fechamento (Frénay e Verleysen; Hacohen; Gilardi).

O validador da skill (`validate_presentation.py`) aprova o deck e ainda avisa "texto abaixo
de 18 pt" e "mais de 6 itens" nas referências. O primeiro aviso conta pontos absolutos sem
considerar a largura menor do slide; o segundo conta cada referência como item.
