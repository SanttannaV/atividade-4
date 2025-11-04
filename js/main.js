// Arquivo: js/main.js (Versão Final)

document.addEventListener('DOMContentLoaded', () => {
    const themeToggleButton = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Nomes das classes de tema
    const THEMES = ['light-mode', 'dark-mode', 'high-contrast'];
    
    // 4. FUNÇÃO PARA ATUALIZAR O TEXTO E ARIA-LABEL (Acessibilidade e Intuição)
    function updateToggleText(theme) {
        if (!themeToggleButton) return; // Garante que o botão existe antes de tentar manipulá-lo

        if (theme === 'dark-mode') {
            // Se ESTÁ no Dark Mode, o próximo será Alto Contraste
            themeToggleButton.innerHTML = '👁️ Ativar Alto Contraste';
            themeToggleButton.setAttribute('aria-label', 'Mudar para modo de alto contraste');
        } else if (theme === 'high-contrast') {
            // Se ESTÁ no Alto Contraste, o próximo será Modo Claro
            themeToggleButton.innerHTML = '☀️ Voltar ao Modo Claro';
            themeToggleButton.setAttribute('aria-label', 'Mudar para modo claro');
        } else { // light-mode (padrão)
            // Se ESTÁ no Modo Claro, o próximo será Modo Escuro
            themeToggleButton.innerHTML = '🌙 Ativar Modo Escuro';
            themeToggleButton.setAttribute('aria-label', 'Mudar para modo escuro');
        }
    }

    // 2. FUNÇÃO PARA APLICAR AS CLASSES E ATUALIZAR O DOM
    function applyTheme(theme) {
        // 1. Remove todas as classes de tema
        THEMES.forEach(t => body.classList.remove(t));
        
        // 2. Adiciona a classe do tema selecionado no <body>
        body.classList.add(theme);

        // 3. Salva a preferência no armazenamento local
        localStorage.setItem('theme', theme);

        // 4. Atualiza o texto intuitivo do botão (Chamada Corrigida)
        updateToggleText(theme);
    }

    // 1. FUNÇÃO PARA CARREGAR O TEMA SALVO
    function loadTheme() {
        // Pega o tema salvo, ou usa 'light-mode' como padrão
        const savedTheme = localStorage.getItem('theme') || 'light-mode';
        applyTheme(savedTheme);
    }
    
    // 3. FUNÇÃO PARA MUDAR PARA O PRÓXIMO TEMA (CLICK)
    function toggleTheme() {
        // Pega o tema atual
        let currentTheme = localStorage.getItem('theme') || 'light-mode';
        
        // Determina o índice atual e o próximo índice
        let currentIndex = THEMES.indexOf(currentTheme);
        let nextIndex = (currentIndex + 1) % THEMES.length; // Garante que o ciclo volte para o início
        
        // Pega o nome do próximo tema
        let nextTheme = THEMES[nextIndex];

        // Aplica e salva
        applyTheme(nextTheme);
    }

    // Inicialização
    loadTheme();
    
    // Escutador de Eventos
    if (themeToggleButton) {
        themeToggleButton.addEventListener('click', toggleTheme);
    }
});