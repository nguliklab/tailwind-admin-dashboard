
'use strict';

/* =========================================
   MODALS AND TOAST DEMONSTRATION PAGE
========================================= */

const ModalsPage = {

    initialized: false,

    processing: false,


    /* =====================================
       CONFIRMATION EXAMPLES
    ====================================== */

    confirmationExamples: {

        delete: {

            title: 'Delete User?',

            message:

                'Are you sure you want to delete ' +

                'Andi Pratama? This is a demo action.',

            confirmText: 'Delete User',

            variant: 'danger',

            successMessage:

                'Delete action confirmed. Demo only.'

        },

        deactivate: {

            title: 'Deactivate User?',

            message:

                'The user will lose access to the ' +

                'application until reactivated.',

            confirmText: 'Deactivate',

            variant: 'warning',

            successMessage:

                'Deactivate action confirmed. Demo only.'

        },

        publish: {

            title: 'Publish Content?',

            message:

                'Are you sure you want to publish ' +

                'this content?',

            confirmText: 'Publish',

            variant: 'primary',

            successMessage:

                'Publish action confirmed. Demo only.'

        }

    },


    async showConfirmation(type) {

        if (!Object.hasOwn(this.confirmationExamples, type)) {

            return;

        }

        const config = this.confirmationExamples[type];

        const confirmed = await ModalManager.confirm(config);

        if (!confirmed) return;

        ToastManager.success(config.successMessage);

    },


    /* =====================================
       TOAST EXAMPLES
    ====================================== */

    async showToast(type) {

        switch (type) {

            case 'success':

                ToastManager.success(

                    'Your changes have been saved.'

                );

                break;


            case 'danger':

                ToastManager.error(

                    'Unable to process your request.'

                );

                break;


            case 'warning':

                ToastManager.warning(

                    'Please review your information.'

                );

                break;


            case 'info':

                ToastManager.info(

                    'A new update is available.'

                );

                break;


            case 'persistent':

                ToastManager.info(

                    'This notification must be closed manually.',

                    {

                        title: 'Persistent Notification',

                        duration: 0

                    }

                );

                break;


            case 'stacked':

                ToastManager.success('First notification.');

                ToastManager.info('Second notification.');

                ToastManager.warning('Third notification.');

                break;


            case 'async':

                await this.simulateRequest();

                break;


            case 'clear':

                ToastManager.clear();

                break;

        }

    },


    /* =====================================
       ASYNC REQUEST DEMO
    ====================================== */

    async simulateRequest() {

        if (this.processing) return;

        this.processing = true;

        const loadingToast = ToastManager.info(

            'Please wait while we process your request.',

            {

                title: 'Processing',

                duration: 0

            }

        );

        try {

            await new Promise(resolve => {

                setTimeout(resolve, 1500);

            });

            ToastManager.dismiss(loadingToast);

            ToastManager.success(

                'The simulated request completed successfully.'

            );

        } catch (error) {

            ToastManager.dismiss(loadingToast);

            ToastManager.error(

                'Unable to complete the request.'

            );

        } finally {

            this.processing = false;

        }

    },


    /* =====================================
       FORM MODAL
    ====================================== */

    bindForm() {

        const form = document.getElementById(

            'demo-modal-form'

        );

        if (!form) return;

        const modal = form.closest('dialog');

        if (!modal) return;

        let savedValues = new FormData(form);

        form.addEventListener('form:valid', event => {

            savedValues = event.detail.formData;

            ModalManager.close(modal, 'saved');

        });

        modal.addEventListener('close', () => {

            // Restore saved values when reopening.
            // Cancelled changes are discarded.

            for (const [name, value] of savedValues) {

                const field = form.elements.namedItem(name);

                if (field instanceof HTMLElement) {

                    field.value = value;

                }

            }

            FormManager.resetFormState(form);

            if (modal.returnValue === 'saved') {

                ToastManager.success(

                    'Profile changes saved for this demo.'

                );

            }

        });

    },


    /* =====================================
       INITIALIZATION
    ====================================== */

    init() {

        if (this.initialized) return;

        const page = document.getElementById(

            'demo-basic-modal'

        );

        if (!page) return;

        document.querySelectorAll('[data-demo-confirm]')

            .forEach(button => {

                button.addEventListener('click', () => {

                    this.showConfirmation(

                        button.dataset.demoConfirm

                    );

                });

            });

        document.querySelectorAll('[data-demo-toast]')

            .forEach(button => {

                button.addEventListener('click', () => {

                    this.showToast(

                        button.dataset.demoToast

                    );

                });

            });

        this.bindForm();

        this.initialized = true;

    }

};
