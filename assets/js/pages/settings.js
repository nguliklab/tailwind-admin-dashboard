
'use strict';

/* =========================================
   SETTINGS PAGE CONTROLLER
========================================= */

const SettingsPage = {

    initialized: false,

    sidebarObserver: null,


    /* =====================================
       UPDATE CONTROLS
    ====================================== */

    updateControls() {

        document.querySelectorAll(
            '[data-appearance-setting]'
        ).forEach(input => {

            input.value = AppearanceManager.get(
                input.dataset.appearanceSetting
            );

        });

        const collapsed =
            document.documentElement.classList.contains(
                'sidebar-collapsed'
            );

        document.querySelectorAll(
            '[data-sidebar-option]'
        ).forEach(button => {

            const selected =
                button.dataset.sidebarOption ===

                (collapsed ? 'collapsed' : 'expanded');

            button.classList.toggle(
                'is-selected',
                selected
            );

            button.setAttribute(
                'aria-pressed',
                String(selected)
            );

        });

        ThemeManager.updateButtons();

    },


    /* =====================================
       FEEDBACK
    ====================================== */

    showFeedback(message) {

        const feedback = document.getElementById(
            'appearance-feedback'
        );

        if (feedback) {

            feedback.textContent = message;

        }

    },


    /* =====================================
       EVENTS
    ====================================== */

    bindEvents() {

        document.querySelectorAll(
            '[data-appearance-setting]'
        ).forEach(input => {

            input.addEventListener('change', () => {

                AppearanceManager.set(

                    input.dataset.appearanceSetting,

                    input.value

                );

                this.showFeedback(
                    'Appearance preference updated.'
                );

            });

        });

        document.querySelectorAll(
            '[data-sidebar-option]'
        ).forEach(button => {

            button.addEventListener('click', () => {

                if (typeof SidebarManager === 'undefined') {

                    return;

                }

                SidebarManager.setCollapsed(

                    button.dataset.sidebarOption ===
                    'collapsed'

                );

                this.updateControls();

                this.showFeedback(
                    'Sidebar preference updated.'
                );

            });

        });

        document.getElementById(
            'reset-appearance'
        )?.addEventListener('click', () => {

            AppearanceManager.reset();

            this.updateControls();

            this.showFeedback(
                'Default appearance settings restored.'
            );

        });

        document.addEventListener(
            'appearance:changed',
            () => this.updateControls()
        );

        document.addEventListener(
            'theme:changed',
            () => this.updateControls()
        );

        this.sidebarObserver = new MutationObserver(
            () => this.updateControls()
        );

        this.sidebarObserver.observe(

            document.documentElement,

            {

                attributes: true,

                attributeFilter: ['class']

            }

        );

    },


    /* =====================================
       INITIALIZATION
    ====================================== */

    init() {

        if (this.initialized) return;

        if (!document.getElementById('theme-options')) {

            return;

        }

        this.updateControls();

        this.bindEvents();

        this.initialized = true;

    }

};
