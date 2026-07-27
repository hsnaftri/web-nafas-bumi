(function(){
    function initProfilePopup() {
        const profileLink = document.getElementById('profileLink');
        const popup = document.getElementById('profilePopup');
        if (!profileLink || !popup) return;

        let hideTimer = null;

        function showPopup() {
            popup.classList.add('show');
            popup.setAttribute('aria-hidden', 'false');
            profileLink.setAttribute('aria-expanded', 'true');
        }

        function hidePopup() {
            popup.classList.remove('show');
            popup.setAttribute('aria-hidden', 'true');
            profileLink.setAttribute('aria-expanded', 'false');
        }

        profileLink.addEventListener('mouseenter', () => { clearTimeout(hideTimer); showPopup(); });
        profileLink.addEventListener('mouseleave', () => { hideTimer = setTimeout(hidePopup, 220); });
        popup.addEventListener('mouseenter', () => { clearTimeout(hideTimer); showPopup(); });
        popup.addEventListener('mouseleave', () => { hideTimer = setTimeout(hidePopup, 220); });

        profileLink.addEventListener('click', (e) => {
            e.preventDefault();
            popup.classList.contains('show') ? hidePopup() : showPopup();
        });

        document.addEventListener('click', (e) => {
            if (!profileLink.contains(e.target) && !popup.contains(e.target)) hidePopup();
        });

        document.addEventListener('keyup', (e) => {
            if (e.key === 'Escape') hidePopup();
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        initProfilePopup();
    });
})();