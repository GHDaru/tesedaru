// Gera defesa-v4.pptx: a defesa no formato da skill academic-pptx (titulos de acao,
// uma figura por slide de resultado, fundo branco, uma fonte, tres cores) sobre a
// skill pptx da Anthropic (pptxgenjs, layouts, tema aplicado no fim).
//
// Uso:  node gerar-defesa.js
// Requer pptxgenjs em ~/.cache/pptx-tools (npm install --prefix) ou no NODE_PATH.
// Numeros: todos da tese entregue a banca (release pdf-latest, "tese daru.pdf"),
// com a fonte no rodape de cada slide, por numero de tabela e de apendice do PDF.

const path = require("path");
const os = require("os");
function req(mod, fallbackDir) {
  try { return require(mod); } catch (e) { return require(path.join(fallbackDir, "node_modules", mod)); }
}
const pptxgen = req("pptxgenjs", path.join(os.homedir(), ".cache", "pptx-tools"));
const SKILL_PPTX = process.env.PPTX_SKILL_DIR || "";

const THEME = {
  name: "FALCO UFPR",
  headFontFace: "Calibri",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "222B27", lt1: "FFFFFF", dk2: "004F38", lt2: "F2F5F3",
    accent1: "004F38", accent2: "2456A6", accent3: "B4432F",
    accent4: "5F6E68", accent5: "A9C4B8", accent6: "C7D3E8",
    hlink: "2456A6", folHlink: "5B4A8A",
  },
};
// hex para opcoes que so aceitam hex (graficos, grades)
const H = { green: "004F38", blue: "2456A6", red: "B4432F", gray: "5F6E68", light: "D9E2DD", ink: "222B27", paleBlue: "9DB4DA", paleGreen: "A9C4B8" };

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9"; // 10 x 5.625 in
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.author = "Gilsiley Henrique Darú";
pres.title = "Aprendizado Ativo com Modelos de Linguagem para Textos Curtos em Português";
const C = pres.SchemeColor;

const M = 0.5;            // margem
const W = 10 - 2 * M;     // largura util
const F = { title: 26, sect: 20, body: 20, label: 16, cite: 12, crumb: 11 };
const SECOES = ["Abertura", "Método", "Pilares 1 e 2", "Pilar 3", "Seleção e escala", "Pilar 4", "Fechamento"];

// ---------- layouts ----------
pres.defineSlideMaster({
  title: "CAPA",
  background: { color: H.green },
  objects: [],
});
pres.defineSlideMaster({
  title: "CONTEUDO",
  background: { color: "FFFFFF" },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: M, y: 0.42, w: W, h: 0.9, fontSize: F.title, bold: true, color: C.accent1, valign: "top", margin: 0 }, text: "" } },
  ],
  slideNumber: { x: 9.1, y: 5.18, w: 0.5, h: 0.3, fontSize: F.cite, color: H.gray, align: "right" },
});
pres.defineSlideMaster({
  title: "APENDICE",
  background: { color: "FFFFFF" },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: M, y: 0.5, w: W, h: 0.85, fontSize: F.title - 2, bold: true, color: C.accent1, valign: "top", margin: 0 }, text: "" } },
  ],
  slideNumber: { x: 9.1, y: 5.18, w: 0.5, h: 0.3, fontSize: F.cite, color: H.gray, align: "right" },
});
pres.defineSlideMaster({
  title: "CONCLUSAO",
  background: { color: H.green },
  objects: [],
  slideNumber: { x: 9.1, y: 5.18, w: 0.5, h: 0.3, fontSize: F.cite, color: "A9C4B8", align: "right" },
});

// ---------- ajudantes ----------
const secoesFeitas = new Set();
function novoSlide(o) {
  if (!secoesFeitas.has(o.sectionTitle)) { pres.addSection({ title: o.sectionTitle }); secoesFeitas.add(o.sectionTitle); }
  return pres.addSlide(o);
}
const T = (opts) => Object.assign({ isTextBox: true, fontFace: "Calibri" }, opts);

