document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav'); // Selector actualizado
    const closeBtn = document.querySelector('.close'); // Selector para el botón de cierre

    if (menuToggle && nav) {
        // Abrir menú
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation(); // Evitar que el clic se propague al document
            nav.classList.add('active');
        });

        // Cerrar menú con el botón X
        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                nav.classList.remove('active');
            });
        }

        // Cerrar menú al hacer clic fuera (Overlay effect implícito)
        document.addEventListener('click', (e) => {
            if (nav.classList.contains('active') && 
                !nav.contains(e.target) && 
                !menuToggle.contains(e.target)) {
                nav.classList.remove('active');
            }
        });

        // Cerrar menú al presionar Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && nav.classList.contains('active')) {
                nav.classList.remove('active');
            }
        });
    }
});
