document.addEventListener('DOMContentLoaded', () => {
    const profilePhoto = document.getElementById('profilePhoto');
    const modal = document.getElementById('modal');
    const closeModal = document.getElementById('closeModal');
    const form = document.getElementById('contactForm');

    const openModal = () => {
        if (!modal) return;
        modal.style.display = 'block';
        modal.setAttribute('aria-hidden', 'false');
    };

    const hideModal = () => {
        if (!modal) return;
        modal.style.display = 'none';
        modal.setAttribute('aria-hidden', 'true');
    };

    if (profilePhoto) profilePhoto.addEventListener('click', openModal);
    if (closeModal) closeModal.addEventListener('click', hideModal);

    window.addEventListener('click', (e) => {
        if (modal && e.target === modal) hideModal();
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') hideModal();
    });

    if (form) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            if (confirm('Are you sure you want to submit this form?')) {
                // allow native submit (or replace with fetch for AJAX)
                form.submit();
            }
            // cancel keeps user data intact
        });
    }
});