function trilha(slide, ativa) {
  const w = W / SECOES.length;
  SECOES.forEach((s, i) => {
    const on = s === ativa;
    slide.addText(s, T({ x: M + i * w, y: 0.1, w, h: 0.24, fontSize: F.crumb, bold: on, color: on ? C.accent2 : C.accent4, align: "center", valign: "middle", margin: 0, objectName: "trilha-" + i }));
  });
}
function fonte(slide, texto) {
  slide.addText(texto, T({ x: M, y: 5.15, w: 8.4, h: 0.32, fontSize: F.cite, color: C.accent4, margin: 0, valign: "middle", objectName: "fonte" }));
}
function corte(slide) {
  slide.addText("pode cortar", T({ x: 7.6, y: 5.18, w: 1.4, h: 0.3, fontSize: 11, italic: true, color: C.accent4, align: "right", margin: 0, objectName: "marca-corte" }));
}
function conteudo(secao, titulo, notas, opts = {}) {
  const s = novoSlide({ masterName: "CONTEUDO", sectionTitle: secao });
  trilha(s, secao);
  s.addText(titulo, { placeholder: "title" });
  if (notas) s.addNotes(notas);
  if (opts.corte) corte(s);
  return s;
}
function apendice(letra, rotulo, titulo, notas) {
  const s = novoSlide({ masterName: "APENDICE", sectionTitle: "Reserva" });
  s.addText(`Reserva ${letra}: ${rotulo}`, T({ x: M, y: 0.15, w: W, h: 0.3, fontSize: 14, italic: true, color: C.accent4, margin: 0 }));
  s.addText(titulo, { placeholder: "title" });
  if (notas) s.addNotes(notas);
  return s;
}
// lista com marcadores; itens: string ou [rotulo em negrito, resto]
function lista(slide, itens, box, size = F.body) {
  const runs = [];
  itens.forEach((it, i) => {
    const last = i === itens.length - 1;
    if (Array.isArray(it)) {
      runs.push({ text: it[0], options: { bold: true, breakLine: false } });
      runs.push({ text: it[1], options: { breakLine: !last } });
    } else {
      runs.push({ text: it, options: { breakLine: !last } });
    }
  });
  slide.addText(runs, T(Object.assign({ fontSize: size, color: C.text1, paraSpaceAfter: 14, valign: "top", margin: [0, 0, 0, 0] }, box)));
}
function caixa(slide, box, cor, fundo, objectName) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: box.x, y: box.y, w: box.w, h: box.h, rectRadius: 0.08, fill: { color: fundo }, line: { color: cor, width: 1.25 }, objectName });
}
function cartao(slide, box, rotulo, texto, cor = C.accent1, fundo = "FFFFFF", size = 18) {
  caixa(slide, box, cor, fundo, "cartao-" + rotulo);
  slide.addText([
    { text: rotulo, options: { bold: true, color: cor, fontSize: 16, breakLine: true } },
    { text: texto, options: { color: C.text1, fontSize: size } },
  ], T({ x: box.x + 0.15, y: box.y + 0.1, w: box.w - 0.3, h: box.h - 0.2, valign: "top", margin: 0, paraSpaceAfter: 4 }));
}
function numero(slide, box, valor, legenda, cor = C.accent1) {
  slide.addText([
    { text: valor, options: { fontSize: 40, bold: true, color: cor, breakLine: true } },
    { text: legenda, options: { fontSize: 16, color: C.text1 } },
  ], T(Object.assign({ valign: "top", margin: 0 }, box)));
}
function nota(slide, box, texto, cor = H.blue) {
  // anotacao "o que ver" sobre a figura
  slide.addText(texto, T(Object.assign({ fontSize: 14, bold: true, color: cor, margin: 0.04, fill: { color: "FFFFFF" }, line: { color: cor, width: 1 } }, box)));
}
const eixo = { catAxisLabelColor: H.gray, valAxisLabelColor: H.gray, catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt", catAxisLabelFontSize: 14, valAxisLabelFontSize: 12, valGridLine: { color: "E3E9E6", size: 0.5 }, catGridLine: { style: "none" }, dataLabelFontFace: "+mn-lt", dataLabelFontSize: 13, dataLabelColor: H.ink, legendFontFace: "+mn-lt", legendFontSize: 13 };
const ax = (o) => Object.assign({}, eixo, o);

// ================= ABERTURA =================
{
  const s = novoSlide({ masterName: "CAPA", sectionTitle: "Abertura" });
  s.addText("Defesa de doutorado · PPGMNE/UFPR", T({ x: 0.7, y: 0.6, w: 6, h: 0.35, fontSize: 14, bold: true, color: "A9C4B8", margin: 0 }));
  s.addText("Aprendizado Ativo com Modelos de Linguagem para Textos Curtos em Português", T({ x: 0.7, y: 1.0, w: 5.7, h: 1.85, fontSize: 33, bold: true, color: "FFFFFF", valign: "top", margin: 0 }));
  s.addText([{ text: "FALCO: ", options: { bold: true } }, { text: "Framework", options: { italic: true } }, { text: " de Aprendizado Ativo com LLM para texto CurtO. Descrições de nota fiscal em 621 categorias." }], T({ x: 0.7, y: 2.95, w: 5.7, h: 0.7, fontSize: 15, color: "D7E5DE", valign: "top", margin: 0 }));
  s.addText([
    { text: "Gilsiley Henrique Darú", options: { bold: true, fontSize: 16, breakLine: true } },
    { text: "Orientador: Prof. Dr. Gustavo Valentim Loch", options: { fontSize: 13, breakLine: true } },
    { text: "Programa de Pós-Graduação em Métodos Numéricos em Engenharia, UFPR · Curitiba, 2026", options: { fontSize: 13 } },
  ], T({ x: 0.7, y: 3.75, w: 5.9, h: 1.0, color: "FFFFFF", margin: 0, valign: "top" }));
  s.addImage({ path: path.join(__dirname, "..", "capa.png"), x: 6.75, y: 0.55, w: 2.55, h: 2.55 * 2253 / 1971, altText: "Capa da tese", objectName: "capa" });
  s.addNotes("[0:30 | 0:30] Cumprimente a banca. 'Bom dia. Vou apresentar a tese Aprendizado Ativo com Modelos de Linguagem para Textos Curtos em Português. A proposta é o FALCO, um framework que reduz o custo de rotular.' Não leia o slide.");
}
{
  const s = conteudo("Abertura", "Descrição de nota fiscal é texto curto, abreviado e espalhado por 621 classes",
    "[1:30 | 2:00] Leia CERV BRAHMA LT 350ML em voz alta. Pouco contexto, abreviação, caixa alta, e 621 classes com cauda longa. Por isso o Macro F1 é implacável e a partida a frio é crítica.");
  s.addText("CERV BRAHMA LT 350ML", T({ x: M, y: 1.5, w: 5.2, h: 0.75, fontFace: "Courier New", fontSize: 28, bold: true, color: C.text1, fill: { color: "F2F5F3" }, line: { color: H.light, width: 1 }, margin: 0.12, valign: "middle", objectName: "exemplo" }));
  s.addText("STIKADINHO   ·   JOGO UNO", T({ x: M, y: 2.4, w: 5.2, h: 0.45, fontFace: "Courier New", fontSize: 18, color: C.accent4, margin: 0 }));
  numero(s, { x: 6.1, y: 1.45, w: 3.4, h: 1.0 }, "250.365", "descrições de 18 varejistas");
  numero(s, { x: 6.1, y: 2.55, w: 3.4, h: 1.0 }, "4 a 50", "caracteres por descrição, mediana 32");
  numero(s, { x: 6.1, y: 3.65, w: 3.4, h: 1.1 }, "5,7%", "na maior classe (biscoito); centenas têm poucas dezenas");
  lista(s, ["Pouco contexto e muita abreviação", "Cauda longa de classes raras"], { x: M, y: 3.2, w: 5.2, h: 1.4 });
  fonte(s, "Fonte: Song et al. (2014); Alsmadi e Gan (2019); Cap. 3 (dados); exemplos da Tab. 5.3");
}
{
  const s = conteudo("Abertura", "Rotular é o custo dominante, e o aprendizado ativo falha justamente na partida a frio",
    "[1:30 | 3:30] O gargalo não é o modelo, é o rótulo. Explique a partida a frio devagar: sem rótulo, o modelo não sabe o que é informativo. Transição: LLMs mexem justamente nessa fase.", { corte: true });
  cartao(s, { x: M, y: 1.55, w: 4.3, h: 2.9 }, "Aprendizado ativo", "Rotula só o que mais informa ao modelo e reduz quantos rótulos são precisos", C.accent1, "FFFFFF", 20);
  cartao(s, { x: 5.2, y: 1.55, w: 4.3, h: 2.9 }, "Onde ele é frágil", "Partida a frio: com poucos rótulos, o modelo ainda não sabe o que é informativo. Retreinar a cada iteração é caro.", C.accent3, "FBEFEC", 20);
  fonte(s, "Fonte: Cap. 1, Problema de pesquisa; Settles (2009); Zhang et al. (2022)");
}
{
  const s = conteudo("Abertura", "Trabalhos recentes usam LLM em partes do ciclo, mas falta a formulação integrada para português",
    "[1:30 | 5:00] Não faça revisão de literatura falada. ActiveLLM e Zhang e Takada tratam partes. Falta a formulação para português e texto curto, com cada componente validado.");
  const cols = [["Aprendizado ativo", "escolher o que rotular", C.accent1], ["Baixa supervisão", "classificar com poucos rótulos", C.accent1], ["LLM na fase inicial", "selecionar e rotular", C.accent2]];
  cols.forEach((c, i) => cartao(s, { x: M + i * 3.05, y: 1.5, w: 2.9, h: 1.15 }, c[0], c[1], c[2], "FFFFFF", 18));
  lista(s, [["Bayer et al. (2026): ", "LLM apoia a seleção com poucos exemplos"], ["Zhang e Takada (2025): ", "LLM como rotulador barato no ciclo"], ["Lacuna: ", "juntar as três peças, validando cada componente"]], { x: M, y: 2.95, w: W, h: 1.9 });
  fonte(s, "Fonte: Cap. 1, Lacuna de pesquisa; Tab. 2.3");
}
{
  const s = conteudo("Abertura", "A tese testa se rotular até 15% da população basta para 95% da acurácia do pool inteiro",
    "[2:30 | 7:30] Leia a pergunta. Diga: o critério foi fixado antes, no pré-registro. Três condições. Acurácia é a métrica do critério; Macro F1 é robustez. Isso volta no slide 20.");
  caixa(s, { x: 1.0, y: 1.5, w: 8.0, h: 1.35 }, C.accent2, "EEF2F9", "pergunta");
  s.addText("Como estruturar um framework de aprendizado ativo para textos curtos em português que reduza o esforço de rotulagem, sem perda relevante de desempenho, usando LLMs nas fases iniciais?", T({ x: 1.2, y: 1.55, w: 7.6, h: 1.25, fontSize: 18, italic: true, color: C.accent2, align: "center", valign: "middle", margin: 0 }));
  numero(s, { x: M, y: 3.15, w: 2.9, h: 1.5 }, "≤ 15%", "da população: no máximo 34.724 rótulos");
  numero(s, { x: 3.55, y: 3.15, w: 2.9, h: 1.5 }, "≥ 95%", "da acurácia com o pool inteiro rotulado");
  numero(s, { x: 6.6, y: 3.15, w: 2.9, h: 1.5 }, "e vencer", "a seleção aleatória e por incerteza, com significância estatística");
  fonte(s, "Fonte: Cap. 1, Questão de pesquisa e hipótese (critério pré-registrado)");
}
{
  const s = conteudo("Abertura", "Quatro pilares sustentam a resposta, e cada um alimenta o seguinte",
    "[1:30 | 9:00] Mapa rápido dos quatro pilares. LCE e a biblioteca activelearning são transversais.");
  const p = [["Pilar 1", "Composição do conjunto inicial"], ["Pilar 2", "Partida a frio sem rótulos (DRI-SL)"], ["Pilar 3", "LLM como oráculo"], ["Pilar 4", "Framework integrado contra referências"]];
  p.forEach((x, i) => {
    cartao(s, { x: M + i * 2.3, y: 1.6, w: 2.05, h: 1.75 }, x[0], x[1], i === 2 ? C.accent2 : C.accent1, "FFFFFF", 18);
    if (i < 3) s.addShape(pres.shapes.RIGHT_ARROW, { x: M + i * 2.3 + 2.07, y: 2.35, w: 0.2, h: 0.25, fill: { color: H.gray }, line: { color: H.gray }, objectName: "seta-" + i });
  });
  s.addText([{ text: "Transversais: ", options: { bold: true } }, { text: "a métrica LCE, de eficiência de curva de aprendizado, e a biblioteca activelearning" }], T({ x: M, y: 3.75, w: W, h: 0.8, fontSize: F.body, color: C.text1, margin: 0 }));
  fonte(s, "Fonte: Cap. 1, Objetivos");
}

// ================= MÉTODO =================
{
  const s = conteudo("Método", "O FALCO ataca o custo nas três etapas em que o aprendizado ativo é frágil",
    "[2:30 | 11:30] Caminhe da esquerda para a direita: pool, Fase 1 com DRI-SL, Fase 2 com incerteza e classificador leve, parada por estagnação, classificador forte uma vez no fim. Os oráculos embaixo, em papéis de custo crescente, decididos pelo gate. O diferencial é disciplina de medição.");
  const y = 1.55, h = 0.95;
  const bx = [["Pool U", "sem rótulo", 0.5, 1.35, "FFFFFF", C.accent4], ["Fase 1", "DRI-SL monta o L0", 2.05, 1.65, "EAF2EE", C.accent1], ["Fase 2", "incerteza + classificador leve", 3.9, 1.85, "EAF2EE", C.accent1], ["Parada", "estagnação", 5.95, 1.4, "FFFFFF", C.accent4], ["Classificador forte", "BERTimbau, 1× no fim", 7.55, 1.95, "EAF2EE", C.accent1]];
  bx.forEach((b, i) => {
    caixa(s, { x: b[2], y, w: b[3], h }, b[5], b[4], "etapa-" + i);
    s.addText([{ text: b[0], options: { bold: true, fontSize: 16, breakLine: true, color: C.text1 } }, { text: b[1], options: { fontSize: 14, color: C.accent4 } }], T({ x: b[2] + 0.05, y, w: b[3] - 0.1, h, align: "center", valign: "middle", margin: 0 }));
    if (i < 4) s.addShape(pres.shapes.RIGHT_ARROW, { x: b[2] + b[3] + 0.02, y: y + 0.36, w: bx[i + 1][2] - b[2] - b[3] - 0.04, h: 0.22, fill: { color: H.gray }, line: { color: H.gray }, objectName: "fluxo-" + i });
  });
  caixa(s, { x: 2.05, y: 3.25, w: 3.7, h: 1.45 }, C.accent2, "EEF2F9", "oraculos");
  s.addText("Oráculos LLM", T({ x: 2.15, y: 3.3, w: 3.5, h: 0.35, fontSize: 16, bold: true, color: C.accent2, align: "center", margin: 0 }));
  s.addText("Inicial (barato)  →  Avançado (caro)", T({ x: 2.15, y: 3.75, w: 3.5, h: 0.4, fontSize: 16, color: C.text1, align: "center", margin: 0 }));
  s.addText("rotulam nas Fases 1 e 2", T({ x: 2.15, y: 4.15, w: 3.5, h: 0.35, fontSize: 14, color: C.accent4, align: "center", margin: 0 }));
  s.addShape(pres.shapes.UP_ARROW, { x: 2.75, y: 2.55, w: 0.25, h: 0.66, fill: { color: H.blue }, line: { color: H.blue }, objectName: "rotula-1" });
  s.addShape(pres.shapes.UP_ARROW, { x: 4.7, y: 2.55, w: 0.25, h: 0.66, fill: { color: H.blue }, line: { color: H.blue }, objectName: "rotula-2" });
  caixa(s, { x: 6.2, y: 3.45, w: 3.3, h: 1.05 }, C.accent3, "FFFFFF", "gate");
  s.addText([{ text: "Gate de 85%, pré-registrado", options: { bold: true, color: C.accent3, fontSize: 16, breakLine: true } }, { text: "decide o papel de cada oráculo", options: { fontSize: 14, color: C.text1 } }], T({ x: 6.3, y: 3.5, w: 3.1, h: 0.95, align: "center", valign: "middle", margin: 0 }));
  fonte(s, "Fonte: Cap. 3, O framework FALCO");
}
{
  const s = conteudo("Método", "A base é pública e auditada, e o erro do próprio gabarito foi medido",
    "[1:30 | 13:00] Destaque a auditoria do gabarito: 719 descrições com rótulo em conflito, retiradas na versão corrigida. A deduplicação antes do particionamento evita vazamento. O veredito é medido na população reservada de 177.490.");
  numero(s, { x: M, y: 1.55, w: 4.0, h: 1.3 }, "250.221", "descrições na versão corrigida, em 621 categorias");
  numero(s, { x: M, y: 3.05, w: 4.0, h: 1.3 }, "177.490", "na população reservada, onde o veredito é medido", C.accent2);
  lista(s, [["Auditoria: ", "719 descrições com rótulo em conflito (1.807 linhas)"], ["Deduplicação ", "antes do particionamento, sem vazamento"], ["Pool de referência: ", "50 mil itens para a régua"]], { x: 4.9, y: 1.6, w: 4.6, h: 3.2 });
  fonte(s, "Fonte: Cap. 3, Dados e auditoria do padrão-ouro");
}
{
  const s = conteudo("Método", "Cada número tem artefato rastreável e teste pareado",
    "[1:30 | 14:30] Frase-assinatura: nenhum número sem artefato rastreável. Dois níveis de classificador: o leve explora em escala, o forte julga a hipótese fora do laço. Testes na Reserva R3.");
  lista(s, [["Pré-registro ", "do critério e do gate"], ["Partições imutáveis", ""], ["Testes: ", "McNemar, bootstrap e Wilcoxon pareados; IC de Wilson"]], { x: M, y: 1.6, w: 4.4, h: 3.2 });
  cartao(s, { x: 5.2, y: 1.55, w: 4.3, h: 1.35 }, "Classificador leve", "PVBin e SGD exploram em escala, dentro do laço", C.accent1, "FFFFFF", 18);
  cartao(s, { x: 5.2, y: 3.1, w: 4.3, h: 1.35 }, "Classificador forte", "BERTimbau julga a hipótese, fora do laço", C.accent2, "EEF2F9", 18);
  fonte(s, "Fonte: Cap. 1, Delimitação; Cap. 3; Souza et al. (2020). Testes: Reserva R3");
}

// ================= PILARES 1 E 2 =================
{
  const s = conteudo("Pilares 1 e 2", "A composição do conjunto inicial pesa mais quanto menor o orçamento",
    "[2:00 | 16:30] O número que fica: 6,4 p.p. de variação só pelo sorteio em L0 = 100. O mecanismo é cobertura de classes. Se a composição importa tanto, construir o L0 é a alavanca antes de existir rótulo.");
  numero(s, { x: M, y: 1.6, w: 4.2, h: 1.9 }, "6,4 p.p.", "de amplitude de acurácia em |L0| = 100, só pelo sorteio do conjunto inicial");
  lista(s, ["47 tamanhos × 30 repetições", "O efeito some a partir de |L0| ≥ 100 mil", "Reprodução independente: divergência ≤ 0,7 p.p."], { x: 5.0, y: 1.6, w: 4.5, h: 3.2 });
  fonte(s, "Fonte: Cap. 4, sensibilidade a L0 e Tab. 4.3; Cap. 6, síntese");
}
{
  const s = conteudo("Pilares 1 e 2", "Sem nenhum rótulo, o DRI-SL supera o melhor indivíduo do AG supervisionado",
    "[3:00 | 19:30] Slide forte. O DRI-SL não usa rótulo e vence o melhor indivíduo de um AG que gastou 2.000 avaliações supervisionadas por cenário. Depois: com protocolo anticircularidade, o AG estava inflado em até 6,3 p.p., então a comparação é conservadora.");
  s.addChart(pres.charts.BAR, [
    { name: "DRI-SL (sem rótulo)", labels: ["100", "500", "1.000", "2.500", "5.000"], values: [41.23, 59.22, 67.39, 73.36, 76.87] },
    { name: "AG, melhor", labels: ["100", "500", "1.000", "2.500", "5.000"], values: [36.71, 56.0, 62.2, 69.28, 74.13] },
    { name: "AG, pior", labels: ["100", "500", "1.000", "2.500", "5.000"], values: [10.86, 36.17, 49.33, 63.92, 70.82] },
  ], ax({ x: M, y: 1.45, w: 5.7, h: 3.6, barDir: "col", barGrouping: "clustered", chartColors: [H.green, H.paleGreen, H.light], showLegend: true, legendPos: "b", valAxisMinVal: 0, valAxisMaxVal: 100, showValAxisTitle: true, valAxisTitle: "acurácia (%)", valAxisTitleFontSize: 12, valAxisTitleColor: H.gray, showCatAxisTitle: true, catAxisTitle: "|L0|", catAxisTitleFontSize: 12, catAxisTitleColor: H.gray, objectName: "grafico-drisl" }));
  nota(s, { x: 2.1, y: 1.55, w: 2.6, h: 0.36 }, "DRI-SL: +4,5 p.p. em |L0| = 100", H.green);
  lista(s, [["Vence ", "o melhor do AG em todos os tamanhos"], ["AG: ", "2.000 avaliações supervisionadas por cenário"], ["Conservador: ", "o AG estava inflado em até 6,3 p.p."]], { x: 6.45, y: 1.55, w: 3.05, h: 3.4 }, 18);
  fonte(s, "Fonte: Tab. 4.2, Cap. 4 (classificador PVBin). DRI-SL em detalhe: Apêndice C da tese");
}

// ================= PILAR 3 =================
{
  const s = conteudo("Pilar 3", "O oráculo barato entrega 95% da acurácia do melhor por 8,5% do custo",
    "[2:00 | 21:30] Custo de zero a 0,92 dólar por mil rótulos. O v4-flash entrega 95% da acurácia do melhor por 8,5% do custo: escolher oráculo é decisão de engenharia. O nemotron grátis volta no ciclo executado.");
  s.addChart(pres.charts.BAR, [{ name: "US$ por mil rótulos", labels: ["gpt-4o", "v4-pro", "glm-5.2", "gpt-4o-mini", "v4-flash", "nemotron (grátis)"], values: [0.923, 0.41, 0.249, 0.051, 0.035, 0.0] }],
    ax({ x: M, y: 1.45, w: 5.7, h: 3.6, barDir: "bar", chartColors: [H.gray, H.green, H.gray, H.gray, H.green, H.blue], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0.000", valAxisMinVal: 0, valAxisMaxVal: 1.1, valAxisHidden: true, valGridLine: { style: "none" }, showLegend: false, objectName: "grafico-custo" }));
  nota(s, { x: 3.3, y: 1.6, w: 2.7, h: 0.36 }, "v4-flash: 78,3% por US$ 0,035", H.green);
  lista(s, [["Acurácia: ", "77 a 83% em 621 classes (gpt-4o-mini: 61%)"], ["Teto ", "supervisionado com 250 mil rótulos: 89,6%"]], { x: 6.45, y: 1.55, w: 3.05, h: 3.4 }, 18);
  fonte(s, "Fonte: Tabs. 5.1 e 5.2, Cap. 5 (amostra S-rand); custos de jul/2026");
}
{
  const s = conteudo("Pilar 3", "Quase metade do erro do LLM está nas convenções do catálogo, não no produto",
    "[1:30 | 23:00] Irmãs que dividem palavra e classes guarda-chuva. O LLM é melhor nas classes raras: Macro F1 zero-shot de 0,79 contra 0,70 do supervisionado leve, com as duas ressalvas da tese. A ablação de prompt está na Reserva R5.", { corte: true });
  s.addChart(pres.charts.BAR, [{ name: "% dos erros", labels: ["Erro semântico genuíno", "Rótulo raro ou inválido", "Predição é guarda-chuva", "Gabarito é guarda-chuva", "Categorias-irmãs"], values: [40, 2, 7, 17, 31] }],
    ax({ x: M, y: 1.45, w: 5.7, h: 3.6, barDir: "bar", chartColors: [H.light, H.light, H.blue, H.blue, H.blue], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0\"%\"", valAxisHidden: true, valAxisMinVal: 0, valAxisMaxVal: 48, valGridLine: { style: "none" }, showLegend: false, objectName: "grafico-erros" }));
  nota(s, { x: 3.5, y: 3.3, w: 2.5, h: 0.36 }, "azul: 55% são convenção", H.blue);
  lista(s, [["Exemplo: ", "ervilha → ervilha em conserva"], ["Macro F1 zero-shot ", "≈ 0,79 contra 0,70 do leve, limite superior"]], { x: 6.45, y: 1.55, w: 3.05, h: 3.4 }, 18);
  fonte(s, "Fonte: Tab. 5.3, Cap. 5 (324 erros do v4-pro, S-strat). Ablação de prompt: Tab. 5.4");
}
{
  const s = conteudo("Pilar 3", "O instrumento de medição muda o resultado: formato de saída e provedor contam",
    "[2:00 | 25:00] A medição é parte do método. Os 6,8% de falsos erros com saída livre, e o mesmo modelo divergindo de si mesmo entre provedores. O enum com validação estrita é o modo de produção do FALCO.");
  cartao(s, { x: M, y: 1.55, w: 4.3, h: 3.25 }, "Formato da saída", "", C.accent2, "FFFFFF");
  numero(s, { x: 0.7, y: 2.0, w: 3.9, h: 1.3 }, "0,0% → 6,8%", "rótulos inválidos ao trocar enum por saída livre", C.accent2);
  s.addText("gpt-4o-mini, mesmas 1.000 instâncias; acurácia quase igual (61,3% e 60,5%)", T({ x: 0.7, y: 3.55, w: 3.9, h: 1.0, fontSize: 16, color: C.text1, margin: 0, valign: "top" }));
  cartao(s, { x: 5.2, y: 1.55, w: 4.3, h: 3.25 }, "Quem serve o modelo", "", C.accent2, "FFFFFF");
  numero(s, { x: 5.4, y: 2.0, w: 3.9, h: 1.3 }, "p < 0,001", "o mesmo modelo diverge de si entre dois provedores", C.accent2);
  s.addText("850 itens pareados. Registrar modelo, provedor e modo de saída", T({ x: 5.4, y: 3.55, w: 3.9, h: 1.0, fontSize: 16, color: C.text1, margin: 0, valign: "top" }));
  fonte(s, "Fonte: Cap. 5, RQ4 e regime de custo zero");
}
{
  const s = conteudo("Pilar 3", "Nenhum oráculo passa do gate de 85%, então o cenário central é rótulo ruidoso",
    "[1:30 | 26:30] O cenário central é aprendizado com rótulo ruidoso. A configuração derivada é v4-flash como Inicial e v4-pro como Avançado. Diga com clareza: o ciclo executado usou o nemotron gratuito.");
  const labs = ["v4-pro", "gpt-4o", "v4-flash", "nemotron", "glm-5.2", "gpt-4o-mini"];
  s.addChart([
    { type: pres.charts.BAR, data: [{ name: "Acurácia (%)", labels: labs, values: [82.1, 80.9, 78.3, 77.9, 77.3, 61.3] }], options: { barDir: "col", chartColors: [H.green, H.gray, H.green, H.blue, H.gray, H.gray], showValue: true } },
    { type: pres.charts.LINE, data: [{ name: "Gate 85%", labels: labs, values: [85, 85, 85, 85, 85, 85] }], options: { chartColors: [H.red], lineSize: 2, lineDataSymbol: "none" } },
  ], ax({ x: M, y: 1.45, w: 5.7, h: 3.6, valAxisMinVal: 50, valAxisMaxVal: 90, showValue: false, dataLabelFormatCode: "0.0", showLegend: false, objectName: "grafico-gate" }));
  nota(s, { x: 4.75, y: 1.5, w: 1.3, h: 0.34 }, "gate: 85%", H.red);
  cartao(s, { x: 6.45, y: 1.55, w: 3.05, h: 1.55 }, "Configuração derivada", "v4-flash como Inicial, v4-pro como Avançado", C.accent1, "FFFFFF", 18);
  cartao(s, { x: 6.45, y: 3.3, w: 3.05, h: 1.4 }, "Ciclo executado", "nemotron, o oráculo gratuito", C.accent2, "EEF2F9", 18);
  fonte(s, "Fonte: Tab. 5.1 e decisão do gate, Cap. 5; acurácia na S-rand");
}

// ================= SELEÇÃO E ESCALA =================
{
  const s = conteudo("Seleção e escala", "Com oráculo perfeito, toda estratégia de incerteza vence a aleatória",
    "[1:30 | 28:00] Oito de oito sementes; p = 0,0078 é o mínimo possível com oito pares. Com 621 classes, as de margem superam a entropia. A LCE está na Reserva R7.", { corte: true });
  s.addChart(pres.charts.BAR, [{ name: "LCE", labels: ["margem", "confiança", "entropia", "híbrida", "aleatória"], values: [0.528, 0.518, 0.493, 0.476, 0.444] }],
    ax({ x: M, y: 1.45, w: 5.7, h: 3.6, barDir: "col", chartColors: [H.green, H.green, H.green, H.green, H.gray], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0.000", valAxisMinVal: 0.3, valAxisMaxVal: 0.58, showLegend: false, showValAxisTitle: true, valAxisTitle: "LCE (Macro F1)", valAxisTitleFontSize: 12, valAxisTitleColor: H.gray, objectName: "grafico-e1" }));
  nota(s, { x: 3.7, y: 1.5, w: 2.4, h: 0.5 }, "todas: p = 0,0078 contra aleatória", H.green);
  lista(s, [["8 sementes, ", "8 de 8 a favor da incerteza"], ["Margens ", "superam a entropia com 621 classes"]], { x: 6.45, y: 1.55, w: 3.05, h: 3.4 }, 18);
  fonte(s, "Fonte: Tab. 5.5, Cap. 5; LCE definida no Apêndice A da tese");
}
{
  const s = conteudo("Seleção e escala", "A vantagem da incerteza sobrevive até 40% de rótulos errados",
    "[1:30 | 29:30] A retenção é igual nas duas estratégias. O desenho é pessimista: ruído uniforme, enquanto o ruído real é estruturado. Os oráculos reais ficam entre ε 0,17 e 0,23.", { corte: true });
  s.addChart(pres.charts.SCATTER, [
    { name: "ε", values: [0, 0.1, 0.2, 0.4] },
    { name: "Entropia", values: [0.398, 0.347, 0.294, 0.215] },
    { name: "Aleatória", values: [0.339, 0.294, 0.252, 0.186] },
  ], ax({ x: M, y: 1.45, w: 5.7, h: 3.6, chartColors: [H.green, H.gray], lineSize: 2.5, lineDataSymbol: "circle", lineDataSymbolSize: 8, valAxisMinVal: 0.15, valAxisMaxVal: 0.42, catAxisMinVal: 0, catAxisMaxVal: 0.42, showLegend: true, legendPos: "b", showValAxisTitle: true, valAxisTitle: "Macro F1", valAxisTitleFontSize: 12, valAxisTitleColor: H.gray, showCatAxisTitle: true, catAxisTitle: "taxa de ruído ε", catAxisTitleFontSize: 12, catAxisTitleColor: H.gray, objectName: "grafico-ruido" }));
  s.addShape(pres.shapes.RECTANGLE, { x: 3.32, y: 1.65, w: 0.66, h: 2.75, fill: { color: H.blue, transparency: 85 }, line: { color: H.blue, width: 0.5, transparency: 50 }, objectName: "faixa-oraculos" });
  nota(s, { x: 3.0, y: 1.5, w: 1.4, h: 0.34 }, "oráculos reais", H.blue);
  lista(s, [["p = 0,0078 ", "em todo ε"], ["Retenção igual: ", "87%, 74% e 54%"], ["Ruído uniforme: ", "o caso pessimista"]], { x: 6.45, y: 1.55, w: 3.05, h: 3.4 }, 18);
  fonte(s, "Fonte: Tabs. 5.5 (ε = 0) e 5.6, Cap. 5; 8 sementes; Frénay e Verleysen (2014)");
}
{
  const s = conteudo("Seleção e escala", "Em escala, menos rótulos podem render mais, e a autoavaliação engana",
    "[2:30 | 32:00] Entropia satura com cerca de metade dos rótulos da aleatória. Rotular tudo pode piorar o Macro F1, porque a amostra ativa é mais balanceada que a natural. A autoavaliação engana nos dois sentidos, por isso o FALCO exige conjunto reservado. Se perguntarem do DRI-SL-C: teto do SGD de 0,441 para 0,491, semente única.");
  numero(s, { x: M, y: 1.6, w: 2.85, h: 2.2 }, "9.100", "rótulos para a entropia saturar no SGD, contra 15.500 da aleatória (8 sementes)");
  numero(s, { x: 3.575, y: 1.6, w: 2.85, h: 2.2 }, "0,59 → 0,44", "Macro F1 do SGD com 15 mil por entropia e com o pool inteiro", C.accent2);
  numero(s, { x: 6.65, y: 1.6, w: 2.85, h: 2.2 }, "−14 / +34", "p.p. de viés da autoavaliação em acurácia e em Macro F1", C.accent3);
  s.addText("Consequência de desenho: o FALCO exige conjunto de validação reservado", T({ x: M, y: 4.2, w: W, h: 0.5, fontSize: F.body, bold: true, color: C.text1, margin: 0 }));
  fonte(s, "Fonte: Tab. 5.7 e escala populacional, Cap. 5; Kossen et al. (2021)");
}

// ================= PILAR 4 =================
{
  const s = conteudo("Pilar 4", "Um juiz forte, treinado fora do laço, separa as causas em cinco braços",
    "[2:00 | 34:00] BERTimbau treinado uma vez por braço. Cada braço isola uma causa. O lote 16 foi achado: com lote 128 tudo estava sub-treinado. Onde cada experimento rodou: Reserva R2.");
  const rows = [["Braço", "Treino", "Isola"], ["A", "pipeline real, rótulos do oráculo", "o ciclo"], ["B", "mesmos itens, gabarito", "o ruído"], ["C", "aleatório, gabarito", "a seleção"], ["E", "15 mil por entropia, gabarito", "o orçamento"], ["D", "pool inteiro, gabarito", "a régua"]];
  s.addTable(rows.map((r, i) => r.map((c) => ({ text: c, options: { bold: i === 0, color: i === 0 ? THEME.colors.accent4 : THEME.colors.dk1, fontSize: i === 0 ? 14 : 18, fontFace: "Calibri" } }))),
    { x: M, y: 1.5, w: 5.7, colW: [0.7, 3.3, 1.7], rowH: 0.48, border: { type: "solid", pt: 0.5, color: "D9E2DD" }, valign: "middle", objectName: "tabela-bracos" });
  lista(s, ["3 sementes; avaliação nos 177.490", ["Lote 16 é achado: ", "Macro F1 de D foi de 0,368 a 0,459"]], { x: 6.45, y: 1.55, w: 3.05, h: 3.4 }, 18);
  fonte(s, "Fonte: Cap. 5, Avaliação com o classificador forte. Onde rodou: Reserva R2");
}
{
  const s = conteudo("Pilar 4", "Na configuração executada, a hipótese não se confirma: 0,705 contra 0,843",
    "[1:30 | 35:30] Leia o gráfico. Diga com calma: na configuração executada, a hipótese não se confirma. Não se desculpe: o valor está na decomposição, que vem agora. Por que lote 16: Reserva R1.");
  const labs = ["A ciclo real", "B", "C", "E", "D régua"];
  s.addChart([
    { type: pres.charts.BAR, data: [{ name: "Acurácia", labels: labs, values: [0.705, 0.777, 0.788, 0.822, 0.887] }], options: { barDir: "col", chartColors: [H.red, H.gray, H.gray, H.gray, H.green], showValue: true } },
    { type: pres.charts.LINE, data: [{ name: "Critério 0,843", labels: labs, values: [0.843, 0.843, 0.843, 0.843, 0.843] }], options: { chartColors: [H.green], lineSize: 2, lineDataSymbol: "none" } },
  ], ax({ x: M, y: 1.45, w: 5.7, h: 3.6, valAxisMinVal: 0.6, valAxisMaxVal: 0.92, showValue: false, dataLabelFormatCode: "0.000", showLegend: false, objectName: "grafico-e3p" }));
  nota(s, { x: 1.2, y: 1.6, w: 1.6, h: 0.34 }, "critério: 0,843", H.green);
  lista(s, [["A parou ", "em 11.936 rótulos (5,2% da população)"], ["Teto permitido: ", "34.724"], ["Macro F1 de A: ", "0,297 contra 0,436"]], { x: 6.45, y: 1.55, w: 3.05, h: 3.4 }, 18);
  fonte(s, "Fonte: Tab. 5.8, Cap. 5 (média de 3 sementes; E com 2). Lote 16: Reserva R1");
}
{
  const s = conteudo("Pilar 4", "O gargalo é a regra de parada, não o oráculo nem a seleção",
    "[2:30 | 38:00] Três comparações. Ruído: custa acurácia e empata em Macro F1. Seleção: compra Macro F1 e cobertura. Orçamento: o culpado. Como B e E usam gabarito, nenhum oráculo sustentaria o critério sob essa parada.");
  cartao(s, { x: M, y: 1.5, w: W, h: 1.0 }, "A contra B: o ruído do oráculo", "custa 7,2 p.p. de acurácia e empata em Macro F1 (0,297 e 0,299)", C.accent4, "FFFFFF");
  cartao(s, { x: M, y: 2.65, w: W, h: 1.0 }, "B contra C: a seleção ativa", "ganha Macro F1 nas três sementes e cobertura: 634 classes contra 525", C.accent4, "FFFFFF");
  cartao(s, { x: M, y: 3.8, w: W, h: 1.05 }, "E: o orçamento", "15 mil rótulos perfeitos sobem a 0,822; a parada do leve é proxy ruim para o forte", C.accent3, "FBEFEC");
  fonte(s, "Fonte: Cap. 5, decomposição pareada (McNemar e bootstrap pareados)");
}
{
  const s = conteudo("Pilar 4", "O critério cabe no teto: acurácia cruza em 20 mil rótulos, Macro F1 em 30 mil",
    "[3:00 | 41:00] Antecipe 'você mudou a trave?'. Não: a varredura é post hoc, com gabarito, e só localiza onde o critério passa a valer. Acurácia cruza em 20 mil nas três sementes, a menor em 0,850. Macro F1 em 30 mil. E35 fica à frente da régua na média, com uma semente invertendo em Macro F1.");
  const xs = [11.936, 15, 20, 25, 30, 35, 50];
  s.addChart(pres.charts.SCATTER, [
    { name: "mil rótulos", values: xs },
    { name: "Acurácia", values: [0.705, 0.822, 0.858, 0.876, 0.884, 0.889, 0.887] },
    { name: "Critério de acurácia", values: xs.map(() => 0.843) },
    { name: "Macro F1", values: [0.297, 0.351, 0.407, 0.432, 0.455, 0.463, 0.459] },
    { name: "Critério de Macro F1", values: xs.map(() => 0.436) },
  ], ax({ x: M, y: 1.45, w: 5.7, h: 3.6, chartColors: [H.green, H.paleGreen, H.blue, H.paleBlue], lineSize: 2, lineDataSymbol: "circle", lineDataSymbolSize: 6, valAxisMinVal: 0.25, valAxisMaxVal: 0.95, catAxisMinVal: 10, catAxisMaxVal: 52, showLegend: true, legendPos: "b", showCatAxisTitle: true, catAxisTitle: "mil rótulos (teto: 34,7 mil)", catAxisTitleFontSize: 12, catAxisTitleColor: H.gray, objectName: "grafico-varredura" }));
  nota(s, { x: 2.0, y: 2.15, w: 2.3, h: 0.34 }, "acurácia cruza em 20 mil", H.green);
  nota(s, { x: 3.5, y: 2.6, w: 2.3, h: 0.34 }, "Macro F1 cruza em 30 mil", H.blue);
  lista(s, [["3 de 3 sementes ", "nos dois cruzamentos"], ["Post hoc, ", "com gabarito: localiza, não muda o critério"]], { x: 6.45, y: 1.55, w: 3.05, h: 3.4 }, 18);
  fonte(s, "Fonte: Tab. 5.9, Cap. 5 (média de 3 sementes; E com 2)");
}
{
  const s = conteudo("Pilar 4", "O veredito tem duas partes, e as duas são verdadeiras",
    "[1:00 | 42:00] Diga uma parte, pause, diga a outra.");
  cartao(s, { x: M, y: 1.55, w: 4.3, h: 3.2 }, "O critério é atingível", "Acurácia cruza em 20 mil rótulos (8,6%) nas três sementes; Macro F1 em 30 mil (13,0%). Os dois abaixo do teto de 34.724.", C.accent1, "EAF2EE", 20);
  cartao(s, { x: 5.2, y: 1.55, w: 4.3, h: 3.2 }, "A execução parou cedo", "Estagnação do classificador leve em 11.936 rótulos (5,2%). A causa é a regra de parada, não o oráculo.", C.accent3, "FBEFEC", 20);
  fonte(s, "Fonte: Cap. 6, Conclusão");
}

// ================= FECHAMENTO =================
{
  const s = conteudo("Fechamento", "A tese entrega seis contribuições, todas abertas",
    "[1:30 | 43:30] Não leia todas: destaque o FALCO, o DRI-SL com seu limite, e a avaliação de oráculos com 621 classes, muito acima do usual na literatura.");
  const c = [["FALCO", "oráculo LLM progressivo e partida a frio informada"], ["DRI-SL", "e o seu limite no regime contínuo (DRI-SL-C)"], ["Oráculos LLM", "avaliação instrumentada com 621 classes e custo real"], ["LCE", "métrica de curva, posicionada frente à ALC"], ["Base auditada", "pública, com censo de conflitos"], ["activelearning", "biblioteca aberta e o FlowBuilder"]];
  c.forEach((x, i) => cartao(s, { x: M + (i % 3) * 3.05, y: 1.5 + Math.floor(i / 3) * 1.7, w: 2.9, h: 1.55 }, x[0], x[1], C.accent1, "FFFFFF", 16));
  fonte(s, "Fonte: Cap. 6, Contribuições; Darú (2026), activelearning");
}
{
  const s = conteudo("Fechamento", "A principal limitação é a base única, e o próximo passo é a parada ancorada no modelo forte",
    "[2:00 | 45:30] Honesto e curto. A configuração econômica do BERTimbau torna o critério mais exigente, não menos. O próximo passo sai do diagnóstico. Desenho de parada, liberação e deriva: Reserva R6.");
  lista(s, [["Base única, ", "criada pelo autor"], ["BERTimbau econômico: ", "torna o critério mais exigente"], ["Custos datados; ", "regras de fronteira do domínio"]], { x: M, y: 1.6, w: 4.4, h: 3.2 });
  cartao(s, { x: 5.2, y: 1.55, w: 4.3, h: 3.0 }, "Próximo passo", "Parar pelo modelo forte: ajustes periódicos do BERTimbau, ou piso de orçamento no cruzamento medido", C.accent1, "EAF2EE", 20);
  fonte(s, "Fonte: Cap. 6, Limitações e Trabalhos futuros. Parada e liberação: Apêndice G da tese");
}
{
  const s = novoSlide({ masterName: "CONCLUSAO", sectionTitle: "Fechamento" });
  s.addText("Conclusões", T({ x: M, y: 0.35, w: W, h: 0.4, fontSize: 18, color: "A9C4B8", margin: 0 }));
  s.addText([
    { text: "1. O custo de rotular cai nas três etapas: ", options: { bold: true, breakLine: false } },
    { text: "DRI-SL na partida a frio, incerteza num classificador barato e LLM a 77 a 83% por centavos o milhar.", options: { breakLine: true } },
    { text: "2. O critério da hipótese é atingível: ", options: { bold: true, breakLine: false } },
    { text: "20 mil rótulos (8,6% da população) bastam em acurácia, nas três sementes.", options: { breakLine: true } },
    { text: "3. A execução parou cedo por causa conhecida: ", options: { bold: true, breakLine: false } },
    { text: "a parada do classificador leve, não o oráculo nem a seleção.", options: {} },
  ], T({ x: M, y: 0.95, w: W, h: 3.3, fontSize: 21, color: "FFFFFF", paraSpaceAfter: 16, valign: "top", margin: 0 }));
  s.addText("Em linha com Hacohen et al. (2022), sobre representatividade com pouco orçamento, e Gilardi et al. (2023), sobre o custo da anotação por LLM.", T({ x: M, y: 4.3, w: 8.3, h: 0.4, fontSize: 13, italic: true, color: "A9C4B8", margin: 0 }));
  s.addText("Gilsiley Henrique Darú · PPGMNE/UFPR · Obrigado. Perguntas e comentários são bem-vindos.", T({ x: M, y: 4.8, w: 8.3, h: 0.4, fontSize: 14, color: "A9C4B8", margin: 0 }));
  s.addNotes("[1:30 | 47:00] Este slide fica na tela durante as perguntas. Recapitule as três frases e convide: 'Fico à disposição para perguntas e comentários.'");
}
{
  const refs = [
    "Alsmadi, I.; Gan, K. H. (2019). Review of short-text classification. International Journal of Web Information Systems, 15(2):155-182.",
    "Bayer, M.; Lutz, J.; Reuter, C. (2026). ActiveLLM: Large language model-based active learning for textual few-shot scenarios. Transactions of the ACL, 14:1-22.",
    "Darú, G. H. (2024). Categorização de produtos em e-commerce: avaliação do método argmax para classificação de descrições curtas em português. Dissertação de Mestrado, ICMC/USP.",
    "Darú, G. H. (2026). activelearning: biblioteca de aprendizado ativo com oráculo de modelo de linguagem. Software versionado.",
    "Frénay, B.; Verleysen, M. (2014). Classification in the presence of label noise: A survey. IEEE Transactions on Neural Networks and Learning Systems, 25(5):845-869.",
    "Gilardi, F.; Alizadeh, M.; Kubli, M. (2023). ChatGPT outperforms crowd workers for text-annotation tasks. PNAS, 120(30):e2305016120.",
    "Guyon, I.; Cawley, G.; Dror, G.; Lemaire, V. (2011). Results of the active learning challenge. Active Learning and Experimental Design Workshop (AISTATS 2010), v. 16, p. 19-45.",
    "Hacohen, G.; Dekel, A.; Weinshall, D. (2022). Active learning on a budget: Opposite strategies suit high and low budgets. ICML, PMLR 162.",
    "Kossen, J.; Farquhar, S.; Gal, Y.; Rainforth, T. (2021). Active testing: Sample-efficient model evaluation. ICML, PMLR 139.",
    "Reimers, N.; Gurevych, I. (2019). Sentence-BERT: sentence embeddings using Siamese BERT-networks. EMNLP-IJCNLP.",
    "Settles, B. (2009). Active learning literature survey. Computer Sciences Technical Report 1648, University of Wisconsin-Madison.",
    "Song, G.; Ye, Y.; Du, X.; Huang, X.; Bie, S. (2014). Short text classification: A survey. Journal of Multimedia, 9(5):635-643.",
    "Souza, F.; Nogueira, R.; Lotufo, R. (2020). BERTimbau: pretrained BERT models for Brazilian Portuguese. BRACIS.",
    "Zhang, Y.; Takada, S. (2025). Applying LLMs to active learning: Toward cost-efficient cross-task text classification without manually labeled data. International Journal of Intelligent Systems.",
    "Zhang, Z.; Strubell, E.; Hovy, E. (2022). A survey of active learning for natural language processing. EMNLP 2022.",
  ];
  const metade = Math.ceil(refs.length / 2);
  [refs.slice(0, metade), refs.slice(metade)].forEach((parte, k) => {
    const s = novoSlide({ masterName: "APENDICE", sectionTitle: "Referências" });
    s.addText(`Referências (${k + 1} de 2)`, { placeholder: "title" });
    s.addText(parte.map((r, i) => ({ text: r, options: { breakLine: i < parte.length - 1 } })), T({ x: M, y: 1.2, w: W, h: 3.85, fontSize: 12, color: C.text1, paraSpaceAfter: 6, valign: "top", margin: 0 }));
  });
}

// ================= APÊNDICE =================
{
  const s = apendice("R1", "Por que lote 16", "O lote 128 sub-treinava todos os braços, e o E3 foi refeito com lote 16",
    "O lote 128 sub-treinava todos os braços. Um teste de controle na mesma semente isolou o efeito, e a varredura inteira foi refeita com lote 16. Todos os números do E3 na tese são desse regime. O braço E tem duas sementes porque a 123 não rodou nesse regime.");
  const rows = [["Lote de treino", "Macro F1 do braço D", "Situação"], ["128, configuração inicial", "0,3684", "sub-treinava todos os braços"], ["16, regime homogêneo", "0,459", "impresso na tese (Tabs. 5.8 e 5.9)"]];
  s.addTable(rows.map((r, i) => r.map((c) => ({ text: c, options: { bold: i === 0 || i === 2, color: i === 0 ? THEME.colors.accent4 : THEME.colors.dk1, fontSize: i === 0 ? 14 : 18, fontFace: "Calibri", fill: i === 2 ? { color: "EAF2EE" } : undefined } }))),
    { x: M, y: 1.6, w: W, colW: [2.8, 2.0, 4.2], rowH: 0.5, border: { type: "solid", pt: 0.5, color: "D9E2DD" }, valign: "middle", objectName: "tabela-lote" });
  s.addText("Um teste de controle na mesma semente isolou o efeito do lote, e a varredura inteira foi reexecutada. O braço E tem duas sementes (7 e 42): a 123 não rodou nesse regime.", T({ x: M, y: 3.7, w: W, h: 0.9, fontSize: 18, color: C.text1, margin: 0, valign: "top" }));
  fonte(s, "Fonte: Cap. 5, Tab. 5.8 e texto que a precede");
}
{
  const s = apendice("R2", "Onde rodou", "O tamanho de cada experimento foi escolhido para caber no hardware disponível",
    "Onde cada experimento rodou, nos termos da tese: 104 células em CPU no E1 e E4, e o pool de 50 mil para caber numa GPU no E3.");
  const rows = [["Experimento", "Onde e por quê"], ["Pilares 1 e 2", "classificador leve (PVBin); estudo do repositório anterior, reexecutado na biblioteca"], ["E1 e E4", "CPU: pool de 20 mil para as 104 células caberem"], ["E0, oráculos", "APIs dos provedores; a vazão (3 e 18 requisições/min) moldou o desenho"], ["E3", "uma GPU: 5 braços e a varredura, por isso o pool de 50 mil"]];
  s.addTable(rows.map((r, i) => r.map((c) => ({ text: c, options: { bold: i === 0, color: i === 0 ? THEME.colors.accent4 : THEME.colors.dk1, fontSize: i === 0 ? 14 : 18, fontFace: "Calibri" } }))),
    { x: M, y: 1.5, w: W, colW: [2.8, 6.2], rowH: 0.48, border: { type: "solid", pt: 0.5, color: "D9E2DD" }, valign: "middle", objectName: "tabela-ambientes" });
  fonte(s, "Fonte: Cap. 3, Particionamento; Cap. 5, E0 e E1");
}
{
  const s = apendice("R3", "Instrumentação estatística", "A situação escolhe o teste, e oito sementes dão o p mínimo de 0,0078",
    "Situação define o instrumento.");
  const rows = [["Situação", "Instrumento"], ["acurácia de um oráculo numa amostra", "IC de Wilson"], ["dois modelos nas mesmas instâncias", "McNemar exato"], ["diferença de Macro F1 pareada", "bootstrap pareado"], ["estratégias ao longo de sementes", "Wilcoxon pareado (8 sementes: p mín. 0,0078)"]];
  s.addTable(rows.map((r, i) => r.map((c) => ({ text: c, options: { bold: i === 0, color: i === 0 ? THEME.colors.accent4 : THEME.colors.dk1, fontSize: i === 0 ? 14 : 18, fontFace: "Calibri" } }))),
    { x: M, y: 1.5, w: W, colW: [4.3, 4.7], rowH: 0.5, border: { type: "solid", pt: 0.5, color: "D9E2DD" }, valign: "middle", objectName: "tabela-testes" });
  fonte(s, "Fonte: Cap. 2, instrumentação estatística; Cap. 3");
}
{
  const s = apendice("R4", "O algoritmo DRI-SL", "O DRI-SL monta o L0 em duas etapas, sem ver rótulo",
    "Determinístico dada a semente. A etapa lexical evita quase-duplicatas: 7,7% das linhas repetem descrição e rótulo.");
  cartao(s, { x: M, y: 1.5, w: 4.3, h: 3.0 }, "1. Densidade semântica", "Projeta o pool com SBERT, agrupa por k-médias em max(2, ⌊√I⌋) grupos, cota proporcional, mínima de 1", C.accent1, "EAF2EE", 18);
  cartao(s, { x: 5.2, y: 1.5, w: 4.3, h: 3.0 }, "2. Variedade lexical", "Dentro do grupo, escolhe o texto que mais acrescenta termos não cobertos, pesados pelo TF-IDF do grupo", C.accent2, "EEF2F9", 18);
  fonte(s, "Fonte: Apêndice C da tese; Reimers e Gurevych (2019)");
}
{
  const s = apendice("R5", "Ablação de prompt", "Regras de fronteira ajudam na distribuição natural e atrapalham na estratificada",
    "O prompt é variável do instrumento.");
  s.addChart(pres.charts.BAR, [
    { name: "v3 base", labels: ["S-rand", "S-strat"], values: [60.4, 51.8] },
    { name: "v4a regras", labels: ["S-rand", "S-strat"], values: [64.2, 44.8] },
    { name: "v4b regras + exemplos", labels: ["S-rand", "S-strat"], values: [65.0, 41.0] },
  ], ax({ x: M, y: 1.4, w: 5.7, h: 3.6, barDir: "col", barGrouping: "clustered", chartColors: [H.gray, H.green, H.blue], showValue: true, dataLabelFormatCode: "0.0", valAxisMinVal: 30, valAxisMaxVal: 70, showLegend: true, legendPos: "b", objectName: "grafico-prompt" }));
  lista(s, [["S-rand: ", "+3,8 e +4,6 p.p. (p 0,045 e 0,012)"], ["S-strat: ", "−7,0 e −10,8 p.p. (p < 0,001)"], "gpt-4o-mini, 500 itens pareados"], { x: 6.45, y: 1.5, w: 3.05, h: 3.4 }, 18);
  fonte(s, "Fonte: Tab. 5.4, Cap. 5 (McNemar exato contra o v3)");
}
{
  const s = apendice("R6", "Parada, liberação e deriva", "Parar, liberar e retreinar seguem regras numéricas",
    "Apêndice G da tese: três gatilhos de parada, três condições de liberação, três camadas de deriva.");
  cartao(s, { x: M, y: 1.5, w: 2.9, h: 3.2 }, "Parada", "a primeira de: Macro F1 sem ganho > 10⁻³ por 5 iterações; orçamento; fim do pool", C.accent1, "FFFFFF", 16);
  cartao(s, { x: 3.55, y: 1.5, w: 2.9, h: 3.2 }, "Liberação", "estagnou, atingiu o alvo e o IC de Wilson está acima do piso; só então, uma medida no teste", C.accent1, "EAF2EE", 16);
  cartao(s, { x: 6.6, y: 1.5, w: 2.9, h: 3.2 }, "Deriva", "vocabulário novo ou PSI > 0,2; queda de confiança; amostra semanal de 200 itens", C.accent2, "EEF2F9", 16);
  fonte(s, "Fonte: Apêndice G da tese");
}
{
  const s = apendice("R7", "A métrica LCE", "A LCE resume a curva de aprendizado inteira em um número entre 0 e 1",
    "Definição da LCE e diferença para a ALC.");
  s.addText([
    { text: "LCE  =  ∫ m(n) dn  /  [ Perf_base · (n_K − n_1) ]", options: { fontSize: 22, bold: true, color: C.accent2, breakLine: true } },
  ], T({ x: M, y: 1.5, w: W, h: 0.7, margin: 0, fontFace: "Cambria" }));
  lista(s, [["Numerador: ", "área sob a curva, pela regra de Simpson"], ["Normaliza ", "pelo teto do próprio classificador; a ALC usa o máximo da métrica"], ["Compara ", "só execuções com o mesmo orçamento e o mesmo L0"]], { x: M, y: 2.45, w: W, h: 2.4 });
  fonte(s, "Fonte: Apêndice A da tese; Guyon et al. (2011)");
}

(async () => {
  const out = path.join(__dirname, "defesa-v4.pptx");
  await pres.writeFile({ fileName: out });
  if (SKILL_PPTX) {
    const { applyTheme } = require(path.join(SKILL_PPTX, "scripts", "apply_theme.js"));
    await applyTheme(out, THEME);
    console.log("tema aplicado");
  }
  console.log("escrito", out);
})();
