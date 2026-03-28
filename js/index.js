function setTheme(theme) {
    const body = document.body;
    const btn = document.getElementById('theme-toggle');

    body.classList.remove('light-mode', 'dark-mode');

    if (theme === 'light') {
        body.classList.add('light-mode');
        btn.innerHTML = '🌙';
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.add('dark-mode');
        btn.innerHTML = '☀️';
        localStorage.setItem('theme', 'dark');
    }
}

function toggleTheme() {
    const isLight = document.body.classList.contains('light-mode');
    setTheme(isLight ? 'dark' : 'light');
}

function saveActiveProfile(name, image) {
    localStorage.setItem('perfilAtivoNome', name);
    localStorage.setItem('perfilAtivoImagem', image);
}

function bindProfileSelection() {
    const profiles = document.querySelectorAll('a.profile');

    profiles.forEach(profile => {
        profile.addEventListener('click', (event) => {
            const figure = profile.querySelector('figure');
            const img = figure.querySelector('img');
            const caption = figure.querySelector('figcaption');

            if (img && caption) {
                saveActiveProfile(caption.textContent.trim(), img.src);
            }

            // a navegação segue via href do link
        });
    });
}

window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    bindProfileSelection();
});