
'use strict';

/* =========================================
   GLOBAL SEARCH MANAGER
========================================= */

const SearchManager = {

    dialog: null,

    input: null,

    resultsContainer: null,

    pages: [],

    results: [],

    selectedIndex: 0,

    lastFocusedElement: null,


    /* =====================================
       BUILD SEARCH INDEX
    ====================================== */

    buildIndex() {

        const links = document.querySelectorAll(
            '#app-sidebar [data-nav-link]'
        );

        const uniquePages = new Map();

        links.forEach(link => {

            const label = link.textContent.trim();

            const url = new URL(
                link.href,
                window.location.href
            );

            if (
                !label ||
                url.origin !== window.location.origin
            ) {
                return;
            }

            const group = link.closest(
                '.sidebar-group'
            );

            const category = group?.querySelector(
                '.sidebar-group-title'
            )?.textContent.trim() || 'Pages';

            uniquePages.set(url.href, {

                title: label,

                category: category,

                url: url.href

            });

        });

        this.pages = Array.from(
            uniquePages.values()
        );

    },


    /* =====================================
       SEARCH FILTER
    ====================================== */

    search(query = '') {

        const keywords = query
            .toLowerCase()
            .trim()
            .split(/\s+/)
            .filter(Boolean);

        this.results = this.pages.filter(page => {

            const searchableText =

                `${page.title} ${page.category}`
                    .toLowerCase();

            return keywords.every(keyword =>
                searchableText.includes(keyword)
            );

        });

        this.selectedIndex = 0;

        this.renderResults();

    },


    /* =====================================
       CREATE SEARCH RESULT
    ====================================== */

    createResult(page, index) {

        const link = document.createElement('a');

        link.href = page.url;

        link.className = 'search-result';

        link.dataset.searchIndex = String(index);


        /* Icon */

        const icon = document.createElement('i');

        icon.setAttribute(
            'data-lucide',
            'file-text'
        );

        icon.className =
            'size-5 shrink-0 text-content-muted';


        /* Content */

        const content = document.createElement('div');

        content.className = 'min-w-0 flex-1';


        const title = document.createElement('p');

        title.className =
            'truncate font-medium';

        title.textContent = page.title;


        const category = document.createElement('p');

        category.className =
            'mt-1 text-xs text-content-muted';

        category.textContent = page.category;


        /* Arrow */

        const arrow = document.createElement('i');

        arrow.setAttribute(
            'data-lucide',
            'corner-down-left'
        );

        arrow.className =
            'size-4 shrink-0 text-content-muted';


        content.append(title, category);

        link.append(icon, content, arrow);


        link.addEventListener('mouseenter', () => {

            this.selectedIndex = index;

            this.updateSelection(false);

        });

        return link;

    },


    /* =====================================
       RENDER RESULTS
    ====================================== */

    renderResults() {

        this.resultsContainer.replaceChildren();

        const heading = document.createElement('p');

        heading.className =
            'px-3 py-2 text-xs font-semibold ' +
            'uppercase tracking-wider ' +
            'text-content-muted';

        heading.textContent = this.input.value.trim()
            ? 'Search Results'
            : 'Available Pages';

        this.resultsContainer.appendChild(heading);


        /* Empty State */

        if (!this.results.length) {

            const empty = document.createElement('div');

            empty.className =
                'px-4 py-10 text-center ' +
                'text-sm text-content-muted';

            empty.textContent =
                'No matching pages found.';

            this.resultsContainer.appendChild(empty);

            return;

        }


        /* Render Matching Pages */

        this.results.forEach((page, index) => {

            this.resultsContainer.appendChild(

                this.createResult(page, index)

            );

        });


        this.updateSelection(false);

        if (window.lucide) {

            window.lucide.createIcons();

        }

    },


    /* =====================================
       KEYBOARD SELECTION
    ====================================== */

    updateSelection(scroll = true) {

        const elements =
            this.resultsContainer.querySelectorAll(
                '[data-search-index]'
            );

        elements.forEach((element, index) => {

            const selected =
                index === this.selectedIndex;

            element.classList.toggle(
                'is-selected',
                selected
            );

            if (selected && scroll) {

                element.scrollIntoView({

                    block: 'nearest'

                });

            }

        });

    },


    moveSelection(direction) {

        if (!this.results.length) {
            return;
        }

        this.selectedIndex = (

            this.selectedIndex +
            direction +
            this.results.length

        ) % this.results.length;

        this.updateSelection();

    },


    navigateSelected() {

        const selected =
            this.results[this.selectedIndex];

        if (selected) {

            window.location.assign(
                selected.url
            );

        }

    },


    /* =====================================
       DIALOG STATE
    ====================================== */

    open() {

        if (this.dialog.open) {
            return;
        }

        this.lastFocusedElement =
            document.activeElement;

        if (
            typeof DropdownManager !== 'undefined'
        ) {

            DropdownManager.closeAll();

        }

        this.input.value = '';

        this.search();

        this.dialog.showModal();

        this.input.focus();

    },


    close() {

        if (this.dialog.open) {

            this.dialog.close();

        }

    },


    /* =====================================
       EVENTS
    ====================================== */

    bindEvents() {

        document.querySelectorAll(
            '[data-search-open]'
        ).forEach(button => {

            button.addEventListener('click', () => {

                this.open();

            });

        });


        document.querySelectorAll(
            '[data-search-close]'
        ).forEach(button => {

            button.addEventListener('click', () => {

                this.close();

            });

        });


        this.input.addEventListener('input', () => {

            this.search(this.input.value);

        });


        /* Keyboard Navigation */

        this.input.addEventListener(
            'keydown',
            event => {

                if (event.isComposing) {
                    return;
                }

                switch (event.key) {

                    case 'ArrowDown':

                        event.preventDefault();

                        this.moveSelection(1);

                        break;

                    case 'ArrowUp':

                        event.preventDefault();

                        this.moveSelection(-1);

                        break;

                    case 'Enter':

                        event.preventDefault();

                        this.navigateSelected();

                        break;

                }

            }
        );


        /* Ctrl + K / Cmd + K */

        document.addEventListener('keydown', event => {

            if (
                (event.ctrlKey || event.metaKey) &&
                event.key.toLowerCase() === 'k'
            ) {

                if (
                    typeof LayoutManager !== 'undefined' &&
                    LayoutManager.isOpen
                ) {
                    return;
                }

                event.preventDefault();

                if (this.dialog.open) {

                    this.close();

                } else {

                    this.open();

                }

            }

        });


        /* Click Outside Dialog */

        this.dialog.addEventListener('click', event => {

            if (event.target !== this.dialog) {
                return;
            }

            const rect =
                this.dialog.getBoundingClientRect();

            const outside =

                event.clientX < rect.left ||
                event.clientX > rect.right ||
                event.clientY < rect.top ||
                event.clientY > rect.bottom;

            if (outside) {

                this.close();

            }

        });


        /* Restore Focus */

        this.dialog.addEventListener('close', () => {

            if (
                this.lastFocusedElement &&
                this.lastFocusedElement.isConnected
            ) {

                this.lastFocusedElement.focus();

            }

        });

    },


    /* =====================================
       INITIALIZATION
    ====================================== */

    init() {

        this.dialog = document.getElementById(
            'global-search'
        );

        this.input = document.getElementById(
            'global-search-input'
        );

        this.resultsContainer =
            document.getElementById(
                'global-search-results'
            );

        if (
            !this.dialog ||
            !this.input ||
            !this.resultsContainer
        ) {
            return;
        }

        this.buildIndex();

        this.bindEvents();

    }

};
