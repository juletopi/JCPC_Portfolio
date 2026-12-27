$(document).ready(function() {
    const themeToggleBtn = $('#theme-toggle-btn');
    const html = $('html');

    function setTheme(theme) {
        html.attr('data-bs-theme', theme);
        themeToggleBtn.find('.pixel-tooltip').text('Tema: ' + (theme === 'light' ? 'claro' : 'escuro'));
        try { localStorage.setItem('theme', theme); } catch {}
    }

    setTheme(html.attr('data-bs-theme'));

    themeToggleBtn.on('click', function() {
        setTheme(html.attr('data-bs-theme') === 'dark' ? 'light' : 'dark');
    });
});
