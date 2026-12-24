
'use strict';

/* =========================================
   USER CREATE PAGE
========================================= */

const UserCreatePage = {

    form: null,

    feedback: null,

    submitButton: null,

    submitting: false,

    initialized: false,


    /* =====================================
       FORM FEEDBACK
    ====================================== */

    showFeedback(message, variant = 'success') {

        if (!this.feedback) return;

        const allowed = ['success', 'danger'];

        if (!allowed.includes(variant)) {

            variant = 'danger';

        }

        this.feedback.classList.remove(

            'ui-success',

            'ui-danger'

        );

        this.feedback.classList.add(`ui-${variant}`);


        const messageElement =

            this.feedback.querySelector(

                '[data-feedback-message]'

            );

        if (messageElement) {

            messageElement.textContent = message;

        }


        const oldIcon =

            this.feedback.querySelector('.alert-icon');

        if (oldIcon) {

            const icon = document.createElement('i');

            icon.className = 'alert-icon';

            icon.dataset.lucide = variant === 'success'

                ? 'circle-check'

                : 'circle-alert';

            icon.setAttribute('aria-hidden', 'true');

            oldIcon.replaceWith(icon);

        }

        this.feedback.hidden = false;

        window.lucide?.createIcons();

    },


    /* =====================================
       DEMO SUBMISSION
    ====================================== */

    async submit(formData) {

        if (this.submitting) return;

        this.submitting = true;

        this.feedback.hidden = true;

        const disabledFields = [];


        try {

            await UIManager.runButtonAction(

                this.submitButton,

                async () => {

                    // Prevent changes during submission.

                    Array.from(this.form.elements)

                        .forEach(field => {

                            if (

                                field !== this.submitButton &&

                                !field.disabled

                            ) {

                                field.disabled = true;

                                disabledFields.push(field);

                            }

                        });


                    // Simulate an asynchronous request.

                    await new Promise(resolve => {

                        setTimeout(resolve, 800);

                    });


                    const name = String(

                        formData.get('name') || ''

                    ).trim();


                    this.showFeedback(

                        `Validation successful for ${name}. ` +

                        'This is a template demonstration. ' +

                        'No account was created and no email was sent.'

                    );

                },

                'Creating User...'

            );

        } catch (error) {

            ToastManager.error(

                'Unable to process the form. Please try again.'

            );

            console.error('Demo submission failed:', error);

            this.showFeedback(

                'Unable to process the form. Please try again.',

                'danger'

            );

        } finally {

            ToastManager.success(

                `Validation successful for ${name}.`,

                {

                    title: 'Form Validated',

                    duration: 5000

                }

            );

            disabledFields.forEach(field => {

                field.disabled = false;

            });

            this.submitting = false;

        }

    },


    /* =====================================
       AVATAR MANAGEMENT
    ====================================== */

    bindAvatar() {

        const input = document.getElementById(

            'user-avatar'

        );

        const remove = document.getElementById(

            'remove-avatar'

        );

        if (!input || !remove) return;

        remove.addEventListener('click', () => {

            input.value = '';

            input.setCustomValidity('');

            FormManager.clearError(input);

            FormManager.clearImagePreview(input);

        });

    },


    /* =====================================
       DATE LIMIT
    ====================================== */

    configureBirthdate() {

        const input = document.getElementById(

            'user-birthdate'

        );

        if (!input) return;

        const now = new Date();

        const year = now.getFullYear();

        const month = String(

            now.getMonth() + 1

        ).padStart(2, '0');

        const day = String(

            now.getDate()

        ).padStart(2, '0');

        input.max = `${year}-${month}-${day}`;

    },


    /* =====================================
       EVENT HANDLING
    ====================================== */

    bindEvents() {

        this.form.addEventListener(

            'form:valid',

            event => {

                this.submit(event.detail.formData);

            }

        );


        this.form.addEventListener('input', () => {

            this.feedback.hidden = true;

        });


        this.form.addEventListener('reset', event => {

            if (this.submitting) {

                event.preventDefault();

                return;

            }

            this.feedback.hidden = true;

        });

    },


    /* =====================================
       INITIALIZATION
    ====================================== */

    init() {

        if (this.initialized) return;

        this.form = document.getElementById(

            'user-create-form'

        );

        this.feedback = document.getElementById(

            'user-create-feedback'

        );

        this.submitButton = document.getElementById(

            'create-user-button'

        );

        if (

            !this.form ||

            !this.feedback ||

            !this.submitButton

        ) return;

        this.configureBirthdate();

        this.bindAvatar();

        this.bindEvents();

        this.initialized = true;

    }

};
