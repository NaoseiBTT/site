// --- 1. ESTADO GLOBAL ---
let variacaoAtiva = "";
let tipoAtivo = "Poster";
let tamanhoAtivo = "21 x 29,7 Cm";

const nomeFranquiaSalva = localStorage.getItem('franquiaAtiva');
const nomeJogoSalvo = localStorage.getItem('jogoAtivo'); 
const linkRetorno = "sub-colecao.html";

window.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const idBusca = urlParams.get('personagem');

    // 2. BUSCA OS DADOS NO BANCO
    if (nomeFranquiaSalva && bancoDeDados[nomeFranquiaSalva]) {
        const jogo = bancoDeDados[nomeFranquiaSalva].itens.find(i => i.nome === nomeJogoSalvo);
        
        if (jogo && jogo.posters) {
            gerarInterface(jogo.posters, idBusca);
        }
    }

    configurarCliquesBotoes();
    gerarBotaoVoltar();
});

// --- 3. GERA MINIATURAS E PREENCHE PÁGINA ---
function gerarInterface(posters, idSelecionado) {
    const thumbContainer = document.getElementById('thumb-container');
    const tituloPagina = document.getElementById('item-title');
    
    if (tituloPagina) tituloPagina.innerText = `Coleção ${nomeJogoSalvo}`;
    if (thumbContainer) thumbContainer.innerHTML = "<p>Variações:</p>";

    posters.forEach(poster => {
        const isActive = poster.id === idSelecionado ? 'active' : '';
        
        if (poster.id === idSelecionado) {
            // Primeira carga sem animação para ser instantâneo
            const mainImg = document.getElementById('main-img');
            const varName = document.getElementById('var-name');
            const priceVal = document.getElementById('product-price');
            if (mainImg) mainImg.src = poster.img;
            if (varName) varName.innerText = poster.nome;
            if (priceVal) priceVal.innerText = poster.preco;
            variacaoAtiva = poster.nome;
        }

        const imgThumb = document.createElement('img');
        imgThumb.src = poster.img;
        imgThumb.alt = poster.nome;
        imgThumb.className = `thumb ${isActive}`;
        imgThumb.onclick = () => {
            document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
            imgThumb.classList.add('active');
            atualizarDadosPrincipaisComEfeito(poster); // Chama com o efeito
        };
        
        if (thumbContainer) thumbContainer.appendChild(imgThumb);
    });
}

// --- 4. FUNÇÃO DE TROCA COM EFEITO (SÓ IMAGEM PRINCIPAL) ---
function atualizarDadosPrincipaisComEfeito(poster) {
    const mainImg = document.getElementById('main-img');
    const varName = document.getElementById('var-name');
    const priceVal = document.getElementById('product-price');

    if (mainImg) {
        // Inicia o fade out
        mainImg.style.transition = 'opacity 0.2s ease';
        mainImg.style.opacity = '0';

        setTimeout(() => {
            // Troca os dados no meio da transição
            mainImg.src = poster.img;
            if (varName) varName.innerText = poster.nome;
            if (priceVal) priceVal.innerText = poster.preco;
            variacaoAtiva = poster.nome;

            // Volta a opacidade
            mainImg.style.opacity = '1';
        }, 200);
    }
}

// --- 5. CONTROLES E WHATSAPP ---
function configurarCliquesBotoes() {
    document.querySelectorAll('.opt-btn-tipo').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.opt-btn-tipo').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            tipoAtivo = this.innerText;
        });
    });

    document.querySelectorAll('.opt-btn-tamanho').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.opt-btn-tamanho').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            tamanhoAtivo = this.innerText;
            const campoMedida = document.getElementById('medida-choice');
            if(campoMedida) campoMedida.innerHTML = `Medidas: ${tamanhoAtivo}`;
        });
    });

    const btnSolicitar = document.getElementById('btn-solicitar');
    if (btnSolicitar) {
        btnSolicitar.onclick = () => {
            const mensagem = encodeURIComponent(`Olá! Gostaria de encomendar:
- Item: ${variacaoAtiva}
- Coleção: ${nomeJogoSalvo}
- Tipo: ${tipoAtivo}
- Tamanho: ${tamanhoAtivo}`);
            window.open(`https://wa.me/5587988043612?text=${mensagem}`, '_blank');
        };
    }
}

function gerarBotaoVoltar() {
    const container = document.getElementById('dynamic-back-button');
    if (container) {
        container.innerHTML = `
            <a href="${linkRetorno}" class="btn-voltar" style="margin: 20px 5%; display: block; text-decoration: none; color: #333; font-weight: bold;">
                ← Voltar para ${nomeJogoSalvo}
            </a>`;
    }
}