
'use strict';

/* =========================================
   REUSABLE FORM MANAGER
========================================= */

const FormManager = {

    initialized: false,

    errorCounter: 0,

    previewUrls: new WeakMap(),


    /* =====================================
       FIELD VALIDATION
    ====================================== */

    getFields(form) {

        return Array.from(form.elements).filter(

            field =>

                field.willValidate &&
                typeof field.checkValidity === 'function'

        );

    },


    getFieldLabel(field) {

        return field.labels?.[0]?.textContent

            .replace(/\*/g, '')

            .trim()

            || field.name

            || 'This field';

    },


    applyCustomRules(field) {

        field.setCustomValidity('');


        // Prevent whitespace-only required input.

        if (

            field.required &&

            ['text', 'search', 'email', 'tel', 'textarea']
                .includes(field.type) &&

            !field.value.trim()

        ) {

            field.setCustomValidity(

                'This field is required.'

            );

            return;

        }


        // Matching field validation.

        if (field.dataset.match && field.form) {

            const target = field.form.elements.namedItem(

                field.dataset.match

            );

            if (

                target &&

                field.value !== target.value

            ) {

                field.setCustomValidity(

                    'The values do not match.'

                );

                return;

            }

        }


        // File validation.

        if (field.type === 'file') {

            const error = this.getFileError(field);

            if (error) {

                field.setCustomValidity(error);

            }

        }

    },


    getErrorMessage(field) {

        const validity = field.validity;

        const label = this.getFieldLabel(field);


        if (validity.customError) {

            return field.validationMessage;

        }

        if (validity.valueMissing) {

            return `${label} is required.`;

        }

        if (validity.typeMismatch) {

            return field.type === 'email'

                ? 'Please enter a valid email address.'

                : 'Please enter a valid value.';

        }

        if (validity.tooShort) {

            return `Minimum ${field.minLength} characters required.`;

        }

        if (validity.tooLong) {

            return `Maximum ${field.maxLength} characters allowed.`;

        }

        if (validity.rangeUnderflow) {

            return `Minimum allowed value is ${field.min}.`;

        }

        if (validity.rangeOverflow) {

            return `Maximum allowed value is ${field.max}.`;

        }

        if (validity.patternMismatch) {

            return field.dataset.patternMessage

                || 'Please enter the requested format.';

        }

        if (validity.stepMismatch) {

            return 'Please enter a valid increment.';

        }

        if (validity.badInput) {

            return 'Please enter a valid value.';

        }

        return field.validationMessage

            || 'Invalid value.';

    },


    /* =====================================
       ERROR MESSAGE MANAGEMENT
    ====================================== */

    getErrorElement(field) {

        const wrapper = field.closest('.form-field');

        if (!wrapper) return null;


        if (!field.id) {

            let id;

            do {

                id = `form-field-${++this.errorCounter}`;

            } while (document.getElementById(id));

            field.id = id;

        }


        const errorId = `${field.id}-error`;

        let error = document.getElementById(errorId);


        if (!error) {

            error = document.createElement('p');

            error.id = errorId;

            error.className = 'form-error';

            error.hidden = true;

            wrapper.appendChild(error);

        }


        const descriptions = new Set(

            (field.getAttribute('aria-describedby') || '')

                .split(/\s+/)

                .filter(Boolean)

        );

        descriptions.add(errorId);

        field.setAttribute(

            'aria-describedby',

            [...descriptions].join(' ')

        );

        return error;

    },


    showError(field, message) {

        const error = this.getErrorElement(field);

        field.setAttribute('aria-invalid', 'true');

        if (!error) return;

        error.textContent = message;

        error.hidden = false;

    },


    clearError(field) {

        field.removeAttribute('aria-invalid');

        const error = field.id

            ? document.getElementById(`${field.id}-error`)

            : null;

        if (error) {

            error.textContent = '';

            error.hidden = true;

        }

    },


    validateField(field) {

        if (!field.willValidate) return true;

        this.applyCustomRules(field);

        if (!field.validity.valid) {

            this.showError(

                field,

                this.getErrorMessage(field)

            );

            return false;

        }

        this.clearError(field);

        return true;

    },


    validateForm(form) {

        const invalidFields = [];

        this.getFields(form).forEach(field => {

            if (!this.validateField(field)) {

                invalidFields.push(field);

            }

        });

        if (invalidFields.length) {

            invalidFields[0].focus();

            return false;

        }

        return true;

    },


    /* =====================================
       PASSWORD VISIBILITY
    ====================================== */

    togglePassword(button) {

        const input = document.getElementById(

            button.dataset.passwordToggle

        );

        if (!(input instanceof HTMLInputElement)) {

            return;

        }

        const show = input.type === 'password';

        input.type = show ? 'text' : 'password';

        button.setAttribute(

            'aria-pressed',

            String(show)

        );

        button.setAttribute(

            'aria-label',

            show ? 'Hide password' : 'Show password'

        );

        button.innerHTML = show

            ? '<i data-lucide="eye-off" aria-hidden="true"></i>'

            : '<i data-lucide="eye" aria-hidden="true"></i>';

        window.lucide?.createIcons();

    },


    /* =====================================
       PASSWORD REQUIREMENTS
    ====================================== */

    getPasswordRequirements(password) {

        return {

            length: password.length >= 8,

            uppercase: /[A-Z]/.test(password),

            lowercase: /[a-z]/.test(password),

            number: /[0-9]/.test(password),

            special: /[^a-zA-Z0-9\s]/.test(password)

        };

    },


    updatePasswordStrength(input) {

        const container = document.getElementById(

            input.dataset.passwordStrength

        );

        if (!container) return;

        const requirements =

            this.getPasswordRequirements(input.value);

        const score = Object.values(requirements)

            .filter(Boolean).length;


        const level = score <= 2

            ? 'weak'

            : score <= 4

                ? 'medium'

                : 'strong';


        container.querySelectorAll(

            '.password-segment'

        ).forEach((segment, index) => {

            segment.dataset.level =

                input.value && index < score

                    ? level

                    : '';

        });


        const label = container.querySelector(

            '[data-strength-label]'

        );

        if (label) {

            label.textContent = input.value

                ? `${score}/5 password criteria met`

                : 'Enter a password';

        }


        container.querySelectorAll(

            '[data-requirement]'

        ).forEach(item => {

            item.dataset.met = String(

                Boolean(

                    requirements[item.dataset.requirement]

                )

            );

        });

    },


    /* =====================================
       CHARACTER COUNTER
    ====================================== */

    updateCharacterCount(input) {

        const counter = document.getElementById(

            input.dataset.characterCount

        );

        if (!counter) return;

        const length = input.value.length;

        counter.textContent = input.maxLength >= 0

            ? `${length}/${input.maxLength}`

            : `${length} characters`;

    },


    /* =====================================
       FILE VALIDATION
    ====================================== */

    getFileError(input) {

        const files = Array.from(input.files || []);

        const maxBytes = Number(input.dataset.maxSize);

        const allowedTypes =

            (input.dataset.allowedTypes || '')

                .split(',')

                .map(type => type.trim())

                .filter(Boolean);


        for (const file of files) {

            if (

                Number.isFinite(maxBytes) &&

                maxBytes > 0 &&

                file.size > maxBytes

            ) {

                const maxMB = maxBytes / 1048576;

                return `Maximum file size is ${maxMB} MB.`;

            }

            if (

                allowedTypes.length &&

                !allowedTypes.includes(file.type)

            ) {

                return 'This file type is not allowed.';

            }

        }

        return '';

    },


    /* =====================================
       IMAGE PREVIEW
    ====================================== */

    clearImagePreview(input) {

        const container = document.getElementById(

            input.dataset.imagePreview

        );

        if (!container) return;


        const oldUrl = this.previewUrls.get(input);

        if (oldUrl) {

            URL.revokeObjectURL(oldUrl);

            this.previewUrls.delete(input);

        }


        const image = container.querySelector('img');

        const placeholder = container.querySelector(

            '[data-preview-placeholder]'

        );

        if (image) {

            image.removeAttribute('src');

            image.hidden = true;

        }

        if (placeholder) {

            placeholder.hidden = false;

        }

    },


    updateImagePreview(input) {

        this.clearImagePreview(input);

        if (!this.validateField(input)) return;

        const file = input.files?.[0];

        if (!file || !file.type.startsWith('image/')) {

            return;

        }

        const container = document.getElementById(

            input.dataset.imagePreview

        );

        if (!container) return;

        const image = container.querySelector('img');

        const placeholder = container.querySelector(

            '[data-preview-placeholder]'

        );

        if (!image) return;


        const url = URL.createObjectURL(file);

        this.previewUrls.set(input, url);

        image.onload = () => {

            if (this.previewUrls.get(input) !== url) {

                return;

            }

            image.hidden = false;

            if (placeholder) {

                placeholder.hidden = true;

            }

        };

        image.onerror = () => {

            if (this.previewUrls.get(input) !== url) {

                return;

            }

            this.clearImagePreview(input);

            input.setCustomValidity(

                'Unable to read this image.'

            );

            this.showError(

                input,

                input.validationMessage

            );

        };

        image.src = url;

    },


    /* =====================================
       RESET FORM
    ====================================== */

    resetFormState(form) {

        this.getFields(form).forEach(field => {

            field.setCustomValidity('');

            this.clearError(field);

            if (field.dataset.characterCount) {

                this.updateCharacterCount(field);

            }

            if (field.dataset.passwordStrength) {

                this.updatePasswordStrength(field);

            }

            if (field.dataset.imagePreview) {

                this.clearImagePreview(field);

            }

        });


        form.querySelectorAll(

            '[data-password-toggle]'

        ).forEach(button => {

            const input = document.getElementById(

                button.dataset.passwordToggle

            );

            if (input?.type === 'text') {

                this.togglePassword(button);

            }

        });

    },


    /* =====================================
       EVENT HANDLING
    ====================================== */

    bindEvents() {

        document.addEventListener('click', event => {

            const button = event.target.closest?.(

                '[data-password-toggle]'

            );

            if (button) {

                this.togglePassword(button);

            }

        });


        document.addEventListener('input', event => {

            const field = event.target;

            if (!field.form?.matches('[data-validate]')) {

                return;

            }

            if (field.type === 'file') return;


            if (field.dataset.characterCount) {

                this.updateCharacterCount(field);

            }

            if (field.dataset.passwordStrength) {

                this.updatePasswordStrength(field);

            }

            if (field.hasAttribute('aria-invalid')) {

                this.validateField(field);

            }


            // Revalidate dependent matching fields.

            this.getFields(field.form).forEach(other => {

                if (

                    field.name &&

                    other.dataset.match === field.name &&

                    (other.value ||

                     other.hasAttribute('aria-invalid'))

                ) {

                    this.validateField(other);

                }

            });

        });


        document.addEventListener('change', event => {

            const field = event.target;

            if (!field.form?.matches('[data-validate]')) {

                return;

            }

            if (field.type === 'file') {

                if (field.dataset.imagePreview) {

                    this.updateImagePreview(field);

                } else {

                    this.validateField(field);

                }

            } else if (

                field.hasAttribute('aria-invalid')

            ) {

                this.validateField(field);

            }

        });


        document.addEventListener('reset', event => {

            const form = event.target;

            if (!form.matches('[data-validate]')) {

                return;

            }

            // Wait until native reset is complete.

            setTimeout(() => {

                this.resetFormState(form);

            }, 0);

        });


        document.addEventListener('submit', event => {

            const form = event.target;

            if (!form.matches('[data-validate]')) {

                return;

            }

            event.preventDefault();

            if (!this.validateForm(form)) {

                return;

            }

            form.dispatchEvent(

                new CustomEvent('form:valid', {

                    bubbles: true,

                    detail: {

                        formData: new FormData(form),

                        submitter: event.submitter

                    }

                })

            );

        });

    },


    /* =====================================
       INITIALIZATION
    ====================================== */

    init() {

        if (this.initialized) return;

        document.querySelectorAll(

            'form[data-validate]'

        ).forEach(form => {

            form.noValidate = true;

            form.querySelectorAll(

                '[data-character-count]'

            ).forEach(input => {

                this.updateCharacterCount(input);

            });

            form.querySelectorAll(

                '[data-password-strength]'

            ).forEach(input => {

                this.updatePasswordStrength(input);

            });

        });

        this.bindEvents();

        this.initialized = true;

    }

};
