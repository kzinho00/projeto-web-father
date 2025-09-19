/**
 * Módulo para validação de formulários.
 * @module ValidacaoFormulario
 */
const ValidacaoFormulario = (function() {
    /**
     * Valida um endereço de e-mail.
     * @param {string} email - O e-mail a ser validado.
     * @returns {boolean} True se o e-mail for válido, false caso contrário.
     */
    function validarEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    /**
     * Exibe uma mensagem de erro para um campo de formulário.
     * @param {HTMLElement} campoInput - O elemento input HTML.
     * @param {string} mensagem - A mensagem de erro a ser exibida.
     */
    function exibirErro(campoInput, mensagem) {
        const grupoFormulario = campoInput.closest('.grupo-formulario') || campoInput.closest('.formulario-newsletter');
        if (!grupoFormulario) return;

        let elementoErro = grupoFormulario.querySelector('.grupo-formulario__erro') || grupoFormulario.querySelector('.formulario-newsletter__erro');
        if (!elementoErro) {
            elementoErro = document.createElement('span');
            elementoErro.classList.add('grupo-formulario__erro'); // Ou 'formulario-newsletter__erro'
            elementoErro.setAttribute('aria-live', 'polite');
            grupoFormulario.appendChild(elementoErro);
        }
        elementoErro.textContent = mensagem;
        campoInput.classList.add('campo--invalido');
        campoInput.setAttribute('aria-invalid', 'true');
        campoInput.setAttribute('aria-describedby', campoInput.id + '-erro');
        elementoErro.id = campoInput.id + '-erro';
    }

    /**
     * Limpa a mensagem de erro de um campo de formulário.
     * @param {HTMLElement} campoInput - O elemento input HTML.
     */
    function limparErro(campoInput) {
        const grupoFormulario = campoInput.closest('.grupo-formulario') || campoInput.closest('.formulario-newsletter');
        if (!grupoFormulario) return;

        const elementoErro = grupoFormulario.querySelector('.grupo-formulario__erro') || grupoFormulario.querySelector('.formulario-newsletter__erro');
        if (elementoErro) {
            elementoErro.textContent = '';
            campoInput.classList.remove('campo--invalido');
            campoInput.removeAttribute('aria-invalid');
            campoInput.removeAttribute('aria-describedby');
        }
    }

    return {
        validarEmail,
        exibirErro,
        limparErro
    };
})();

/**
 * Módulo para gerenciar a interatividade da página principal.
 * @module PaginaPrincipal
 */
