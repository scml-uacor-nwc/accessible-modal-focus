document.addEventListener('DOMContentLoaded', function() {
    const modalObserver = new MutationObserver(mutations => {
        mutations.forEach(mutation => {
            mutation.addedNodes.forEach(node => {
                let targetNode = node;
                if (node.classList && !node.classList.contains(accessibleModalFocusSettings.modalClass)) {
                    targetNode = node.closest(`.${accessibleModalFocusSettings.modalClass}`);
                }

                if (targetNode && targetNode.classList && targetNode.classList.contains(accessibleModalFocusSettings.modalClass)) {
                    // 1. Attach keydown listener IMMEDIATELY (Capture phase)
                    console.log('Modal found:', targetNode);
                    targetNode.addEventListener('keydown', function(event) {
                        console.log('Keydown event detected:', event.key); // Added log
                        if (event.key === 'Escape') {
                            console.log('Escape key pressed');
                            const closeButton = targetNode.querySelector('.wp-video-popup-close');
                            if (closeButton) {
                                closeButton.focus(); // give focus to the close button
                                closeButton.click(); // Or the plugin's close function
                            }
                        } else if (event.key === 'Tab') {
                            const focusableElements = targetNode.querySelectorAll('a[href], button, input, textarea, select, details,[tabindex]:not([tabindex="-1"])');
                            const firstFocusable = focusableElements[0];
                            const lastFocusable = focusableElements[focusableElements.length - 1];
                            const fallbackElement = targetNode.querySelector(accessibleModalFocusSettings.fallbackElement);

                            if (focusableElements.length > 0) {
                                if (event.shiftKey) {
                                    if (document.activeElement === firstFocusable) {
                                        event.preventDefault();
                                        lastFocusable.focus();
                                    }
                                } else {
                                    if (document.activeElement === lastFocusable) {
                                        event.preventDefault();
                                        if (fallbackElement) {
                                            fallbackElement.focus();
                                        } else {
                                            firstFocusable.focus();
                                        }
                                    }
                                }
                            } else if (fallbackElement) {
                                fallbackElement.focus();
                            }
                        }
                    }, true); // Use capture phase

                    // Set focus to the modal element itself
                    targetNode.setAttribute('tabindex', '-1');
                    targetNode.focus();

                    // 2. Set initial focus (after a small delay)
                    setTimeout(() => {
                        const focusableElement = targetNode.querySelector(accessibleModalFocusSettings.focusableElement);
                        const fallbackElement = targetNode.querySelector(accessibleModalFocusSettings.fallbackElement);

                        if (focusableElement) {
                            focusableElement.focus();
                        } else if (fallbackElement) {
                            fallbackElement.focus();
                        }
                    }, 200);
                }
            });
        });
    });

    modalObserver.observe(document.body, { childList: true, subtree: true });
});