document.addEventListener('DOMContentLoaded', function() {
    const modalObserver = new MutationObserver(mutations => {
        mutations.forEach(mutation => {
            mutation.addedNodes.forEach(node => {
                console.log('Added node:', node); // Debugging statement
                if (node.classList) {
                    console.log('Node classes:', node.classList); // Debugging statement
                    console.log('Expected modal class:', accessibleModalFocusSettings.modalClass); // Debugging statement
                }

                // Check if the node itself or its parent contains the modal class
                let targetNode = node;
                console.log ('Node:', node); // Debugging statement
                if (node.classList && !node.classList.contains(accessibleModalFocusSettings.modalClass)) {
                    targetNode = node.closest(`.${accessibleModalFocusSettings.modalClass}`);
                    console.log('Closest modal class (targetNode):', targetNode); // Debugging statement
                }

                if (targetNode && targetNode.classList && targetNode.classList.contains(accessibleModalFocusSettings.modalClass)) {
                    console.log('Processing node with modal class:', targetNode); // Debugging statement
                    const focusableElement = targetNode.querySelector(accessibleModalFocusSettings.focusableElement);
                    console.log('Focusable element:', focusableElement); // Debugging statement
                    const fallbackElement = targetNode.querySelector(accessibleModalFocusSettings.fallbackElement);
                    console.log('Fallback element:', fallbackElement); // Debugging statement

                    if (focusableElement) {
                        setTimeout(() => {
                            focusableElement.focus();
                        }, 200);
                    } else if (fallbackElement) {
                        fallbackElement.focus();
                    }

                    // Attach event listener to the modal itself
                    targetNode.addEventListener('keydown', function(event) {
                        console.log('Keydown event:', event.key); // Debugging statement
                        if (event.key === 'Escape') {
                            console.log('Escape key pressed'); // Debugging statement
                            const closeButton = targetNode.querySelector('.wp-video-popup-close');
                            if (closeButton) {
                                closeButton.focus(); // Give focus to the close button
                                closeButton.click(); // Or call the plugin's close function
                            } else {
                                // Fallback if close button is not found
                                targetNode.style.display = 'none';
                            }
                        } else if (event.key === 'Tab') {
                            console.log('Tab key pressed'); // Debugging statement
                            const focusableElements = targetNode.querySelectorAll('a[href], button, input, textarea, select, details,[tabindex]:not([tabindex="-1"])');
                            console.log('Focusable elements:', focusableElements); // Debugging statement
                            if (focusableElements.length > 0) {
                                const firstFocusable = focusableElements[0];
                                const lastFocusable = focusableElements[focusableElements.length - 1];
                                console.log('First focusable:', firstFocusable); // Debugging statement
                                console.log('Last focusable:', lastFocusable); // Debugging statement

                                if (event.shiftKey) {
                                    if (document.activeElement === firstFocusable) {
                                        console.log('Shift + Tab on first focusable, moving to last focusable');
                                        event.preventDefault();
                                        lastFocusable.focus();
                                    }
                                } else {
                                    if (document.activeElement === lastFocusable) {
                                        console.log('Tab on last focusable, moving to first focusable');
                                        event.preventDefault();
                                        firstFocusable.focus();
                                    }
                                }
                            } else if (fallbackElement) {
                                fallbackElement.focus();
                            }
                        }
                    }, true); // Use capture phase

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
                } else {
                    console.log('Node does not contain modal class');
                }
            });
        });
    });

    modalObserver.observe(document.body, { childList: true, subtree: true });
});