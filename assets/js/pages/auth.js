
'use strict';

/* =========================================
   AUTHENTICATION PAGE CONTROLLER
========================================= */

const AuthPage = {

    initialized: false,

    processingForms: new WeakSet(),

    messages: {

        login:
            'Login form validated. Connect your authentication backend.',

        register:
            'Registration form validated. No account has been created.',

        forgot:
            'Reset request validated. No email has been sent.',

        reset:
            'Password reset form validated. No password has been changed.',

        verify:
            'Verification request simulated. No email has been sent.',

        lock:
            'Unlock form validated. No session has been unlocked.'

    },


    /* =====================================
       PASSWORD VISIBILITY
    ====================================== */

    togglePassword(button) {

        const input = document.getElementById(
            button.dataset.authPasswordToggle
        );

        if (!(input instanceof HTMLInputElement)) {
            return;
        }

        const visible = input.type === 'password';

        input.type = visible ? 'text' : 'password';

        button.setAttribute(
            'aria-pressed',
            String(visible)
        );

        button.setAttribute(
            'aria-label',
            visible ? 'Hide password' : 'Show password'
        );

        button.innerHTML = `
            <i data-lucide="${visible ? 'eye-off' : 'eye'}"
               class="size-5"></i>
        `;

        window.lucide?.createIcons();

    },


    /* =====================================
       PASSWORD STRENGTH
    ====================================== */

    calculateStrength(password) {

        const length = Array.from(password).length;

        if (length === 0) return 0;

        if (length < 8) return 1;

        if (length < 12) return 2;

        if (length < 16) return 3;

        return 4;

    },


    updateStrength(input) {

        const field = input.closest('.form-field');

        const container = field?.querySelector(
            '[data-password-strength]'
        );

        if (!container) return;

        const level = this.calculateStrength(
            input.value
        );

        const labels = [

            'Use a long and unique password.',

            'Too short — minimum 8 characters.',

            'Fair length — 12 or more recommended.',

            'Good length.',

            'Strong length — keep your password unique.'

        ];

        container.dataset.level = String(level);

        container.querySelectorAll(
            '.password-strength-segment'
        ).forEach((segment, index) => {

            segment.classList.toggle(
                'is-active',
                index < level
            );

        });

        const label = container.querySelector(
            '[data-strength-label]'
        );

        if (label) {

            label.textContent = labels[level];

        }

    },


    /* =====================================
       PASSWORD CONFIRMATION
    ====================================== */

    validateConfirmation(input) {

        const password = document.getElementById(
            input.dataset.authConfirm
        );

        if (!(password instanceof HTMLInputElement)) {
            return true;
        }

        const matches = input.value === password.value;

        input.setCustomValidity(

            matches
                ? ''
                : 'Passwords do not match.'

        );

        return matches;

    },


    validateFormConfirmation(form) {

        let valid = true;

        form.querySelectorAll(
            '[data-auth-confirm]'
        ).forEach(input => {

            if (!this.validateConfirmation(input)) {

                valid = false;

            }

        });

        return valid;

    },


    /* =====================================
       FEEDBACK
    ====================================== */

    showFeedback(form, message) {

        const feedback = form.querySelector(
            '[data-auth-feedback]'
        );

        if (!feedback) return;

        feedback.textContent = message;

        feedback.hidden = false;

    },


    hideFeedback(form) {

        const feedback = form.querySelector(
            '[data-auth-feedback]'
        );

        if (!feedback) return;

        feedback.textContent = '';

        feedback.hidden = true;

    },


    /* =====================================
       LOADING STATE
    ====================================== */

    setLoading(form, loading) {

        const button = form.querySelector(
            'button[type="submit"]'
        );

        if (!button) return;

        button.disabled = loading;

        form.setAttribute(
            'aria-busy',
            String(loading)
        );

        if (loading) {

            button.dataset.originalContent =
                button.innerHTML;

            button.innerHTML = `

                <i data-lucide="loader-circle"
                   class="size-4 animate-spin"></i>

                <span>Processing...</span>

            `;

        } else {

            if (button.dataset.originalContent) {

                button.innerHTML =
                    button.dataset.originalContent;

                delete button.dataset.originalContent;

            }

        }

        window.lucide?.createIcons();

    },


    /* =====================================
       DEMO SUBMISSION
    ====================================== */

    async submit(form) {

        if (this.processingForms.has(form)) return;

        const type = form.dataset.authForm;

        if (!Object.hasOwn(this.messages, type)) {
            return;
        }

        this.hideFeedback(form);

        this.validateFormConfirmation(form);

        if (!form.checkValidity()) {

            form.reportValidity();

            return;

        }

        this.processingForms.add(form);

        this.setLoading(form, true);

        try {

            // UI demonstration only.
            // No network request or credential storage.

            await new Promise(resolve => {

                setTimeout(resolve, 800);

            });

            this.showFeedback(
                form,
                this.messages[type]
            );

            if (typeof ToastManager !== 'undefined') {

                ToastManager.info(

                    'Demo completed. Backend integration required.',

                    {
                        title: 'Authentication Preview'
                    }

                );

            }

            // Remove passwords from the demo form.

            form.querySelectorAll(
                'input[name="password"], ' +
                'input[name="password_confirmation"]'
            ).forEach(input => {

                input.value = '';

                input.setCustomValidity('');

                input.type = 'password';

            });

            form.querySelectorAll(
                '[data-auth-password-toggle]'
            ).forEach(button => {

                button.setAttribute(
                    'aria-pressed',
                    'false'
                );

                button.setAttribute(
                    'aria-label',
                    'Show password'
                );

                button.innerHTML = `
                    <i data-lucide="eye"
                       class="size-5"></i>
                `;

            });

            form.querySelectorAll(
                '[data-auth-strength]'
            ).forEach(input => {

                this.updateStrength(input);

            });

            if (
                typeof FormManager !== 'undefined' &&
                typeof FormManager.resetFormState === 'function'
            ) {

                FormManager.resetFormState(form);

            }

        } catch (error) {

            this.showFeedback(
                form,
                'Unable to complete the demonstration.'
            );

            if (typeof ToastManager !== 'undefined') {

                ToastManager.error(
                    'Unable to process the form.'
                );

            }

        } finally {

            this.processingForms.delete(form);

            this.setLoading(form, false);

        }

    },


    /* =====================================
       FORM EVENTS
    ====================================== */

    bindForm(form) {

        form.addEventListener('input', event => {

            const input = event.target;

            if (!(input instanceof HTMLInputElement)) {
                return;
            }

            this.hideFeedback(form);

            if (input.matches('[data-auth-strength]')) {

                this.updateStrength(input);

            }

            this.validateFormConfirmation(form);

        });


        // Capture phase ensures password confirmation
        // is evaluated before the FormManager handler.

        form.addEventListener('submit', event => {

            event.preventDefault();

            if (!this.validateFormConfirmation(form)) {

                event.stopImmediatePropagation();

                form.reportValidity();

                return;

            }

            // Forms using FormManager will emit
            // the form:valid event.

            if (
                form.hasAttribute('data-validate') &&
                typeof FormManager !== 'undefined'
            ) {

                return;

            }

            this.submit(form);

        }, true);


        form.addEventListener('form:valid', () => {

            this.submit(form);

        });

    },


    /* =====================================
       INITIALIZATION
    ====================================== */

    init() {

        if (this.initialized) return;

        const forms = document.querySelectorAll(
            '[data-auth-form]'
        );

        if (!forms.length) return;

        document.querySelectorAll(
            '[data-auth-password-toggle]'
        ).forEach(button => {

            button.addEventListener('click', () => {

                this.togglePassword(button);

            });

        });

        forms.forEach(form => {

            this.bindForm(form);

        });

        document.querySelectorAll(
            '[data-auth-strength]'
        ).forEach(input => {

            this.updateStrength(input);

        });

        this.initialized = true;

    }

};
