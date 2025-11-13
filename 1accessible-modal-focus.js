document.addEventListener('DOMContentLoaded', function() {
    // MutationObserver is created to watch for changes in the DOM, specifically looking for added nodes.
    // When a node is added, the observer checks if the node is a modal and sets focus to the modal.
    const modalObserver = new MutationObserver(mutations => {
        console.log('Mutation observed');
        // For each mutation, the script checks if there are any added nodes
        mutations.forEach(mutation => {
            console.log('Mutation', mutation);
            if (mutation.addedNodes) {
                // If an added node is a modal, the script sets focus to the modal
                mutation.addedNodes.forEach(node => {
                    console.log('Node', node);
                    // if the node has the modal class, the script sets focus to the focusable element that matches 
                    // the selector
                    if (node.classList && node.classList.contains(accessibleModalFocusSettings.modalClass)) {
                        const focusableElement = node.querySelector(accessibleModalFocusSettings.focusableElement);
                        if (focusableElement) {
                            // focusableElement.focus();
                            setTimeout(function() {
                                focusableElement.focus();
                            }, 100);
                            alert('Focus set to modal', focusableElement);
                        } else {
                            // If the focusable element is not found, the script will set focus to the fallback element
                            // defined by accessibleModalFocusSettings.fallbackElement.
                            const fallbackElement = node.querySelector(accessibleModalFocusSettings.fallbackElement);
                            if (fallbackElement){
                                fallbackElement.focus();
                            }
                        }
                    }
                });
            }
        });
    });

    modalObserver.observe(document.body, { childList: true, subtree: true });
});