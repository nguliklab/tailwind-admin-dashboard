
'use strict';

/* =========================================
   SYSTEM PAGE CONTROLLER
========================================= */

const SystemPage = {

    initialized: false,

    events: null,


    /* =====================================
       DASHBOARD FALLBACK
    ====================================== */

    getDashboardURL() {

        return new URL(
            '../index.html',
            window.location.href
        );

    },


    /* =====================================
       BROWSER HISTORY
    ====================================== */

    hasInternalReferrer() {

        if (!document.referrer) {

            return false;

        }

        try {

            const referrer = new URL(
                document.referrer
            );

            return (
                referrer.origin === window.location.origin &&
                referrer.href !== window.location.href
            );

        } catch {

            return false;

        }

    },


    goBack() {

        if (
            window.history.length > 1 &&
            this.hasInternalReferrer()
        ) {

            window.history.back();

            return;

        }

        window.location.assign(
            this.getDashboardURL().href
        );

    },


    /* =====================================
       RETRY ACTION
    ====================================== */

    retry(button) {

        if (button.disabled) return;

        button.disabled = true;

        button.setAttribute(
            'aria-busy',
            'true'
        );

        button.innerHTML = `

            <i data-lucide="loader-circle"
               class="size-4 animate-spin"
               aria-hidden="true"></i>

            <span>Reloading...</span>

        `;

        window.lucide?.createIcons();

        window.location.reload();

    },


    /* =====================================
       EVENT HANDLING
    ====================================== */

    bindEvents() {

        this.events = new AbortController();

        document.addEventListener(

            'click',

            event => {

                if (!(event.target instanceof Element)) {

                    return;

                }

                const backButton = event.target.closest(
                    '[data-system-back]'
                );

                if (backButton) {

                    this.goBack();

                    return;

                }

                const retryButton = event.target.closest(
                    '[data-system-retry]'
                );

                if (retryButton) {

                    this.retry(retryButton);

                }

            },

            {
                signal: this.events.signal
            }

        );

    },


    /* =====================================
       INITIALIZATION
    ====================================== */

    init() {

        if (this.initialized) return;

        if (!document.querySelector('.system-layout')) {

            return;

        }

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
