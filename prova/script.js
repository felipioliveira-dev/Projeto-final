// Aguarda o carregamento completo da página (DOM)
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. MAPEAMENTO DOS BOTÕES DE FILTRO DE EVENTOS
    const btnTodos = document.getElementById('btn-todos');
    const btnChurrasco = document.getElementById('btn-churrasco');
    const btnGastronomico = document.getElementById('btn-gastronomico');

    if(btnTodos && btnChurrasco && btnGastronomico) {
        btnTodos.addEventListener('click', function(e) { alternarFiltro(e, 'todos'); });
        btnChurrasco.addEventListener('click', function(e) { alternarFiltro(e, 'churrasco'); });
        btnGastronomico.addEventListener('click', function(e) { alternarFiltro(e, 'gastronomico'); });
    }

    // 2. FUNÇÃO INTERATIVA PARA FILTRAR OS CARDS DO PORTFÓLIO
    function alternarFiltro(eventoClique, categoria) {
        // Reseta o estilo visual de todos os botões de filtro
        const botoes = document.querySelectorAll('.filter-btn');
        botoes.forEach(btn => {
            btn.classList.remove('btn-warning', 'text-dark', 'active');
            btn.classList.add('btn-outline-warning');
        });

        // Aplica o estilo ativo e legível no botão que sofreu a ação
        const botaoAtivo = eventoClique.currentTarget;
        botaoAtivo.classList.remove('btn-outline-warning');
        botaoAtivo.classList.add('btn-warning', 'text-dark', 'active');

        // Gerencia a exibição dos elementos do portfólio no DOM
        const cardsEventos = document.querySelectorAll('.item-evento');
        cardsEventos.forEach(card => {
            const categoriaCard = card.getAttribute('data-categoria');
            if (categoria === 'todos' || categoriaCard === categoria) {
                card.style.display = 'block'; 
            } else {
                card.style.display = 'none';  
            }
        });
    }

    // 3. VALIDAÇÃO INTERATIVA DO FORMULÁRIO DE CONTATO
    const formContato = document.getElementById('formContato');
    if (formContato) {
        formContato.addEventListener('submit', function(event) {
            event.preventDefault(); // Evita recarregar a página
            
            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const mensagem = document.getElementById('mensagem').value.trim();

            // Validação lógica extra de segurança
            if (nome === "" || email === "" || mensagem === "") {
                alert("⚠️ Por favor, preencha todos os campos do formulário.");
                return;
            }

            // Exibe feedback dinâmico limpo e legível ao usuário
            alert(`🎉 Excelente, ${nome}! Suas informações de contato foram validadas e enviadas com sucesso.`);
            formContato.reset(); // Reseta os campos limpos
        });
    }
});