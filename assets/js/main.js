
'use strict';

/* =========================================
   THEME MANAGER
========================================= */


const ThemeManager = {

    storageKey: 'admin-template-theme',

    validThemes: ['light', 'dark', 'system'],

    media: window.matchMedia(
        '(prefers-color-scheme: dark)'
    ),

    preference: 'system',

    initialized: false,


    /* =====================================
       STORAGE
    ====================================== */

    getSavedTheme() {

        try {

            const value = localStorage.getItem(
                this.storageKey
            );

            return this.validThemes.includes(value)
                ? value
                : null;

        } catch {

            return null;

        }

    },


    /* =====================================
       THEME RESOLUTION
    ====================================== */

    getSystemTheme() {

        return this.media.matches
            ? 'dark'
            : 'light';

    },

    getPreference() {

        return this.preference;

    },

    getTheme() {

        return this.preference === 'system'
            ? this.getSystemTheme()
            : this.preference;

    },


    /* =====================================
       APPLY THEME
    ====================================== */

    applyTheme(preference = this.preference) {

        if (!this.validThemes.includes(preference)) {

            preference = 'system';

        }

        this.preference = preference;

        const resolved = this.getTheme();

        document.documentElement.classList.toggle(
            'dark',
            resolved === 'dark'
        );

        document.documentElement.dataset.theme =
            resolved;

        document.documentElement.dataset.themePreference =
            preference;

        this.updateButtons();

        document.dispatchEvent(

            new CustomEvent('theme:changed', {

                detail: {

                    preference,

                    resolved

                }

            })

        );

    },


    /* =====================================
       SET THEME
    ====================================== */

    setTheme(preference) {

        if (!this.validThemes.includes(preference)) {

            return;

        }

        try {

            localStorage.setItem(
                this.storageKey,
                preference
            );

        } catch {}

        this.applyTheme(preference);

    },


    /* =====================================
       QUICK TOGGLE
    ====================================== */

    toggleTheme() {

        this.setTheme(

            this.getTheme() === 'dark'
                ? 'light'
                : 'dark'

        );

    },


    /* =====================================
       UPDATE CONTROLS
    ====================================== */

    updateButtons() {

        const isDark = this.getTheme() === 'dark';

        document.querySelectorAll(
            '[data-theme-toggle]'
        ).forEach(button => {

            const label = isDark
                ? 'Switch to light mode'
                : 'Switch to dark mode';

            button.setAttribute(
                'aria-label',
                label
            );

            button.setAttribute(
                'aria-pressed',
                String(isDark)
            );

            button.title = label;

            if (
                button.classList.contains(
                    'navbar-icon-button'
                )
            ) {

                button.innerHTML = `

                    <i data-lucide="${isDark ? 'sun' : 'moon'}"
                       class="size-5"
                       aria-hidden="true"></i>

                `;

            } else {

                button.textContent = isDark
                    ? 'Light Mode'
                    : 'Dark Mode';

            }

        });

        document.querySelectorAll(
            '[data-theme-option]'
        ).forEach(button => {

            const selected =
                button.dataset.themeOption ===
                this.preference;

            button.classList.toggle(
                'is-selected',
                selected
            );

            button.setAttribute(
                'aria-pressed',
                String(selected)
            );

        });

        window.lucide?.createIcons();

    },


    /* =====================================
       EVENTS
    ====================================== */

    bindEvents() {

        document.addEventListener('click', event => {

            if (!(event.target instanceof Element)) {

                return;

            }

            const toggle = event.target.closest(
                '[data-theme-toggle]'
            );

            if (toggle) {

                this.toggleTheme();

                return;

            }

            const option = event.target.closest(
                '[data-theme-option]'
            );

            if (option) {

                this.setTheme(
                    option.dataset.themeOption
                );

            }

        });

        this.media.addEventListener('change', () => {

            if (this.preference === 'system') {

                this.applyTheme();

            }

        });

        window.addEventListener('storage', event => {

            if (
                event.key === this.storageKey ||
                event.key === null
            ) {

                this.applyTheme(
                    this.getSavedTheme() || 'system'
                );

            }

        });

    },


    /* =====================================
       INITIALIZATION
    ====================================== */

    init() {

        if (this.initialized) return;

        this.preference =
            this.getSavedTheme() || 'system';

        this.applyTheme();

        this.bindEvents();

        this.initialized = true;

    }

};


