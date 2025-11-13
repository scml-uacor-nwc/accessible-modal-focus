document.addEventListener('DOMContentLoaded', function() {
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' || event.key === 'Tab') {
            const modal = event.target.closest('.' + accessibleModalFocusSettings.modalClass);
            if (modal) {
                console.log('Key pressed (delegated):', event.key);

                if (event.key === 'Escape') {
                    const closeButton = modal.querySelector('.wp-video-popup-close');
                    if (closeButton) {
                        closeButton.click();
                    }
                } else if (event.key === 'Tab') {
                    event.stopPropagation(); //prevent propagation to other elements
                    const focusable = modal.querySelectorAll('a[href], button, input, textarea, select, details,[tabindex]:not([tabindex="-1"])');
                    const first = focusable[0];
                    const last = focusable[focusable.length - 1];
                    const fallbackElement = modal.querySelector(accessibleModalFocusSettings.fallbackElement);

                    if (event.shiftKey) {
                        if (document.activeElement === first) {
                            event.preventDefault();
                            last.focus();
                        }
                    } else {
                        if (document.activeElement === last) {
                            event.preventDefault();
                            fallbackElement.focus();
                        }
                    }
                }
            }
        }
    });
});