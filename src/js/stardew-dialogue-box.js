$(document).ready(function() {
    const STORAGE_KEY = 'stardew-dialogue-active-tab';
    const tabs = $('.dialogue-tab');

    function setActiveTab(tab) {
        tabs.removeClass('dialogue-tab--active').attr({ 'aria-selected': false, tabindex: -1 });
        tab.addClass('dialogue-tab--active').attr({ 'aria-selected': true, tabindex: 0 });
        $('.dialogue-panel').hide();
        $('#tab-' + tab.data('tab')).show();
        try { localStorage.setItem(STORAGE_KEY, tab.data('tab')); } catch {}
    }

    let savedName;
    try { savedName = localStorage.getItem(STORAGE_KEY); } catch {}

    const savedTab = tabs.filter(function() {
        return $(this).data('tab') === savedName;
    });
    setActiveTab(savedTab.length ? savedTab : tabs.first());

    tabs.on('click', function() {
        setActiveTab($(this));
    });

    tabs.on('keydown', function(e) {
        const step = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
        if (!step) return;

        e.preventDefault();
        const nextTab = tabs.eq((tabs.index(this) + step) % tabs.length);
        setActiveTab(nextTab);
        nextTab.trigger('focus');
    });
});
