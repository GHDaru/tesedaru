# Defesa, v3

Deck da defesa feito com a HyperFrames (HTML apresentado ao vivo). A referência é a tese
entregue à banca (`tese daru.pdf`, idêntica à release `pdf-latest`): o título da capa, os
números e as fontes seguem esse PDF, com tabelas e apêndices pela numeração dele. São 27 slides em
48 minutos de fala e 7 de reserva para as perguntas. O roteiro que o originou está em
`../roteiro-v3.md`, e todo número no slide traz no rodapé a tabela ou a seção da tese
de onde saiu.

## Apresentar

Uma vez por máquina, instale o CLI da HyperFrames fora do repositório:

```powershell
npm install --prefix "$HOME\.cache\hyperframes-cli" hyperframes@0.10.2
```

Depois, a partir da raiz do `tesedaru`:

```powershell
& "$HOME\.cache\hyperframes-cli\node_modules\.bin\hyperframes.cmd" present apresentacao\v3
```

Ele abre `http://localhost:3004`. Aperte **P** para abrir a aba da plateia; a aba em que
você ficou vira o modo apresentador, com notas, próximo slide e cronômetro. As setas
avançam e voltam, inclusive pelas revelações dentro de um slide.

Cada nota começa com o tempo do slide e o acumulado, por exemplo `[3:00 | 20:30]`. É a
referência para o ensaio.

**Reservas.** Sete slides respondem às perguntas prováveis da banca. Eles não entram na
sequência principal: abrem por um botão que o player mostra na barra de navegação, só
nos slides em que a pergunta costuma aparecer. A seta para a esquerda volta ao ponto
exato de onde se saiu.

| Reserva | Pergunta | Botão aparece no slide |
|---|---|---|
| R1 | Por que o E3 usa lote 16? | 21 |
| R2 | Onde cada experimento rodou? | 20 |
| R3 | Por que esses testes estatísticos? | 9 |
| R4 | Como o DRI-SL funciona? | 12 |
| R5 | E a ablação de prompt? | 14 |
| R6 | Como parar, liberar e monitorar? | 26 |
| R7 | O que é a LCE? | 17 |

**Plano B.** `defesa-v3.pdf` tem os 34 slides no estado final, um por página, para o
caso de a máquina da sala não rodar o `present`.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | a composição: os 34 slides, a ilha JSON com notas, revelações e reservas, e o controlador de visibilidade |
| `assets/capa.png` | a capa da tese, no slide de título |
| `assets/fonts/` | EB Garamond, Lato e IBM Plex Mono, locais para não depender de internet |
| `defesa-v3.pdf` | o plano B, gerado das capturas |
| `hyperframes.json` | configuração do projeto HyperFrames |

## Por que a composição tem controlador próprio

O `present` roda o `index.html` sem o motor de renderização da HyperFrames. Por isso o
próprio arquivo decide qual slide aparece, a partir da linha do tempo `root`: cada slide
ocupa 10 s dessa linha (o slide *n* começa em 10(*n* − 1) s), e as revelações são
instantes absolutos nela. Quem mudar a ordem dos slides precisa atualizar três lugares
juntos: o `data-start` da seção, os `fragments` da ilha e a lista `reveals` no fim do
arquivo.

## Refazer o PDF

```powershell
& "$HOME\.cache\hyperframes-cli\node_modules\.bin\hyperframes.cmd" snapshot apresentacao\v3 --no-end -o $env:TEMP\snaps --at 5,15,25,35,41.5,55,65,75,85,95,105,111.5,125,135,145,155,165,175,185,195,201.5,213.5,224.5,231.5,245,255,265,275,285,295,305,315,325,335
```

Depois junte os PNGs em ordem num PDF (qualquer ferramenta serve; aqui foi o Pillow).

## O que a skill scientific-slides acrescentou

A skill [scientific-slides](https://github.com/K-Dense-AI/scientific-agent-skills) foi usada
só pelas regras e pelo validador; a geração de slides por imagem (API externa) não foi usada.

- Corpo de texto com no mínimo 18 pt (36 px num slide de 1920 px); o título da capa com 44 pt.
- Contraste da trilha do topo de 2,7:1 para 4,7:1 (`--faint: #63716b`).
- Plano B: as notas dos slides 3, 10, 14, 17 e 18 começam com "PODE CORTAR se faltar tempo".
- Citações da bibliografia da tese na abertura (Song; Alsmadi e Gan; Settles; Zhang et al.)
  e no fechamento (Frénay e Verleysen; Kossen; Hacohen; Gilardi).
