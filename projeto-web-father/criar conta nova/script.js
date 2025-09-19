document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.auth-form');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const togglePasswordButton = document.getElementById('togglePassword');
    const passwordStrength = document.getElementById('passwordStrength');
    const passwordStrengthText = document.getElementById('passwordStrengthText');
    const passwordMatchError = document.getElementById('passwordMatchError');
    
    // Alternar visibilidade da senha
    togglePasswordButton.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        const icon = this.querySelector('i');
        icon.classList.toggle('fa-eye');
        icon.classList.toggle('fa-eye-slash');
    });
    
    // Verificar força da senha
    passwordInput.addEventListener('input', function() {
        const password = this.value;
        let strength = 0;
        let color = '#e74c3c';
        let text = 'Fraca';
        
        if (password.length >= 8) strength += 20;
        if (password.match(/[a-z]+/)) strength += 20;
        if (password.match(/[A-Z]+/)) strength += 20;
        if (password.match(/[0-9]+/)) strength += 20;
        if (password.match(/[!@#$%^&*(),.?":{}|<>]/)) strength += 20;
        
        if (strength >= 80) {
            color = '#2ecc71';
            text = 'Forte';
        } else if (strength >= 40) {
            color = '#f39c12';
            text = 'Média';
        }
        
        passwordStrength.style.width = strength + '%';
        passwordStrength.style.backgroundColor = color;
        passwordStrengthText.textContent = text;
        passwordStrengthText.style.color = color;
    });
    
    // Verificar se as senhas coincidem
    confirmPasswordInput.addEventListener('input', function() {
        if (this.value !== passwordInput.value) {
            passwordMatchError.textContent = 'As senhas não coincidem';
            passwordMatchError.style.display = 'block';
        } else {
            passwordMatchError.style.display = 'none';
        }
    });
    
    // Envio do formulário
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const firstName = document.getElementById('firstName').value;
        const email = document.getElementById('email').value;
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;
        const terms = document.getElementById('terms').checked;
        
        if (!terms) {
            alert('Você precisa aceitar os Termos de Serviço e Política de Privacidade');
            return;
        }
        
        if (password !== confirmPassword) {
            passwordMatchError.textContent = 'As senhas não coincidem';
            passwordMatchError.style.display = 'block';
            return;
        }
        
        if (validateEmail(email)) {
            // Simula criação de conta
            alert(`Conta criada com sucesso para ${firstName}! Verifique seu e-mail para ativar sua conta.`);
            form.reset();
        } else {
            alert('Por favor, insira um e-mail válido.');
        }
    });
    
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
});