const PaginaPrincipal = (function(validacao) {
    const botoesFiltro = document.querySelectorAll('.filtro-opcoes__botao');
    const botaoCarregarMais = document.getElementById('botaoCarregarMais');
    const listaTutoriais = document.querySelector('.lista-tutoriais');
    const formularioNewsletter = document.querySelector('.formulario-newsletter');
    const campoEmailNewsletter = document.getElementById('emailNewsletter');
    const formularioBusca = document.querySelector('.busca-formulario');
    const campoBusca = document.getElementById('campoBusca');
    const cardsCategoria = document.querySelectorAll('.card-categoria');
    const menuUsuario = document.querySelector('.menu-usuario');
    const botaoMenuMobile = document.querySelector('.cabecalho__botao-menu-mobile');
    const menuNavegacao = document.querySelector('.cabecalho__menu');

    /**
     * Inicializa todos os event listeners e funcionalidades da página.
     */
    function inicializar() {
        inicializarFiltros();
        inicializarCarregarMais();
        inicializarInteracaoTutoriais();
        inicializarFormularioNewsletter();
        inicializarFormularioBusca();
        inicializarAnimacaoCategorias();
        inicializarFeedbackBotoes();
        inicializarMenuUsuario();
        inicializarMenuMobile();
    }

    /**
     * Inicializa a funcionalidade de filtro de tutoriais.
     */
    function inicializarFiltros() {
        botoesFiltro.forEach(botao => {
            botao.addEventListener('click', lidarComCliqueNoFiltro);
        });
    }

    /**
     * Lida com o clique nos botões de filtro.
     * @param {Event} evento - O evento de clique.
     */
    function lidarComCliqueNoFiltro(evento) {
        botoesFiltro.forEach(btn => {
            btn.classList.remove('filtro-opcoes__botao--ativo');
            btn.setAttribute('aria-pressed', 'false');
        });
        evento.currentTarget.classList.add('filtro-opcoes__botao--ativo');
        evento.currentTarget.setAttribute('aria-pressed', 'true');

        const categoria = evento.currentTarget.dataset.categoria;
        console.log(`Filtrando por: ${categoria}`);

        // Simula o filtro e feedback visual
        if (listaTutoriais) {
            listaTutoriais.style.opacity = '0.5';
            setTimeout(() => {
                listaTutoriais.style.opacity = '1';
                // Em uma aplicação real, aqui você faria uma requisição para carregar tutoriais da categoria
                // e atualizar o DOM com os novos tutoriais.
                alert(`Tutoriais da categoria "${categoria}" carregados (simulação).`);
            }, 300);
        }
    }

    /**
     * Inicializa a funcionalidade do botão "Carregar Mais Tutoriais".
     */
    function inicializarCarregarMais() {
        if (botaoCarregarMais) {
            botaoCarregarMais.addEventListener('click', lidarComCarregarMais);
        }
    }

    /**
     * Lida com o clique no botão "Carregar Mais Tutoriais".
     * @param {Event} evento - O evento de clique.
     */
    function lidarComCarregarMais(evento) {
        const botao = evento.currentTarget;
        const textoOriginal = botao.textContent;
        botao.textContent = 'Carregando...';
        botao.disabled = true;
        botao.setAttribute('aria-busy', 'true');

        // Simula um delay de carregamento de dados
        setTimeout(() => {
            if (listaTutoriais) {
                // Cria e adiciona novos tutoriais (simulação)
                for (let i = 0; i < 2; i++) { // Adiciona 2 novos tutoriais
                    const novoTutorial = document.createElement('article');
                    novoTutorial.classList.add('item-tutorial');
                    novoTutorial.innerHTML = `
                        <div class="item-tutorial__informacoes">
                            <h3 class="item-tutorial__titulo">Novo Tutorial Carregado ${Date.now()}</h3>
                            <p class="item-tutorial__descricao">Este é um tutorial adicional carregado dinamicamente para demonstrar a funcionalidade.</p>
                            <div class="item-tutorial__meta">
                                <span class="item-tutorial__categoria">Dinâmico</span>
                                <span class="item-tutorial__duracao"><i class="far fa-clock" aria-hidden="true"></i> 20 min</span>
                                <span class="item-tutorial__autor">Por Web Father</span>
                            </div>
                        </div>
                        <div class="item-tutorial__acoes">
                            <button class="botao-acao" data-acao="favoritar" aria-label="Adicionar aos favoritos"><i class="far fa-bookmark" aria-hidden="true"></i></button>
                            <button class="botao-acao" data-acao="curtir" aria-label="Curtir tutorial"><i class="far fa-thumbs-up" aria-hidden="true"></i></button>
                        </div>
                    `;
                    listaTutoriais.appendChild(novoTutorial);
                    // Adiciona event listeners para os novos botões de ação
                    novoTutorial.querySelectorAll('.botao-acao').forEach(btn => {
                        btn.addEventListener('click', lidarComAcaoTutorial);
                    });
                }
            }
            
            // Retorna o botão ao estado original
            botao.textContent = textoOriginal;
            botao.disabled = false;
            botao.removeAttribute('aria-busy');
            
            alert('Mais tutoriais carregados com sucesso!');
        }, 1500);
    }

    /**
     * Inicializa a interatividade com cards e itens de tutorial.
     */
    function inicializarInteracaoTutoriais() {
        const todosTutoriais = document.querySelectorAll('.card-tutorial, .item-tutorial');
        todosTutoriais.forEach(tutorial => {
            tutorial.addEventListener('click', lidarComCliqueNoTutorial);
        });

        const botoesAcao = document.querySelectorAll('.botao-acao');
        botoesAcao.forEach(botao => {
            botao.addEventListener('click', lidarComAcaoTutorial);
        });
    }

    /**
     * Lida com o clique em um card ou item de tutorial.
     * @param {Event} evento - O evento de clique.
     */
    function lidarComCliqueNoTutorial(evento) {
        // Impede a ação se o clique foi em um botão de ação dentro do tutorial
        if (evento.target.closest('.botao-acao')) {
            return;
        }
        const tituloElemento = evento.currentTarget.querySelector('.card-tutorial__titulo') || evento.currentTarget.querySelector('.item-tutorial__titulo');
        const titulo = tituloElemento ? tituloElemento.textContent : 'Tutorial Desconhecido';
        console.log(`Abrindo tutorial: ${titulo}`);
        alert(`Você clicou no tutorial: ${titulo}`);
        // Em uma aplicação real, redirecionaria para a página de detalhes do tutorial.
        // window.location.href = `/tutoriais/${slugDoTutorial}`;
    }

    /**
     * Lida com o clique nos botões de ação (favoritar, curtir) de um tutorial.
     * @param {Event} evento - O evento de clique.
     */
    function lidarComAcaoTutorial(evento) {
        evento.stopPropagation(); // Impede que o evento chegue ao card/item pai

        const botao = evento.currentTarget;
        const icone = botao.querySelector('i');
        const acao = botao.dataset.acao; // 'favoritar' ou 'curtir'

        if (acao === 'favoritar') {
            const estaFavoritado = icone.classList.toggle('fas');
            icone.classList.toggle('far');
            botao.classList.toggle('botao-acao--ativo', estaFavoritado);
            botao.setAttribute('aria-pressed', estaFavoritado ? 'true' : 'false');
            alert(`Tutorial ${estaFavoritado ? 'adicionado aos' : 'removido dos'} favoritos!`);
        } else if (acao === 'curtir') {
            const estaCurtido = icone.classList.toggle('fas');
            icone.classList.toggle('far');
            botao.classList.toggle('botao-acao--curtido', estaCurtido);
            botao.setAttribute('aria-pressed', estaCurtido ? 'true' : 'false');
            alert(`Tutorial ${estaCurtido ? 'curtido' : 'descurtido'}!`);
        }
        // Em uma aplicação real, aqui você faria uma requisição AJAX/Fetch para o backend
        // para registrar a ação do usuário.
    }

    /**
     * Inicializa a funcionalidade do formulário de newsletter.
     */
    function inicializarFormularioNewsletter() {
        if (formularioNewsletter) {
            formularioNewsletter.addEventListener('submit', lidarComEnvioNewsletter);
            campoEmailNewsletter.addEventListener('input', () => validacao.limparErro(campoEmailNewsletter));
        }
    }

    /**
     * Lida com o envio do formulário de newsletter.
     * @param {Event} evento - O evento de envio.
     */
    function lidarComEnvioNewsletter(evento) {
        evento.preventDefault();
        
        if (!campoEmailNewsletter.value.trim()) {
            validacao.exibirErro(campoEmailNewsletter, 'O e-mail é obrigatório.');
            return;
        }

        if (validacao.validarEmail(campoEmailNewsletter.value)) {
            validacao.limparErro(campoEmailNewsletter);
            console.log('Inscrição na newsletter:', campoEmailNewsletter.value);
            alert('Inscrição na newsletter realizada com sucesso! Verifique seu e-mail.');
            formularioNewsletter.reset();
            // Em uma aplicação real, enviaria o e-mail para o backend.
        } else {
            validacao.exibirErro(campoEmailNewsletter, 'Por favor, insira um e-mail válido.');
        }
    }

    /**
     * Inicializa a funcionalidade do formulário de busca.
     */
    function inicializarFormularioBusca() {
        if (formularioBusca) {
            formularioBusca.addEventListener('submit', lidarComBusca);
        }
    }

    /**
     * Lida com o envio do formulário de busca.
     * @param {Event} evento - O evento de envio.
     */
    function lidarComBusca(evento) {
        evento.preventDefault();
        const termoBusca = campoBusca.value.trim();
        
        if (termoBusca !== '') {
            console.log(`Buscando por: ${termoBusca}`);
            alert(`Buscando tutoriais sobre: "${termoBusca}"`);
            // Em uma aplicação real, redirecionaria para uma página de resultados de busca
            // ou atualizaria a lista de tutoriais na página atual.
        } else {
            alert('Por favor, digite um termo para buscar.');
        }
    }

    /**
     * Inicializa as animações de destaque para os cards de categoria.
     */
    function inicializarAnimacaoCategorias() {
        cardsCategoria.forEach(card => {
            card.addEventListener('mouseenter', () => card.style.transform = 'translateY(-5px)');
            card.addEventListener('mouseleave', () => card.style.transform = 'translateY(0)');
        });
    }

    /**
     * Inicializa o feedback visual para botões.
     */
    function inicializarFeedbackBotoes() {
        const todosBotoes = document.querySelectorAll('.botao');
        todosBotoes.forEach(botao => {
            botao.addEventListener('mousedown', () => botao.style.transform = 'scale(0.98)');
            botao.addEventListener('mouseup', () => botao.style.transform = 'scale(1)');
            botao.addEventListener('mouseleave', () => botao.style.transform = 'scale(1)');
        });
    }

    /**
     * Inicializa o menu de usuário dropdown.
     */
    function inicializarMenuUsuario() {
        if (menuUsuario) {
            menuUsuario.addEventListener('click', function(e) {
                e.stopPropagation(); // Evita que o clique feche o menu imediatamente
                this.classList.toggle('menu-usuario--aberto');
                const dropdown = this.querySelector('.menu-usuario__dropdown');
                const isExpanded = this.classList.contains('menu-usuario--aberto');
                this.setAttribute('aria-expanded', isExpanded);
                if (dropdown) {
                    dropdown.setAttribute('aria-hidden', !isExpanded);
                }
            });

            // Fecha o dropdown se clicar fora
            document.addEventListener('click', function() {
                if (menuUsuario && menuUsuario.classList.contains('menu-usuario--aberto')) {
                    menuUsuario.classList.remove('menu-usuario--aberto');
                    menuUsuario.setAttribute('aria-expanded', 'false');
                    const dropdown = menuUsuario.querySelector('.menu-usuario__dropdown');
                    if (dropdown) {
                        dropdown.setAttribute('aria-hidden', 'true');
                    }
                }
            });
        }
    }

    /**
     * Inicializa o menu mobile.
     */
    function inicializarMenuMobile() {
        if (botaoMenuMobile && menuNavegacao) {
            botaoMenuMobile.addEventListener('click', function() {
                const isExpanded = this.getAttribute('aria-expanded') === 'true' || false;
                this.setAttribute('aria-expanded', !isExpanded);
                menuNavegacao.classList.toggle('cabecalho__menu--aberto');
                // Para acessibilidade, pode-se adicionar aria-hidden ao menu
                menuNavegacao.setAttribute('aria-hidden', isExpanded);
            });
        }
    }

    return {
        inicializar: inicializar
    };
})(ValidacaoFormulario); // Injeta o módulo de validação

// Inicializa a página principal quando o DOM estiver completamente carregado.
document.addEventListener('DOMContentLoaded', PaginaPrincipal.inicializar);