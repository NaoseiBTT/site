// Função para filtrar e exibir as franquias (Jogos ou Animes)
function filtrarCategoria(categoria) {
    const container = document.getElementById('container-franquias');
    if (!container) return;

    // 1. Salva a categoria atual na memória do navegador
    localStorage.setItem('categoriaMenu', categoria);

    container.innerHTML = ""; 

    const listaParaExibir = configHome[categoria];

    if (!listaParaExibir) {
        console.error("Categoria não encontrada no configHome:", categoria);
        return;
    }

    listaParaExibir.forEach(franquia => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        card.onclick = () => {
            localStorage.setItem('franquiaAtiva', franquia.id);
            window.location.href = 'colecao.html';
        };

        card.innerHTML = `
            <img src="${franquia.imgCapa}" alt="${franquia.id}" style="width: 100%; display: block;">
        `;

        container.appendChild(card);
    });

    atualizarBotaoAtivo(categoria);
}

function atualizarBotaoAtivo(categoria) {
    const botoes = document.querySelectorAll('.btn-filtro');
    botoes.forEach(btn => {
        // Verifica se o texto ou o atributo do botão corresponde à categoria
        if (btn.getAttribute('onclick').includes(categoria)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// MODIFICAÇÃO AQUI: Verifica se existe uma categoria salva antes de carregar o padrão
document.addEventListener('DOMContentLoaded', () => {
    const categoriaSalva = localStorage.getItem('categoriaMenu');
    
    if (categoriaSalva) {
        filtrarCategoria(categoriaSalva);
    } else {
        filtrarCategoria('jogos'); // Padrão caso seja a primeira vez no site
    }
});