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

// 2. Alto contraste
const btnAltoContraste = document.getElementById("btn-alto-contraste");

btnAltoContraste?.addEventListener("click", () => {
  const ativo = document.body.classList.toggle("alto-contraste");
  btnAltoContraste.setAttribute("aria-pressed", String(ativo));
});

// 3. Ano atual no rodapé
const anoAtual = document.getElementById("ano-atual");
if (anoAtual) {
  anoAtual.textContent = new Date().getFullYear();
}

// 4. Cardápio via API (TheMealDB) + link do whats 
const URL_API = "https://www.themealdb.com/api/json/v1/1/filter.php?c=Dessert";
const NUMERO_WHATSAPP = "5511999999999";

const listaCards = document.getElementById("lista-cards");
const statusCardapio = document.getElementById("status-cardapio");
const modeloCard = document.getElementById("modelo-card");

function criarLinkWhatsApp(mensagem) {
    return `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
}

function criarCard(sobremesa) {
    const card = modeloCard.content.cloneNode(true);

    const imagem = card.querySelector(".card-imagem");
    const titulo = card.querySelector(".card-titulo");
    const botao = card.querySelector("a");

    // o "/medium" pede a versão mais leve da imagem 
    imagem.src = `${sobremesa.strMealThumb}/medium`;
    imagem.alt = sobremesa.strMeal; 
    titulo.textContent = sobremesa.strMeal;

    botao.href = criarLinkWhatsApp(`Olá, gostaria de pedir a sobremesa: ${sobremesa.strMeal}`);
    botao.setAttribute("aria-label", `Pedir ${sobremesa.strMeal} via WhatsApp`);

    return card;
}

async function carregarCardapio() {
    if (!listaCards || !statusCardapio || !modeloCard) return;

    statusCardapio.classList.remove("erro");
    statusCardapio.textContent = "Carregando sobremesas...";

    try {
        const resposta = await fetch(URL_API);

        if (!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }

        const dados = await resposta.json();

        if (!Array.isArray(dados.meals) || dados.meals.length === 0) {
            statusCardapio.textContent = "Nenhuma sobremesa encontrada no momento.";
            return;
        } 
        
        const fragmento = document.createDocumentFragment();
        dados.meals.forEach((sobremesa) => {
            fragmento.appendChild(criarCard(sobremesa));
        });
        
        listaCards.appendChild(fragmento);

        statusCardapio.textContent = "";
    } catch (erro) {
        console.error(erro); 
        statusCardapio.classList.add("erro");
        statusCardapio.textContent = "Não foi possível carregar o cardápio. Por favor, tente novamente mais tarde.";
    }
}

carregarCardapio();