$(document).ready(function() {
    const nav = $('#nav-progress');
    const links = nav.find('.nav-progress__link');

    function updateNavigation() {
        const scrollTop = $(window).scrollTop();
        const windowHeight = $(window).height();
        const maxScroll = Math.max($(document).height() - windowHeight, 1);
        const progress = Math.min(scrollTop / maxScroll, 1) * 100;

        const active = links.filter(function() {
            return $(this.hash).offset().top <= scrollTop + windowHeight * 0.32;
        }).last();
        const level = String(links.index(active) + 1).padStart(2, '0');

        nav.find('.nav-progress__bar-fill').css('width', progress + '%');
        nav.find('.nav-progress__level-number').text(level);
        nav.find('.nav-progress__headline').text('LVL ' + level + ' • ' + active.text());
        links.removeClass('is-active').removeAttr('aria-current');
        active.addClass('is-active').attr('aria-current', 'page');
    }

    $(window).on('scroll resize', updateNavigation);
    updateNavigation();

    if (!window.bootstrap) return;

    const menu = $('#nav-progress-collapse');
    const collapse = new bootstrap.Collapse(menu[0], { toggle: false });
    const hasMouse = window.matchMedia('(hover: hover) and (pointer: fine)');

    nav.on('mouseenter focusin', function() {
        if (hasMouse.matches) collapse.show();
    });

    nav.on('mouseleave focusout', function(e) {
        const focusStayed = e.type === 'focusout' && nav.has(e.relatedTarget).length;
        if (hasMouse.matches && !focusStayed) collapse.hide();
    });

    const button = nav.find('.nav-progress__status');

    button.on('click', function(e) {
        // detail 0: clique vindo do teclado
        if (!hasMouse.matches || e.detail === 0) collapse.toggle();
    });

    nav.on('keydown', function(e) {
        if (e.key !== 'Escape') return;
        button.trigger('focus');
        collapse.hide();
    });

    menu.on('show.bs.collapse hide.bs.collapse', function(e) {
        button.attr('aria-expanded', e.type === 'show');
    });

    // O Bootstrap ignora hide() enquanto o menu ainda abre
    menu.on('shown.bs.collapse', function() {
        if (hasMouse.matches && !nav.is(':hover, :focus-within')) collapse.hide();
    });

    $(document).on('click', function(e) {
        const clickedLink = $(e.target).closest(links).length;
        const clickedOutside = !$(e.target).closest(nav).length;
        if (!hasMouse.matches && (clickedLink || clickedOutside)) collapse.hide();
    });
});
