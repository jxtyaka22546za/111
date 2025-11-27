function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const appContainer = document.querySelector('.app-container');
    const hamburgerToggle = document.querySelector('.hamburger-toggle');

    sidebar.classList.toggle('active');
    
    appContainer.classList.toggle('menu-open');

    hamburgerToggle.classList.toggle('is-active');

    if (appContainer.classList.contains('menu-open')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
    
}