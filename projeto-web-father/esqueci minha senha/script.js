document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.auth-form');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = document.getElementById('email');
        const email = emailInput.value;
        
        if (validateEmail(email)) {
            // Simula envio de e-mail
            alert('Instruções de recuperação enviadas para ' + email);
            emailInput.value = '';
        } else {
            alert('Por favor, insira um e-mail válido.');
        }
    });
    
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
});