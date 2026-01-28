document.addEventListener('DOMContentLoaded', () => {
    const nomeFranquia = localStorage.getItem('franquiaAtiva');
    const nomeJogo = localStorage.getItem('jogoAtivo');
    
    console.log("Tentando carregar -> Franquia:", nomeFranquia, "| Jogo:", nomeJogo);

    const titulo = document.getElementById('titulo-sub');
    const container = document.getElementById('container-posters');
    const areaBotao = document.getElementById('dynamic-back-button');

    // VERIFICAÇÃO 1: Os dados básicos existem?
    if (!nomeFranquia || !nomeJogo) {
        if (titulo) titulo.innerText = "Erro: Seleção perdida";
        return;
    }

    // VERIFICAÇÃO 2: A franquia existe no bancoDeDados?
    if (!bancoDeDados[nomeFranquia]) {
        if (titulo) titulo.innerText = "Erro: Franquia não encontrada";
        return;
    }

    // TUDO CERTO: Configuração de Títulos
    titulo.innerText = nomeJogo;
    document.title = `${nomeJogo} - Itens`;

    // Botão de Voltar dinâmico
    if (areaBotao) {
        areaBotao.innerHTML = `
            <a href="colecao.html" class="btn-voltar">
                ← Voltar para Coleção ${nomeFranquia}
            </a>
        `;
    }

    const dadosFranquia = bancoDeDados[nomeFranquia];
    
    // VERIFICAÇÃO 3: Encontrar o jogo exato dentro de 'itens'
    const jogoData = dadosFranquia.itens.find(item => item.nome === nomeJogo);

    if (jogoData && jogoData.posters) {
        container.innerHTML = ""; // Limpa o "Carregando"
        
        jogoData.posters.forEach(poster => {
            container.innerHTML += `
                <div class="product-card">
                    <a href="produto.html?personagem=${poster.id}" class="card-link">
                        <img src="${poster.img}" alt="${poster.nome}">
                        <div class="product-info">
                            <h3 class="product-title">${poster.nome}</h3>
                            <p class="product-price">R$ ${poster.preco}</p>
                        </div>
                    </a>
                </div>
            `;
        });
    } else {
        container.innerHTML = "<p style='color: white;'>Nenhum poster cadastrado para " + nomeJogo + ".</p>";
    }
});