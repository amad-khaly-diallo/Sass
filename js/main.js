const header = document.querySelector('.header');
const menuButton = document.querySelector('.menu-mobile');
const menuOverlay = document.querySelector('.menu-overlay');

menuButton.addEventListener('click', () => {
    const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', !isExpanded);
    header.setAttribute('data-menu-open', !isExpanded);

    // Empêcher le défilement du body quand le menu est ouvert
    document.body.style.overflow = !isExpanded ? 'hidden' : '';
});

// Fonction pour fermer le menu
const closeMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    header.setAttribute('data-menu-open', 'false');
    document.body.style.overflow = '';
};

// Fermer le menu en cliquant sur l'overlay
menuOverlay.addEventListener('click', closeMenu);

// Fermer le menu en cliquant sur les liens
const menuLinks = document.querySelectorAll('.menu-dropdown a');
menuLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
});