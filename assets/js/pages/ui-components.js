
'use strict';

/* =========================================
   UI COMPONENTS SHOWCASE
========================================= */

const UIComponentsPage = {

    initialized: false,


    variants: [

        { key: 'primary', label: 'Primary' },

        { key: 'secondary', label: 'Secondary' },

        { key: 'success', label: 'Success' },

        { key: 'warning', label: 'Warning' },

        { key: 'danger', label: 'Danger' },

        { key: 'info', label: 'Info' }

    ],


    /* =====================================
       RENDER BUTTONS
    ====================================== */

    renderButtons() {

        const container = document.getElementById(

            'button-variants'

        );

        if (!container) return;


        const styles = [

            { key: '', label: 'Solid' },

            { key: 'btn-outline', label: 'Outline' },

            { key: 'btn-soft', label: 'Soft' },

            { key: 'btn-ghost', label: 'Ghost' }

        ];


        container.innerHTML = styles.map(style => {

            const buttons = this.variants.map(

                variant => `

                    <button
                        type="button"
                        class="btn ui-${variant.key}
                               ${style.key}">

                        ${variant.label}

                    </button>

                `

            ).join('');


            return `

                <div>

                    <h3 class="mb-3 text-sm
                               font-medium text-content">

                        ${style.label} Buttons

                    </h3>

                    <div class="flex flex-wrap gap-3">

                        ${buttons}

                    </div>

                </div>

            `;

        }).join('');

    },


    /* =====================================
       RENDER BADGES
    ====================================== */

    renderBadges() {

        const container = document.getElementById(

            'badge-variants'

        );

        if (!container) return;


        const styles = [

            { key: '', label: 'Soft Badges' },

            { key: 'badge-solid', label: 'Solid Badges' },

            {
                key: 'badge-outline',
                label: 'Outline Badges'
            }

        ];


        container.innerHTML = styles.map(style => {

            const badges = this.variants.map(

                variant => `

                    <span class="badge
                                 ui-${variant.key}
                                 ${style.key}">

                        ${variant.label}

                    </span>

                `

            ).join('');


            return `

                <div>

                    <h3 class="mb-3 text-sm font-medium">

                        ${style.label}

                    </h3>

                    <div class="flex flex-wrap gap-2">

                        ${badges}

                    </div>

                </div>

            `;

        }).join('');

    },


    /* =====================================
       STATUS BADGES
    ====================================== */

    renderStatusBadges() {

        const container = document.getElementById(

            'status-badges'

        );

        if (!container) return;


        const statuses = [

            { label: 'Active', color: 'success' },

            { label: 'Inactive', color: 'secondary' },

            { label: 'Pending', color: 'warning' },

            { label: 'Processing', color: 'info' },

            { label: 'Completed', color: 'success' },

            { label: 'Rejected', color: 'danger' },

            { label: 'Cancelled', color: 'danger' },

            { label: 'Draft', color: 'secondary' },

            { label: 'Paid', color: 'success' },

            { label: 'Unpaid', color: 'warning' }

        ];


        container.innerHTML = statuses.map(status => `

            <span class="badge ui-${status.color}">

                <span
                    class="badge-dot"
                    aria-hidden="true">
                </span>

                ${status.label}

            </span>

        `).join('');

    },


    /* =====================================
       RENDER ALERTS
    ====================================== */

    renderAlerts() {

        const container = document.getElementById(

            'alert-variants'

        );

        if (!container) return;


        const alerts = [

            {

                color: 'success',

                icon: 'circle-check',

                title: 'Success',

                message:

                    'Your changes have been saved successfully.'

            },

            {

                color: 'info',

                icon: 'info',

                title: 'Information',

                message:

                    'A new application update is available.'

            },

            {

                color: 'warning',

                icon: 'triangle-alert',

                title: 'Attention Required',

                message:

                    'Please review your account information.'

            },

            {

                color: 'danger',

                icon: 'circle-alert',

                title: 'Error',

                message:

                    'Unable to process your request.'

            }

        ];


        container.innerHTML = alerts.map(alert => `

            <div
                class="alert ui-${alert.color} alert-accent"
                data-alert-focus-target="restore-alerts">

                <i
                    data-lucide="${alert.icon}"
                    class="alert-icon"
                    aria-hidden="true">
                </i>

                <div class="alert-content">

                    <p class="alert-title">

                        ${alert.title}

                    </p>

                    <p class="alert-description">

                        ${alert.message}

                    </p>

                </div>

                <button
                    type="button"
                    class="alert-close"
                    data-alert-dismiss
                    aria-label="Dismiss ${alert.title}">

                    <i
                        data-lucide="x"
                        aria-hidden="true">
                    </i>

                </button>

            </div>

        `).join('');


        window.lucide?.createIcons();

    },


    /* =====================================
       LOADING DEMONSTRATION
    ====================================== */

    bindLoadingDemo() {

        const button = document.getElementById(

            'demo-loading-button'

        );

        const feedback = document.getElementById(

            'demo-loading-feedback'

        );

        if (!button || !feedback) return;


        button.addEventListener('click', async () => {

            feedback.textContent =

                'Simulating asynchronous operation...';


            try {

                await UIManager.runButtonAction(

                    button,

                    async () => {

                        await new Promise(resolve =>

                            setTimeout(resolve, 1500)

                        );

                    },

                    'Saving...'

                );


                feedback.textContent =

                    'Demo operation completed successfully.';

            } catch (error) {

                console.error(error);

                feedback.textContent =

                    'Demo operation failed.';

            }

        });

    },


    /* =====================================
       RESTORE ALERTS
    ====================================== */

    bindRestoreAlerts() {

        const button = document.getElementById(

            'restore-alerts'

        );

        if (!button) return;


        button.addEventListener('click', () => {

            document.querySelectorAll(

                '#alert-variants .alert'

            ).forEach(alert => {

                UIManager.showAlert(alert);

            });

        });

    },


    /* =====================================
       INITIALIZATION
    ====================================== */

    init() {

        if (this.initialized) return;

        if (!document.getElementById(

            'button-variants'

        )) return;


        this.renderButtons();

        this.renderBadges();

        this.renderStatusBadges();

        this.renderAlerts();

        this.bindLoadingDemo();

        this.bindRestoreAlerts();


        window.lucide?.createIcons();

        this.initialized = true;

    }

};
