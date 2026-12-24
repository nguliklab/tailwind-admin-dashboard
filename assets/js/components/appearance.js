
'use strict';

/* =========================================
   APPEARANCE MANAGER
========================================= */

const AppearanceManager = {

    storageKey: 'admin-template-appearance',

    initialized: false,

    defaults: Object.freeze({

        contentWidth: 'fluid',

        density: 'comfortable'

    }),

    settings: {},


    /* =====================================
       VALIDATION
    ====================================== */

    normalize(settings) {

        const source = settings || {};

        return {

            contentWidth:

                ['fluid', 'contained'].includes(
                    source.contentWidth
                )

                    ? source.contentWidth

                    : this.defaults.contentWidth,

            density:

                ['comfortable', 'compact'].includes(
                    source.density
                )

                    ? source.density

                    : this.defaults.density

        };

    },


    /* =====================================
       STORAGE
    ====================================== */

    load() {

        try {

            const stored = localStorage.getItem(
                this.storageKey
            );

            return this.normalize(

                stored ? JSON.parse(stored) : {}

            );

        } catch {

            return { ...this.defaults };

        }

    },

    save() {

        try {

            localStorage.setItem(

                this.storageKey,

                JSON.stringify(this.settings)

            );

        } catch {}

    },


    /* =====================================
       APPLY SETTINGS
    ====================================== */

    apply() {

        const root = document.documentElement;

        root.dataset.contentWidth =
            this.settings.contentWidth;

        root.dataset.density =
            this.settings.density;

        document.dispatchEvent(

            new CustomEvent('appearance:changed', {

                detail: { ...this.settings }

            })

        );

    },


    /* =====================================
       UPDATE SETTINGS
    ====================================== */

    set(key, value) {

        if (!Object.hasOwn(this.defaults, key)) {

            return;

        }

        this.settings = this.normalize({

            ...this.settings,

            [key]: value

        });

        this.save();

        this.apply();

    },

    get(key) {

        return this.settings[key];

    },


    /* =====================================
       RESET
    ====================================== */

    reset() {

        this.settings = { ...this.defaults };

        this.save();

        this.apply();

        if (typeof ThemeManager !== 'undefined') {

            ThemeManager.setTheme('system');

        }

        if (typeof SidebarManager !== 'undefined') {

            SidebarManager.setCollapsed(false);

        }

    },


    /* =====================================
       INITIALIZATION
    ====================================== */

    init() {

        if (this.initialized) return;

        this.settings = this.load();

        this.apply();

        window.addEventListener('storage', event => {

            if (
                event.key === this.storageKey ||
                event.key === null
            ) {

                this.settings = this.load();

                this.apply();

            }

        });

        this.initialized = true;

    }

};