/* =========================================
   LAYOUT MANAGER
========================================= */

const LayoutManager = {

    sidebar: null,

    overlay: null,

    wrapper: null,

    toggleButtons: [],

    closeButtons: [],

    isOpen: false,

    lastFocusedElement: null,

    desktopMedia: window.matchMedia('(min-width: 1024px)'),


    /* Check Viewport */

    isDesktop() {

        return this.desktopMedia.matches;

    },


    /* Update Toggle Buttons */

    updateToggleButtons() {

        this.toggleButtons.forEach(button => {

            button.setAttribute(
                'aria-expanded',
                String(this.isOpen)
            );

        });

    },


    /* Get Focusable Elements */

    getFocusableElements() {

        return Array.from(

            this.sidebar.querySelectorAll(
                'a[href], button:not([disabled]), ' +
                'input:not([disabled]), select:not([disabled]), ' +
                'textarea:not([disabled]), ' +
                '[tabindex]:not([tabindex="-1"])'
            )

        ).filter(element => element.getClientRects().length > 0);

    },


    /* Open Mobile Sidebar */

    openSidebar() {

        if (this.isDesktop() || this.isOpen) {
            return;
        }

        this.lastFocusedElement = document.activeElement;

        this.isOpen = true;

        this.sidebar.inert = false;

        this.sidebar.removeAttribute('aria-hidden');

        this.sidebar.setAttribute('role', 'dialog');

        this.sidebar.setAttribute('aria-modal', 'true');

        this.sidebar.classList.remove('-translate-x-full');

        this.overlay.classList.remove('hidden');

        document.body.classList.add('overflow-hidden');

        this.updateToggleButtons();

        const focusableElements = this.getFocusableElements();

        if (focusableElements.length > 0) {
            focusableElements[0].focus();
        }

        this.wrapper.inert = true;

    },


    /* Close Mobile Sidebar */

    closeSidebar(restoreFocus = true) {

        const wasOpen = this.isOpen;

        this.isOpen = false;

        this.wrapper.inert = false;

        this.sidebar.removeAttribute('role');

        this.sidebar.removeAttribute('aria-modal');

        this.overlay.classList.add('hidden');

        document.body.classList.remove('overflow-hidden');

        this.updateToggleButtons();

        if (
            restoreFocus &&
            wasOpen &&
            this.lastFocusedElement &&
            this.lastFocusedElement.isConnected
        ) {

            this.lastFocusedElement.focus();

        }

        if (!this.isDesktop()) {

            if (this.sidebar.contains(document.activeElement)) {
                this.toggleButtons[0]?.focus();
            }

            this.sidebar.classList.add('-translate-x-full');

            this.sidebar.inert = true;

            this.sidebar.setAttribute('aria-hidden', 'true');

        }

        this.lastFocusedElement = null;

    },


    /* Toggle Mobile Sidebar */

    toggleSidebar() {

        if (this.isOpen) {

            this.closeSidebar();

        } else {

            this.openSidebar();

        }

    },


    /* Handle Viewport Changes */

    handleViewportChange() {

        this.closeSidebar(false);

        if (this.isDesktop()) {

            this.sidebar.classList.remove('-translate-x-full');

            this.sidebar.inert = false;

            this.sidebar.removeAttribute('aria-hidden');

        } else {

            this.sidebar.classList.add('-translate-x-full');

            this.sidebar.inert = true;

            this.sidebar.setAttribute('aria-hidden', 'true');

        }

    },


    /* Keyboard Accessibility */

    handleKeyboard(event) {

        if (!this.isOpen || this.isDesktop()) {
            return;
        }

        /* Close with Escape */

        if (event.key === 'Escape') {

            event.preventDefault();

            this.closeSidebar();

            return;

        }

        /* Trap Focus Inside Sidebar */

        if (event.key === 'Tab') {

            const elements = this.getFocusableElements();

            if (elements.length === 0) {
                return;
            }

            const firstElement = elements[0];

            const lastElement = elements[elements.length - 1];

            if (
                event.shiftKey &&
                document.activeElement === firstElement
            ) {

                event.preventDefault();

                lastElement.focus();

            } else if (
                !event.shiftKey &&
                document.activeElement === lastElement
            ) {

                event.preventDefault();

                firstElement.focus();

            }

        }

    },


    /* Register Event Listeners */

    bindEvents() {

        this.toggleButtons.forEach(button => {

            button.addEventListener('click', () => {

                this.toggleSidebar();

            });

        });

        this.closeButtons.forEach(button => {

            button.addEventListener('click', () => {

                this.closeSidebar();

            });

        });

        this.overlay.addEventListener('click', () => {

            this.closeSidebar();

        });

        document.addEventListener('keydown', event => {

            this.handleKeyboard(event);

        });

        this.desktopMedia.addEventListener('change', () => {

            this.handleViewportChange();

        });

    },


    /* Initialization */

    init() {

        this.sidebar = document.getElementById('app-sidebar');

        this.overlay = document.getElementById('sidebar-overlay');

        this.wrapper = document.getElementById('app-wrapper');

        this.toggleButtons = Array.from(
            document.querySelectorAll('[data-sidebar-toggle]')
        );

        this.closeButtons = Array.from(
            document.querySelectorAll('[data-sidebar-close]')
        );

        /* Allow pages without dashboard layout */

        if (!this.sidebar || !this.overlay || !this.wrapper) {
            return;
        }

        this.handleViewportChange();

        this.bindEvents();

    }

};


