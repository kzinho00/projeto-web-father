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
 * Módulo para gerenciar a página de recuperação de senha.
 * @module PaginaRecuperacaoSenha
 */
const PaginaRecuperacaoSenha = (function(validacao) {
    const formularioRecuperacao = document.querySelector('.formulario-recuperacao');
    const campoEmail = document.getElementById('emailRecuperacao');

    /**
     * Inicializa os event listeners da página de recuperação de senha.
     */
    function inicializar() {
        if (formularioRecuperacao) {
            formularioRecuperacao.addEventListener('submit', lidarComEnvioDoFormulario);
            campoEmail.addEventListener('input', () => validacao.limparErro(campoEmail));
        }
    }

    /**
     * Lida com o evento de envio do formulário de recuperação de senha.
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

        if (formularioValido) {
            // Simula o envio de instruções de recuperação
            console.log('Solicitação de recuperação de senha para:', campoEmail.value);
            alert(`Instruções de recuperação enviadas para ${campoEmail.value}. Verifique seu e-mail.`);
            formularioRecuperacao.reset();
            // Em uma aplicação real, aqui você faria uma requisição AJAX/Fetch para o backend.
        } else {
            alert('Por favor, corrija o e-mail.');
        }
    }

    return {
        inicializar: inicializar
    };
})(ValidacaoFormulario); // Injeta o módulo de validação

// Inicializa a página de recuperação de senha quando o DOM estiver completamente carregado.
document.addEventListener('DOMContentLoaded', PaginaRecuperacaoSenha.inicializar);