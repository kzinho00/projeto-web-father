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
        const grupoFormulario = campoInput.closest('.grupo-formulario');
        if (!grupoFormulario) return;

        let elementoErro = grupoFormulario.querySelector('.grupo-formulario__erro');
        if (!elementoErro) {
            elementoErro = document.createElement('span');
            elementoErro.classList.add('grupo-formulario__erro');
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
        const grupoFormulario = campoInput.closest('.grupo-formulario');
        if (!grupoFormulario) return;

        const elementoErro = grupoFormulario.querySelector('.grupo-formulario__erro');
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
 * Módulo para gerenciar a página de login.
 * @module PaginaLogin
 */
const PaginaLogin = (function(validacao) {
    const formularioLogin = document.querySelector('.formulario-login');
    const campoEmail = document.getElementById('emailLogin');
    const campoSenha = document.getElementById('senhaLogin');
    const linkEsqueciSenha = document.querySelector('.formulario-login__link-esqueci-senha');
    const botoesSocial = document.querySelectorAll('.login-social .botao--social');

    /**
     * Inicializa os event listeners da página de login.
     */
    function inicializar() {
        if (formularioLogin) {
            formularioLogin.addEventListener('submit', lidarComEnvioDoFormulario);
            campoEmail.addEventListener('input', () => validacao.limparErro(campoEmail));
            campoSenha.addEventListener('input', () => validacao.limparErro(campoSenha));
        }

        if (linkEsqueciSenha) {
            linkEsqueciSenha.addEventListener('click', lidarComEsqueciSenha);
        }

        botoesSocial.forEach(botao => {
            botao.addEventListener('click', lidarComLoginSocial);
        });
    }

    /**
     * Lida com o evento de envio do formulário de login.
     * @param {Event} evento - O evento de envio.
     */
    function lidarComEnvioDoFormulario(evento) {
        evento.preventDefault();

        let formularioValido = true;

        // Validação do e-mail
        if (!campoEmail.value.trim()) {
            validacao.exibirErro(campoEmail, 'O e-mail é obrigatório.');
            formularioValido = false;
        } else if (!validacao.validarEmail(campoEmail.value)) {
            validacao.exibirErro(campoEmail, 'Por favor, insira um e-mail válido.');
            formularioValido = false;
        } else {
            validacao.limparErro(campoEmail);
        }

        // Validação da senha
        if (!campoSenha.value.trim()) {
            validacao.exibirErro(campoSenha, 'A senha é obrigatória.');
            formularioValido = false;
        } else {
            validacao.limparErro(campoSenha);
        }

        if (formularioValido) {
            // Simula o envio de dados para o servidor
            console.log('Dados de login:', {
                email: campoEmail.value,
                senha: campoSenha.value,
                lembrarMe: document.getElementById('lembrarMe').checked
            });
            alert('Login realizado com sucesso! Redirecionando para a página principal...');
            // Em uma aplicação real, aqui você faria uma requisição AJAX/Fetch para o backend
            // e, em caso de sucesso, redirecionaria o usuário.
            // window.location.href = '/tela principal/index.html';
        } else {
            alert('Por favor, corrija os erros no formulário.');
        }
    }

    /**
     * Lida com o clique no link "Esqueceu a senha?".
     * @param {Event} evento - O evento de clique.
     */
    function lidarComEsqueciSenha(evento) {
        evento.preventDefault();
        console.log('Redirecionando para a página de recuperação de senha.');
        window.location.href = evento.currentTarget.href;
    }

    /**
     * Lida com o clique nos botões de login social.
     * @param {Event} evento - O evento de clique.
     */
    function lidarComLoginSocial(evento) {
        evento.preventDefault();
        const provedor = evento.currentTarget.textContent.trim();
        console.log(`Tentando login com ${provedor}`);
        alert(`Simulando login com ${provedor}.`);
        // Em uma aplicação real, aqui você iniciaria o fluxo de autenticação OAuth.
    }

    return {
        inicializar: inicializar
    };
})(ValidacaoFormulario); // Injeta o módulo de validação

// Inicializa a página de login quando o DOM estiver completamente carregado.
document.addEventListener('DOMContentLoaded', PaginaLogin.inicializar);