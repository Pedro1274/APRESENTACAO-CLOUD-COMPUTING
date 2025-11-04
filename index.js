// Navegação entre seções
document.querySelectorAll('.nav-btn').forEach(button => {
    button.addEventListener('click', () => {
        // Remove a classe active de todos os botões e seções
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.content-section').forEach(section => section.classList.remove('active'));
        
        // Adiciona a classe active ao botão clicado
        button.classList.add('active');
        
        // Mostra a seção correspondente
        const targetId = button.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
    });
});

// Elementos interativos (expandir/recolher)
document.querySelectorAll('.interactive-element').forEach(element => {
    element.addEventListener('click', () => {
        const content = element.querySelector('.interactive-content');
        const icon = element.querySelector('span');
        
        if (content.style.display === 'block') {
            content.style.display = 'none';
            icon.textContent = '+';
        } else {
            content.style.display = 'block';
            icon.textContent = '-';
        }
    });
});

// Adicionar um pouco de interatividade visual adicional
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.boxShadow = '0 3px 10px rgba(0,0,0,0.08)';
    });
});