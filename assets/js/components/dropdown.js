
'use strict';

/* =========================================
   DROPDOWN MANAGER
========================================= */

const DropdownManager = {

    triggers: [],

    activeTrigger: null,


    getPanel(trigger) {

        const panelId = trigger.getAttribute(
            'aria-controls'
        );

        return panelId
            ? document.getElementById(panelId)
            : null;

    },


    isOpen(trigger) {

        return trigger.getAttribute(
            'aria-expanded'
        ) === 'true';

    },


    open(trigger) {

        const panel = this.getPanel(trigger);

        if (!panel) {
            return;
        }

        this.closeAll();

        panel.hidden = false;

        trigger.setAttribute(
            'aria-expanded',
            'true'
        );

        this.activeTrigger = trigger;

    },


    close(trigger, restoreFocus = false) {

        if (!trigger) {
            return;
        }

        const panel = this.getPanel(trigger);

        if (!panel) {
            return;
        }

        trigger.setAttribute(
            'aria-expanded',
            'false'
        );

        if (
            restoreFocus ||
            panel.contains(document.activeElement)
        ) {
            trigger.focus();
        }

        panel.hidden = true;

        if (this.activeTrigger === trigger) {
            this.activeTrigger = null;
        }

    },


    closeAll() {

        this.triggers.forEach(trigger => {

            if (this.isOpen(trigger)) {

                this.close(trigger);

            }

        });

    },


    toggle(trigger) {

        if (this.isOpen(trigger)) {

            this.close(trigger);

        } else {

            this.open(trigger);

        }

    },


    getFocusableElements(panel) {

        return Array.from(

            panel.querySelectorAll(
                'a[href], button:not([disabled]), ' +
                '[tabindex="0"]'
            )

        ).filter(element =>
            element.getClientRects().length > 0
        );

    },


    handleKeyboard(event) {

        const trigger = this.activeTrigger;

        if (!trigger) {
            return;
        }

        const panel = this.getPanel(trigger);

        if (!panel) {
            return;
        }

        if (event.key === 'Escape') {

            event.preventDefault();

            this.close(trigger, true);

            return;

        }

        if (
            !panel.contains(document.activeElement) &&
            document.activeElement !== trigger
        ) {
            return;
        }

        if (
            !['ArrowDown', 'ArrowUp', 'Home', 'End']
                .includes(event.key)
        ) {
            return;
        }

        const elements =
            this.getFocusableElements(panel);

        if (!elements.length) {
            return;
        }

        event.preventDefault();

        const index = elements.indexOf(
            document.activeElement
        );

        let nextIndex;

        switch (event.key) {

            case 'ArrowDown':

                nextIndex =
                    (index + 1) % elements.length;

                break;

            case 'ArrowUp':

                nextIndex = index <= 0
                    ? elements.length - 1
                    : index - 1;

                break;

            case 'Home':

                nextIndex = 0;

                break;

            case 'End':

                nextIndex = elements.length - 1;

                break;

        }

        elements[nextIndex]?.focus();

    },


    bindEvents() {

        this.triggers.forEach(trigger => {

            trigger.addEventListener('click', () => {

                this.toggle(trigger);

            });

        });


        /* Click Outside */

        document.addEventListener('click', event => {

            const trigger = this.activeTrigger;

            if (!trigger) {
                return;
            }

            const panel = this.getPanel(trigger);

            if (
                !trigger.contains(event.target) &&
                !panel?.contains(event.target)
            ) {

                this.close(trigger);

            }

        });


        /* Close When Focus Leaves */

        document.addEventListener('focusin', event => {

            const trigger = this.activeTrigger;

            if (!trigger) {
                return;
            }

            const panel = this.getPanel(trigger);

            if (
                !trigger.contains(event.target) &&
                !panel?.contains(event.target)
            ) {

                this.close(trigger);

            }

        });


        /* Keyboard Navigation */

        document.addEventListener('keydown', event => {

            this.handleKeyboard(event);

        });


        /* Close on Viewport Resize */

        window.addEventListener('resize', () => {

            this.closeAll();

        });

    },


    init() {

        this.triggers = Array.from(

            document.querySelectorAll(
                '[data-dropdown-toggle]'
            )

        );

        if (!this.triggers.length) {
            return;
        }

        this.bindEvents();

    }

};