/* =========================================
   APPLICATION UTILITIES
========================================= */

const AppUtils = {

    updateCurrentYear() {

        const currentYear = new Date().getFullYear();

        document.querySelectorAll('[data-current-year]')
            .forEach(element => {

                element.textContent = currentYear;

            });

    },

    init() {

        this.updateCurrentYear();

    }

};







/* =========================================
   APPLICATION INITIALIZATION
========================================= */



document.addEventListener('DOMContentLoaded', () => {

    ThemeManager.init();

    if (typeof AppearanceManager !== 'undefined') {

        AppearanceManager.init();

    }

    LayoutManager.init();

    if (typeof SidebarManager !== 'undefined') {

        SidebarManager.init();

    }

    if (typeof SettingsPage !== 'undefined') {

        SettingsPage.init();

    }

    if (typeof DropdownManager !== 'undefined') {

        DropdownManager.init();

    }

    if (typeof SearchManager !== 'undefined') {

        SearchManager.init();

    }

    if (typeof NavbarManager !== 'undefined') {

        NavbarManager.init();

    }

    if (typeof UIManager !== 'undefined') {

        UIManager.init();

    }

    if (typeof FormManager !== 'undefined') {

        FormManager.init();

    }

    if (typeof ModalManager !== 'undefined') {

        ModalManager.init();

    }

    if (typeof ToastManager !== 'undefined') {

        ToastManager.init();

    }

    if (typeof AuthPage !== 'undefined') {

        AuthPage.init();

    }

    if (typeof SystemPage !== 'undefined') {

        SystemPage.init();

    }

    if (typeof ChartManager !== 'undefined') {

        ChartManager.init();

    }

    if (typeof DashboardManager !== 'undefined') {

        DashboardManager.init();

    }

    if (typeof UsersPage !== 'undefined') {
        UsersPage.init();
    }

    if (typeof ChartsPage !== 'undefined') {
        ChartsPage.init();
    }

    if (typeof TransactionsPage !== 'undefined') {
        TransactionsPage.init();
    }

    if (typeof PendingOrdersPage !== 'undefined') {
        PendingOrdersPage.init();
    }

    if (typeof UIComponentsPage !== 'undefined') {

        UIComponentsPage.init();

    }

    if (typeof FormsPage !== 'undefined') {

        FormsPage.init();

    }

    if (typeof UserCreatePage !== 'undefined') {

        UserCreatePage.init();

    }

    if (typeof ModalsPage !== 'undefined') {

        ModalsPage.init();

    }

    AppUtils.init();

    window.lucide?.createIcons();

});




