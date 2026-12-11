// 1. Aumentar e diminuir tamanho da fonte
const btnAumentarFonte = document.getElementById("btn-aumentar-fonte");
const btnDiminuirFonte = document.getElementById("btn-diminuir-fonte");

let tamanhoFontePercentual = 100;
const MIN_FONTE = 80;
const MAX_FONTE = 140;
const PASSO_FONTE = 10;

function aplicarTamanhoFonte() {
  document.documentElement.style.fontSize = `${tamanhoFontePercentual}%`;
}

btnAumentarFonte?.addEventListener("click", () => {
  if (tamanhoFontePercentual < MAX_FONTE) {
    tamanhoFontePercentual += PASSO_FONTE;
    aplicarTamanhoFonte();
  }
});

btnDiminuirFonte?.addEventListener("click", () => {
  if (tamanhoFontePercentual > MIN_FONTE) {
    tamanhoFontePercentual -= PASSO_FONTE;
    aplicarTamanhoFonte();
  }
});

// Alto contraste (todas as páginas)
const btnAltoContraste = document.getElementById("btn-alto-contraste");

btnAltoContraste?.addEventListener("click", () => {
  const ativo = document.body.classList.toggle("alto-contraste");
  btnAltoContraste.setAttribute("aria-pressed", String(ativo));
});

// 2. Alterar filtro da img (só na Home)
const btnFiltroImagem = document.getElementById("btn-filtro-imagem");
const imagemBanner = document.getElementById("imagem-banner");
const filtrosImagem = [
  "none",
  "grayscale(100%)",
  "contrast(1.25) saturate(1.2)",
];
let indiceFiltro = 0;

btnFiltroImagem?.addEventListener("click", () => {
  if (!imagemBanner) return;

  indiceFiltro = (indiceFiltro + 1) % filtrosImagem.length;
  imagemBanner.style.filter = filtrosImagem[indiceFiltro];
  btnFiltroImagem.setAttribute("aria-pressed", String(indiceFiltro !== 0));
});

// 3. Ano atual no rodapé
const anoAtual = document.getElementById("ano-atual");
if (anoAtual) {
  anoAtual.textContent = new Date().getFullYear();
}

// 4. Formulário de contato
const formContato = document.getElementById("form-contato");
const mensagemEnvio = document.getElementById("mensagem-envio");

formContato?.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (mensagemEnvio) {
    mensagemEnvio.textContent = "Esta é uma demonstração: nenhum dado foi enviado.";
  }
  formContato.reset();
});
