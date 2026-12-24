
'use strict';

/* =========================================
   NAVBAR MANAGER
========================================= */

const NavbarManager = {

    notificationStorageKey:
        'admin-template-notifications-read',


    /* =====================================
       FULLSCREEN MANAGEMENT
    ====================================== */

    async toggleFullscreen() {

        try {

            if (!document.fullscreenElement) {

                if (
                    document.documentElement
                        .requestFullscreen
                ) {

                    await document.documentElement
                        .requestFullscreen();

                }

            } else {

                await document.exitFullscreen();

            }

        } catch (error) {

            console.warn(
                'Fullscreen is unavailable:',
                error
            );

        }

    },


    updateFullscreenButtons() {

        const isFullscreen =
            Boolean(document.fullscreenElement);

        document.querySelectorAll(
            '[data-fullscreen-toggle]'
        ).forEach(button => {

            button.setAttribute(

                'aria-label',

                isFullscreen
                    ? 'Exit fullscreen'
                    : 'Enter fullscreen'

            );

            button.innerHTML = `
                <i
                    data-lucide="${
                        isFullscreen
                            ? 'minimize'
                            : 'maximize'
                    }"
                    class="size-5">
                </i>
            `;

        });

        if (window.lucide) {

            window.lucide.createIcons();

        }

    },


    initFullscreen() {

        document.querySelectorAll(
            '[data-fullscreen-toggle]'
        ).forEach(button => {

            if (!document.fullscreenEnabled) {

                button.hidden = true;

                return;

            }

            button.addEventListener('click', () => {

                this.toggleFullscreen();

            });

        });

        document.addEventListener(
            'fullscreenchange',
            () => {

                this.updateFullscreenButtons();

            }
        );

        this.updateFullscreenButtons();

    },


    /* =====================================
       NOTIFICATION MANAGEMENT
    ====================================== */

    getUnreadNotifications() {

        return document.querySelectorAll(

            '[data-notification-item]' +
            '[data-unread="true"]'

        );

    },


    updateNotificationCount() {

        const unread =
            this.getUnreadNotifications().length;

        document.querySelectorAll(
            '[data-notification-count]'
        ).forEach(element => {

            element.textContent = String(unread);

        });

        document.querySelectorAll(
            '[data-notification-dot]'
        ).forEach(element => {

            element.hidden = unread === 0;

        });

        document.querySelectorAll(
            '[data-notification-read-all]'
        ).forEach(button => {

            button.disabled = unread === 0;

        });

    },


    markAllAsRead(persist = true) {

        document.querySelectorAll(
            '[data-notification-item]'
        ).forEach(item => {

            item.dataset.unread = 'false';

            const indicator = item.querySelector(
                '[data-unread-indicator]'
            );

            if (indicator) {

                indicator.hidden = true;

            }

        });

        if (persist) {

            try {

                localStorage.setItem(
                    this.notificationStorageKey,
                    'true'
                );

            } catch {

                // Continue without persistent storage.

            }

        }

        this.updateNotificationCount();

    },


    restoreNotificationState() {

        try {

            const allRead = localStorage.getItem(
                this.notificationStorageKey
            ) === 'true';

            if (allRead) {

                this.markAllAsRead(false);

            }

        } catch {

            // Storage may be unavailable.

        }

    },


    initNotifications() {

        this.restoreNotificationState();

        this.updateNotificationCount();

        document.querySelectorAll(
            '[data-notification-read-all]'
        ).forEach(button => {

            button.addEventListener('click', () => {

                this.markAllAsRead();

            });

        });

    },


    /* =====================================
       INITIALIZATION
    ====================================== */

    init() {

        this.initFullscreen();

        this.initNotifications();

    }

};
