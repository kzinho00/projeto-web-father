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
 * Módulo para gerenciar a página de criação de conta.
 * @module PaginaCadastro
 */
const PaginaCadastro = (function(validacao) {
    const formularioCadastro = document.querySelector('.formulario-cadastro');
    const campoNome = document.getElementById('nome');
    const campoSobrenome = document.getElementById('sobrenome');
    const campoEmail = document.getElementById('emailCadastro');
    const campoSenha = document.getElementById('senhaCadastro');
    const campoConfirmarSenha = document.getElementById('confirmarSenha');
    const campoTermos = document.getElementById('termos');
    const botaoAlternarSenha = document.getElementById('alternarSenha');
    const iconeAlternarSenha = botaoAlternarSenha ? botaoAlternarSenha.querySelector('.alternar-senha__icone') : null;
    const forcaSenhaPreenchimento = document.getElementById('forcaSenhaPreenchimento');
    const forcaSenhaTexto = document.getElementById('forcaSenhaTexto');
    const botoesSocial = document.querySelectorAll('.autenticacao-social .botao--social');

    /**
     * Inicializa os event listeners da página de criação de conta.
     */
    function inicializar() {
        if (formularioCadastro) {
            formularioCadastro.addEventListener('submit', lidarComEnvioDoFormulario);
            campoNome.addEventListener('input', () => validacao.limparErro(campoNome));
            campoSobrenome.addEventListener('input', () => validacao.limparErro(campoSobrenome));
            campoEmail.addEventListener('input', () => validacao.limparErro(campoEmail));
            campoSenha.addEventListener('input', () => {
                validacao.limparErro(campoSenha);
                verificarForcaSenha(campoSenha.value);
                validarConfirmacaoSenha();
            });
            campoConfirmarSenha.addEventListener('input', validarConfirmacaoSenha);
            campoTermos.addEventListener('change', () => validacao.limparErro(campoTermos.closest('.grupo-formulario')));
        }

        if (botaoAlternarSenha && iconeAlternarSenha) {
            botaoAlternarSenha.addEventListener('click', alternarVisibilidadeSenha);
        }

        botoesSocial.forEach(botao => {
            botao.addEventListener('click', lidarComLoginSocial);
        });
    }

    /**
     * Alterna a visibilidade do campo de senha.
     */
    function alternarVisibilidadeSenha() {
        const tipo = campoSenha.getAttribute('type') === 'password' ? 'text' : 'password';
        campoSenha.setAttribute('type', tipo);
        campoConfirmarSenha.setAttribute('type', tipo); // Também alterna a confirmação de senha

        if (iconeAlternarSenha) {
            iconeAlternarSenha.classList.toggle('fa-eye');
            iconeAlternarSenha.classList.toggle('fa-eye-slash');
            botaoAlternarSenha.setAttribute('aria-label', tipo === 'password' ? 'Mostrar senha' : 'Esconder senha');
        }
    }

    /**
     * Verifica a força da senha e atualiza a barra e o texto.
     * @param {string} senha - A senha a ser verificada.
     */
    function verificarForcaSenha(senha) {
        let forca = 0;
        let cor = 'var(--cor-erro)';
        let texto = 'Fraca';

        if (senha.length >= 8) forca += 20;
        if (senha.match(/[a-z]+/)) forca += 20;
        if (senha.match(/[A-Z]+/)) forca += 20;
        if (senha.match(/[0-9]+/)) forca += 20;
        if (senha.match(/[!@#$%^&*(),.?":{}|<>]/)) forca += 20;

        if (forca >= 80) {
            cor = 'var(--cor-sucesso)';
            texto = 'Forte';
        } else if (forca >= 40) {
            cor = 'var(--cor-aviso)';
            texto = 'Média';
        }

        if (forcaSenhaPreenchimento) {
            forcaSenhaPreenchimento.style.width = forca + '%';
            forcaSenhaPreenchimento.style.backgroundColor = cor;
            forcaSenhaPreenchimento.setAttribute('aria-valuenow', forca);
        }
        if (forcaSenhaTexto) {
            forcaSenhaTexto.textContent = `Força da senha: ${texto}`;
            forcaSenhaTexto.style.color = cor;
        }
    }

    /**
     * Valida se os campos de senha e confirmação de senha coincidem.
     */
    function validarConfirmacaoSenha() {
        if (campoConfirmarSenha.value && campoSenha.value !== campoConfirmarSenha.value) {
            validacao.exibirErro(campoConfirmarSenha, 'As senhas não coincidem.');
            return false;
        } else {
            validacao.limparErro(campoConfirmarSenha);
            return true;
        }
    }

    /**
     * Lida com o evento de envio do formulário de criação de conta.
     * @param {Event} evento - O evento de envio.
     */
    function lidarComEnvioDoFormulario(evento) {
        evento.preventDefault();

        let formularioValido = true;

        // Validação do nome
        if (!campoNome.value.trim()) {
            validacao.exibirErro(campoNome, 'O nome é obrigatório.');
            formularioValido = false;
        } else {
            validacao.limparErro(campoNome);
        }

        // Validação do sobrenome
        if (!campoSobrenome.value.trim()) {
            validacao.exibirErro(campoSobrenome, 'O sobrenome é obrigatório.');
            formularioValido = false;
        } else {
            validacao.limparErro(campoSobrenome);
        }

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
        } else if (campoSenha.value.length < 8) {
            validacao.exibirErro(campoSenha, 'A senha deve ter no mínimo 8 caracteres.');
            formularioValido = false;
        } else {
            validacao.limparErro(campoSenha);
        }

        // Validação da confirmação de senha
        if (!validarConfirmacaoSenha()) {
            formularioValido = false;
        }

        // Validação dos termos
        if (!campoTermos.checked) {
            validacao.exibirErro(campoTermos.closest('.grupo-formulario'), 'Você precisa aceitar os Termos de Serviço e Política de Privacidade.');
            formularioValido = false;
        } else {
            validacao.limparErro(campoTermos.closest('.grupo-formulario'));
        }

        if (formularioValido) {
            // Simula a criação de conta
            console.log('Dados de cadastro:', {
                nome: campoNome.value,
                sobrenome: campoSobrenome.value,
                email: campoEmail.value,
                senha: campoSenha.value
            });
            alert(`Conta criada com sucesso para ${campoNome.value}! Verifique seu e-mail para ativar sua conta.`);
            formularioCadastro.reset();
            verificarForcaSenha(''); // Reseta a barra de força da senha
            // Em uma aplicação real, aqui você faria uma requisição AJAX/Fetch para o backend
            // e, em caso de sucesso, redirecionaria o usuário ou mostraria uma mensagem de sucesso.
        } else {
            alert('Por favor, corrija os erros no formulário.');
        }
    }

    /**
     * Lida com o clique nos botões de login social.
     * @param {Event} evento - O evento de clique.
     */
    function lidarComLoginSocial(evento) {
        evento.preventDefault();
        const provedor = evento.currentTarget.textContent.trim();
        console.log(`Tentando cadastro com ${provedor}`);
        alert(`Simulando cadastro com ${provedor}.`);
        // Em uma aplicação real, aqui você iniciaria o fluxo de autenticação OAuth.
    }

    return {
        inicializar: inicializar
    };
})(ValidacaoFormulario); // Injeta o módulo de validação

// Inicializa a página de criação de conta quando o DOM estiver completamente carregado.
document.addEventListener('DOMContentLoaded', PaginaCadastro.inicializar);