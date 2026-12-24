
'use strict';

/* =========================================
   REUSABLE MODAL MANAGER
========================================= */

const ModalManager = {

    initialized: false,

    activeModal: null,

    lastFocusedElement: null,

    previousOverflow: '',

    confirmationPending: false,

    registeredDialogs: new WeakSet(),

    pointerStartedOutside: false,


    /* =====================================
       GET MODAL
    ====================================== */

    getModal(target) {

        const modal = typeof target === 'string'

            ? document.getElementById(target)

            : target;

        return modal instanceof HTMLDialogElement

            ? modal

            : null;

    },


    /* =====================================
       OPEN MODAL
    ====================================== */

    open(target) {

        const modal = this.getModal(target);

        if (!modal || modal.open) return false;

        // Only allow one modal at a time.

        if (this.activeModal) return false;

        // Avoid conflicts with global search
        // or another native dialog.

        if (document.querySelector('dialog[open]')) {

            return false;

        }

        if (

            typeof LayoutManager !== 'undefined' &&

            LayoutManager.isOpen

        ) {

            return false;

        }

        if (typeof DropdownManager !== 'undefined') {

            DropdownManager.closeAll();

        }

        this.registerDialog(modal);

        this.lastFocusedElement = document.activeElement;

        this.previousOverflow = document.body.style.overflow;

        modal.returnValue = '';

        modal.showModal();

        this.activeModal = modal;

        document.body.style.overflow = 'hidden';

        window.lucide?.createIcons();

        return true;

    },


    /* =====================================
       CLOSE MODAL
    ====================================== */

    close(target = this.activeModal, value = 'cancel') {

        const modal = this.getModal(target);

        if (!modal || !modal.open) return;

        modal.close(value);

    },


    handleClose(modal) {

        if (this.activeModal !== modal) return;

        document.body.style.overflow = this.previousOverflow;

        this.activeModal = null;

        this.pointerStartedOutside = false;

        const previous = this.lastFocusedElement;

        this.lastFocusedElement = null;

        if (

            previous instanceof HTMLElement &&

            previous.isConnected &&

            !previous.matches(':disabled') &&

            previous.getClientRects().length

        ) {

            previous.focus({ preventScroll: true });

        }

    },


    /* =====================================
       BACKDROP DETECTION
    ====================================== */

    isOutsideDialog(event, modal) {

        const rect = modal.getBoundingClientRect();

        return (

            event.clientX < rect.left ||

            event.clientX > rect.right ||

            event.clientY < rect.top ||

            event.clientY > rect.bottom

        );

    },


    registerDialog(modal) {

        if (this.registeredDialogs.has(modal)) return;

        modal.addEventListener('close', () => {

            this.handleClose(modal);

        });


        modal.addEventListener('cancel', event => {

            if (modal.dataset.static === 'true') {

                event.preventDefault();

            }

        });


        modal.addEventListener('pointerdown', event => {

            this.pointerStartedOutside =

                event.target === modal &&

                this.isOutsideDialog(event, modal);

        });


        modal.addEventListener('click', event => {

            const startedOutside = this.pointerStartedOutside;

            this.pointerStartedOutside = false;

            if (modal.dataset.static === 'true') return;

            if (

                startedOutside &&

                event.target === modal &&

                this.isOutsideDialog(event, modal)

            ) {

                this.close(modal);

            }

        });

        this.registeredDialogs.add(modal);

    },


    /* =====================================
       GLOBAL CONFIRMATION DIALOG
    ====================================== */

    createConfirmationDialog() {

        let modal = document.getElementById(

            'global-confirm-modal'

        );

        if (modal) return modal;

        modal = document.createElement('dialog');

        modal.id = 'global-confirm-modal';

        modal.className = 'modal modal-sm';

        modal.setAttribute(

            'aria-labelledby',

            'global-confirm-title'

        );

        modal.setAttribute(

            'aria-describedby',

            'global-confirm-message'

        );

        modal.innerHTML = `

            <div class="modal-header">

                <h2 id="global-confirm-title"
                    class="modal-title">

                    Confirmation

                </h2>

                <button type="button"
                        class="modal-close"
                        data-modal-close
                        aria-label="Close dialog">

                    <i data-lucide="x"></i>

                </button>

            </div>

            <div class="modal-body">

                <div class="modal-confirmation">

                    <div id="global-confirm-icon"
                         class="modal-confirm-icon"
                         data-variant="danger">

                        <i data-lucide="triangle-alert"></i>

                    </div>

                    <p id="global-confirm-message"
                       class="modal-confirm-message">

                    </p>

                </div>

            </div>

            <div class="modal-footer">

                <button type="button"
                        id="global-confirm-cancel"
                        class="btn ui-secondary btn-outline"
                        data-modal-close
                        autofocus>

                    Cancel

                </button>

                <button type="button"
                        id="global-confirm-accept"
                        class="btn ui-danger">

                    Confirm

                </button>

            </div>

        `;

        document.body.appendChild(modal);

        this.registerDialog(modal);

        modal.querySelector('#global-confirm-accept')

            .addEventListener('click', () => {

                this.close(modal, 'confirmed');

            });

        return modal;

    },


    /* =====================================
       PROMISE-BASED CONFIRMATION
    ====================================== */

    confirm(options = {}) {

        if (

            this.activeModal ||

            this.confirmationPending

        ) {

            return Promise.resolve(false);

        }

        const config = {

            title: 'Are you sure?',

            message: 'Please confirm this action.',

            confirmText: 'Confirm',

            cancelText: 'Cancel',

            variant: 'danger',

            ...options

        };

        const variants = {

            danger: 'triangle-alert',

            warning: 'triangle-alert',

            primary: 'info'

        };

        const variant = Object.hasOwn(

            variants,

            config.variant

        ) ? config.variant : 'danger';

        const modal = this.createConfirmationDialog();

        const title = modal.querySelector(

            '#global-confirm-title'

        );

        const message = modal.querySelector(

            '#global-confirm-message'

        );

        const icon = modal.querySelector(

            '#global-confirm-icon'

        );

        const accept = modal.querySelector(

            '#global-confirm-accept'

        );

        const cancel = modal.querySelector(

            '#global-confirm-cancel'

        );

        title.textContent = config.title;

        message.textContent = config.message;

        accept.textContent = config.confirmText;

        cancel.textContent = config.cancelText;

        accept.className = `btn ui-${variant}`;

        icon.dataset.variant = variant;

        icon.innerHTML =

            `<i data-lucide="${variants[variant]}"></i>`;

        this.confirmationPending = true;

        return new Promise(resolve => {

            const onClose = () => {

                this.confirmationPending = false;

                resolve(modal.returnValue === 'confirmed');

            };

            modal.addEventListener(

                'close',

                onClose,

                { once: true }

            );

            if (!this.open(modal)) {

                modal.removeEventListener('close', onClose);

                this.confirmationPending = false;

                resolve(false);

            }

        });

    },


    /* =====================================
       EVENT DELEGATION
    ====================================== */

    bindEvents() {

        document.addEventListener('click', event => {

            const openButton = event.target.closest?.(

                '[data-modal-open]'

            );

            if (openButton) {

                event.preventDefault();

                this.open(openButton.dataset.modalOpen);

                return;

            }

            const closeButton = event.target.closest?.(

                '[data-modal-close]'

            );

            if (closeButton) {

                const modal = closeButton.closest('dialog');

                if (modal?.matches('.modal')) {

                    event.preventDefault();

                    this.close(modal);

                }

            }

        });

    },


    /* =====================================
       INITIALIZATION
    ====================================== */

    init() {

        if (this.initialized) return;

        document.querySelectorAll('dialog.modal')

            .forEach(modal => {

                this.registerDialog(modal);

            });

        this.bindEvents();

        this.initialized = true;

    }

};
