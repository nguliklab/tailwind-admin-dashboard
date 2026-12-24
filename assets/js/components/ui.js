
'use strict';

/* =========================================
   UI COMPONENT MANAGER
========================================= */

const UIManager = {

    initialized: false,

    loadingButtons: new WeakMap(),

    events: null,


    /* =====================================
       ICON RENDERING
    ====================================== */

    refreshIcons() {

        window.lucide?.createIcons();

    },


    /* =====================================
       BUTTON LOADING STATE
    ====================================== */

    setButtonLoading(
        button,
        loading = true,
        loadingText = 'Loading...'
    ) {

        if (!(button instanceof HTMLButtonElement)) {

            return;

        }


        if (loading) {

            if (this.loadingButtons.has(button)) {

                return;

            }


            // Preserve the original button state.

            this.loadingButtons.set(button, {

                children: [...button.childNodes],

                disabled: button.disabled,

                ariaBusy:
                    button.getAttribute('aria-busy'),

                dataLoading:
                    button.getAttribute('data-loading')

            });


            button.disabled = true;

            button.setAttribute(
                'aria-busy',
                'true'
            );

            button.dataset.loading = 'true';


            // Create loading spinner.

            const spinner =
                document.createElement('span');

            spinner.className = 'btn-spinner';

            spinner.setAttribute(
                'aria-hidden',
                'true'
            );


            // Create loading text safely.

            const text =
                document.createElement('span');

            text.textContent = loadingText;


            button.replaceChildren(

                spinner,

                text

            );

            return;

        }


        /* Restore the original state */

        const original =
            this.loadingButtons.get(button);

        if (!original) return;


        button.replaceChildren(
            ...original.children
        );

        button.disabled = original.disabled;


        if (original.ariaBusy === null) {

            button.removeAttribute('aria-busy');

        } else {

            button.setAttribute(

                'aria-busy',

                original.ariaBusy

            );

        }


        if (original.dataLoading === null) {

            button.removeAttribute('data-loading');

        } else {

            button.setAttribute(

                'data-loading',

                original.dataLoading

            );

        }


        this.loadingButtons.delete(button);

        this.refreshIcons();

    },


    /* =====================================
       ASYNC BUTTON ACTION
    ====================================== */

    async runButtonAction(
        button,
        callback,
        loadingText = 'Processing...'
    ) {

        if (!(button instanceof HTMLButtonElement)) {

            return;

        }

        if (
            button.disabled ||
            this.loadingButtons.has(button)
        ) {

            return;

        }


        this.setButtonLoading(

            button,

            true,

            loadingText

        );


        try {

            return await callback();

        } finally {

            this.setButtonLoading(

                button,

                false

            );

        }

    },


    /* =====================================
       ALERT MANAGEMENT
    ====================================== */

    dismissAlert(alert) {

        if (!(alert instanceof HTMLElement)) {

            return;

        }

        if (alert.hidden) return;


        const beforeEvent = new CustomEvent(

            'ui:alert-before-dismiss',

            {

                bubbles: true,

                cancelable: true

            }

        );


        if (!alert.dispatchEvent(beforeEvent)) {

            return;

        }


        // Restore focus when the alert is hidden.

        const focusWasInside =
            alert.contains(document.activeElement);

        const focusTarget =
            alert.dataset.alertFocusTarget;


        alert.hidden = true;


        if (focusWasInside) {

            let target = focusTarget

                ? document.getElementById(focusTarget)

                : null;


            if (!target) {

                target = document.getElementById(
                    'main-content'
                );

            }


            target?.focus();

        }


        alert.dispatchEvent(

            new CustomEvent('ui:alert-dismissed', {

                bubbles: true

            })

        );

    },


    showAlert(alert) {

        if (!(alert instanceof HTMLElement)) {

            return;

        }

        alert.hidden = false;

    },


    /* =====================================
       EVENT HANDLING
    ====================================== */

    bindEvents() {

        document.addEventListener(

            'click',

            event => {

                const target = event.target;

                if (!(target instanceof Element)) {

                    return;

                }


                // Prevent disabled link actions.

                const disabledLink = target.closest(

                    'a.btn[aria-disabled="true"]'

                );

                if (disabledLink) {

                    event.preventDefault();

                    event.stopImmediatePropagation();

                    return;

                }


                // Dismiss alert.

                const dismissButton = target.closest(

                    '[data-alert-dismiss]'

                );

                if (!dismissButton) return;


                const alert = dismissButton.closest(

                    '.alert'

                );

                if (!alert) return;


                this.dismissAlert(alert);

            },

            {

                capture: true,

                signal: this.events.signal

            }

        );

    },


    /* =====================================
       INITIALIZATION
    ====================================== */

    init() {

        if (this.initialized) return;

        this.events = new AbortController();

        this.bindEvents();

        this.initialized = true;

    },


    /* =====================================
       CLEANUP
    ====================================== */

    destroy() {

        this.events?.abort();

        this.events = null;

        this.initialized = false;

    }

};
