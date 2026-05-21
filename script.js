/**
 * Week 3 Main Functional Application Engine
 * Pure Native ECMAScript — Zero External Frame Requirements
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- State Management Properties ---
    const appState = {
        cartItemCount: 0,
        activeCategoryFilter: 'all',
        activeSearchQuery: ''
    };

    // --- DOM Target Registry Elements ---
    const domRegistry = {
        searchInput: document.getElementById('search-input'),
        filterContainer: document.getElementById('filter-tabs-container'),
        catalogGrid: document.getElementById('catalog-grid'),
        productCards: document.querySelectorAll('.product-card'),
        cartBadge: document.getElementById('cart-count'),
        emptyStateAlert: document.getElementById('empty-state'),
        toastContainer: document.getElementById('toast-container')
    };

    // --- Core Catalog Filter Logic Controller ---
    function processCatalogSearchAndFilters() {
        let visibleCount = 0;
        const currentQuery = appState.activeSearchQuery.toLowerCase().trim();
        const currentCategory = appState.activeCategoryFilter;

        domRegistry.productCards.forEach(card => {
            const cardTitle = card.querySelector('.product-title').textContent.toLowerCase();
            const cardDesc = card.querySelector('.product-desc').textContent.toLowerCase();
            const cardCategory = card.getAttribute('data-item-category');

            // Evaluation Match Conditions
            const matchQuery = cardTitle.includes(currentQuery) || cardDesc.includes(currentQuery);
            const matchCategory = currentCategory === 'all' || cardCategory === currentCategory;

            if (matchQuery && matchCategory) {
                card.classList.remove('hidden');
                visibleCount++;
            } else {
                card.classList.add('hidden');
            }
        });

        // Toggle visibility state for empty catalog filter arrays
        if (visibleCount === 0) {
            domRegistry.emptyStateAlert.classList.remove('hidden');
        } else {
            domRegistry.emptyStateAlert.classList.add('hidden');
        }
    }

    // --- State Mutators & Event Binding Methods ---

    // 1. Search Query Pipeline Execution
    domRegistry.searchInput.addEventListener('input', (event) => {
        appState.activeSearchQuery = event.target.value;
        processCatalogSearchAndFilters();
    });

    // 2. Tab Filter Selection (Using Event Delegation Mechanics)
    domRegistry.filterContainer.addEventListener('click', (event) => {
        const selectedButton = event.target.closest('.filter-btn');
        if (!selectedButton) return;

        // Mutate Active Focus Classes
        domRegistry.filterContainer.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        selectedButton.classList.add('active');

        // Mutate Application Filter State
        appState.activeCategoryFilter = selectedButton.getAttribute('data-category');
        processCatalogSearchAndFilters();
    });

    // 3. Cart State Engine & Interface Alerts (Using Event Delegation Mechanics)
    domRegistry.catalogGrid.addEventListener('click', (event) => {
        const cartTrigger = event.target.closest('.add-cart-btn');
        if (!cartTrigger) return;

        // Locate containing card boundaries context
        const cardParent = cartTrigger.closest('.product-card');
        const productLabel = cardParent.querySelector('.product-title').textContent;

        // Mutate Numeric State Properties
        appState.cartItemCount++;
        domRegistry.cartBadge.textContent = appState.cartItemCount;

        // Trigger dynamic scale-bump interface indicator
        domRegistry.cartBadge.classList.add('bump');
        setTimeout(() => {
            domRegistry.cartBadge.classList.remove('bump');
        }, 150);

        // Instantiate Custom Interface Warning Notification
        instantiateToastMessage(`Added "${productLabel}" to your order.`);
    });

    // --- Interface Feedback Messaging Component ---
    function instantiateToastMessage(messageString) {
        const toastNode = document.createElement('div');
        toastNode.classList.add('toast');
        toastNode.textContent = messageString;

        domRegistry.toastContainer.appendChild(toastNode);

        // Terminate nodes cleanly from DOM memory space after execution ends
        setTimeout(() => {
            toastNode.remove();
        }, 2700);
    }
});