// Funções de interatividade para a página Web Father

document.addEventListener('DOMContentLoaded', function() {
    // Filtros de tutoriais
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove a classe active de todos os botões
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Adiciona a classe active ao botão clicado
            this.classList.add('active');
            
            // Simula o filtro (em aplicação real, filtraria os tutoriais)
            const category = this.textContent;
            console.log(`Filtrando por: ${category}`);
            
            // Feedback visual
            const tutorialItems = document.querySelectorAll('.tutorial-item');
            tutorialItems.forEach(item => {
                item.style.opacity = '0.5';
                setTimeout(() => {
                    item.style.opacity = '1';
                }, 300);
            });
        });
    });
    
    // Botão de carregar mais tutoriais
    const loadMoreBtn = document.querySelector('.load-more-container .btn');
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            const originalText = this.textContent;
            this.textContent = 'Carregando...';
            this.disabled = true;
            
            // Simula um delay de carregamento
            setTimeout(() => {
                // Adiciona mais tutoriais (em aplicação real, carregaria do servidor)
                const tutorialsList = document.querySelector('.tutorials-list');
                const newTutorial = document.createElement('div');
                newTutorial.className = 'tutorial-item';
                newTutorial.innerHTML = `
                    <div class="tutorial-info">
                        <h3 class="tutorial-title">Novo Tutorial Carregado</h3>
                        <p class="tutorial-description">Este é um tutorial adicional carregado dinamicamente.</p>
                        <div class="tutorial-meta">
                            <span class="category">Exemplo</span>
                            <span class="duration"><i class="far fa-clock"></i> 20 min</span>
                            <span class="author">Por Web Father</span>
                        </div>
                    </div>
                    <div class="tutorial-actions">
                        <button class="action-btn"><i class="far fa-bookmark"></i></button>
                        <button class="action-btn"><i class="far fa-thumbs-up"></i></button>
                    </div>
                `;
                
                tutorialsList.appendChild(newTutorial);
                
                // Retorna o botão ao estado original
                this.textContent = originalText;
                this.disabled = false;
                
                // Feedback para o usuário
                alert('Mais tutoriais carregados com sucesso!');
            }, 1500);
        });
    }
    
    // Interação com os cards de tutorial
    const tutorialCards = document.querySelectorAll('.tutorial-card, .tutorial-item');
    
    tutorialCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Impede a ação se o clique foi em um botão de ação
            if (!e.target.closest('.action-btn')) {
                const title = this.querySelector('.tutorial-title').textContent;
                console.log(`Abrindo tutorial: ${title}`);
                // Em aplicação real, redirecionaria para a página do tutorial
                alert(`Você clicou no tutorial: ${title}`);
            }
        });
    });
    
    // Botões de ação (favoritar, curtir)
    const actionButtons = document.querySelectorAll('.action-btn');
    
    actionButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation(); // Impede que o evento chegue ao card pai
            
            const icon = this.querySelector('i');
            
            if (icon.classList.contains('fa-bookmark')) {
                // Alternar entre favoritado e não favoritado
                if (icon.classList.contains('far')) {
                    icon.classList.replace('far', 'fas');
                    this.style.color = '#f72585';
                    alert('Tutorial adicionado aos favoritos!');
                } else {
                    icon.classList.replace('fas', 'far');
                    this.style.color = '';
                }
            }
            
            if (icon.classList.contains('fa-thumbs-up')) {
                // Alternar entre curtido e não curtido
                if (icon.classList.contains('far')) {
                    icon.classList.replace('far', 'fas');
                    this.style.color = '#4361ee';
                    alert('Tutorial curtido!');
                } else {
                    icon.classList.replace('fas', 'far');
                    this.style.color = '';
                }
            }
        });
    });
    
    // Formulário de newsletter
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('.newsletter-input');
            const email = emailInput.value;
            
            if (email && validateEmail(email)) {
                alert('Inscrição na newsletter realizada com sucesso! Verifique seu e-mail.');
                emailInput.value = '';
            } else {
                alert('Por favor, insira um e-mail válido.');
            }
        });
    }
    
    // Formulário de busca
    const searchForm = document.querySelector('.search-container');
    
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchInput = this.querySelector('.search-input');
            const searchTerm = searchInput.value;
            
            if (searchTerm.trim() !== '') {
                console.log(`Buscando por: ${searchTerm}`);
                alert(`Buscando tutoriais sobre: ${searchTerm}`);
                // Em aplicação real, realizaria a busca
            }
        });
    }
    
    // Validação de e-mail
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Animação de destaque nas categorias
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Feedback visual para botões
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});