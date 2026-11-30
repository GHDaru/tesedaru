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
| Slide de referências | slide 27, só com obras citadas nos slides |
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
