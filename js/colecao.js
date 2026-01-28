document.addEventListener('DOMContentLoaded', () => {
    const franquia = localStorage.getItem('franquiaAtiva');
    const titulo = document.getElementById('titulo-colecao');
    const descricao = document.getElementById('descricao-colecao');
    const container = document.getElementById('container-cards');

    // 1. Verifica se a franquia existe no banco de dados
    if (franquia && bancoDeDados[franquia]) {
        const dadosFranquia = bancoDeDados[franquia];

        // 2. Atualiza os textos da página
        if (titulo) titulo.innerText = franquia;
        if (descricao) descricao.innerText = dadosFranquia.descricao;
        document.title = `Coleção - ${franquia}`;

        // 3. Gera os cards dinamicamente
        if (dadosFranquia.itens && container) {
            container.innerHTML = ""; 
            
            dadosFranquia.itens.forEach(item => {
                // Usamos onclick diretamente para garantir que o dado seja salvo ANTES da navegação
                container.innerHTML += `
                    <div class="product-card" onclick="irParaSubColecao('${item.nome}', '${item.link}')">
                        <img src="${item.img}" alt="${item.nome}">
                        <div class="product-info-mini">
                            <p>${item.nome}</p>
                        </div>
                    </div>
                `;
            });
        }
    } else {
        console.error("Franquia não encontrada no LocalStorage ou Banco de Dados.");
    }
});

/**
 * Função Global para salvar dados e navegar
 * Isso resolve o problema da página "Carregando" na próxima tela
 */
window.irParaSubColecao = (nomeJogo, link) => {
    // Salva todas as variações de nomes que seus scripts usam
    localStorage.setItem('jogoAtivo', nomeJogo);
    localStorage.setItem('nomeDaSubColecao', nomeJogo);
    
    console.log("Salvando jogo ativo:", nomeJogo);
    
    // Navega para a página (ex: sub-colecao.html)
    window.location.href = link;
};