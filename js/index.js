document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.product-card');

    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Pega o nome que você escreveu no data-franquia
            const nomeFranquia = card.getAttribute('data-franquia');
            
            if (nomeFranquia) {
                // Salva no navegador para a próxima página usar
                localStorage.setItem('franquiaAtiva', nomeFranquia);
                console.log('Franquia selecionada:', nomeFranquia);
                
            }
        });
    });
});

