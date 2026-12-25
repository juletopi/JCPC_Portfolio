$(document).ready(function() {
    const themeToggleBtn = $('#theme-toggle-btn');
    const html = $('html');

    function setTheme(theme) {
        html.attr('data-bs-theme', theme);
        themeToggleBtn.find('.pixel-tooltip').text('Tema: ' + (theme === 'light' ? 'claro' : 'escuro'));
        localStorage.setItem('theme', theme);
    }

    setTheme(localStorage.getItem('theme') === 'light' ? 'light' : 'dark');

    themeToggleBtn.on('click', function() {
        setTheme(html.attr('data-bs-theme') === 'dark' ? 'light' : 'dark');
    });
});
