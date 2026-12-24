
'use strict';

/* =========================================
   REUSABLE TOAST MANAGER
========================================= */

const ToastManager = {

    initialized: false,

    container: null,

    counter: 0,

    maxToasts: 5,

    defaultDuration: 5000,

    items: new Map(),

    variants: {

        success: {

            title: 'Success',

            icon: 'circle-check'

        },

        danger: {

            title: 'Error',

            icon: 'circle-x'

        },

        warning: {

            title: 'Warning',

            icon: 'triangle-alert'

        },

        info: {

            title: 'Information',

            icon: 'info'

        }

    },


    /* =====================================
       CREATE CONTAINER
    ====================================== */

    createContainer() {

        let container = document.getElementById(

            'toast-container'

        );

        if (!container) {

            container = document.createElement('div');

            container.id = 'toast-container';

            container.className = 'toast-container';

            container.setAttribute(

                'aria-label',

                'Notifications'

            );

            document.body.appendChild(container);

        }

        this.container = container;

    },


    /* =====================================
       CREATE TOAST ELEMENT
    ====================================== */

    createElement(id, config) {

        const variant = this.variants[config.variant];

        const toast = document.createElement('article');

        toast.id = id;

        toast.className = 'toast';

        toast.dataset.variant = config.variant;

        toast.innerHTML = `

            <div class="toast-main">

                <div class="toast-icon"
                     aria-hidden="true">

                    <i data-lucide="${variant.icon}"></i>

                </div>

                <div class="toast-content">

                    <p class="toast-title"></p>

                    <p class="toast-message"></p>

                </div>

                <button type="button"
                        class="toast-close"
                        aria-label="Dismiss notification">

                    <i data-lucide="x"></i>

                </button>

            </div>

            <div class="toast-progress-track"
                 aria-hidden="true">

                <div class="toast-progress"></div>

            </div>

        `;

        const content = toast.querySelector('.toast-content');

        content.setAttribute(

            'role',

            config.variant === 'danger'

                ? 'alert'

                : 'status'

        );

        content.setAttribute('aria-atomic', 'true');

        toast.querySelector('.toast-title').textContent =

            config.title;

        toast.querySelector('.toast-message').textContent =

            config.message;

        toast.querySelector('.toast-progress-track').hidden =

            config.duration === 0;

        return toast;

    },


    /* =====================================
       TIMER MANAGEMENT
    ====================================== */

    startTimer(item) {

        if (

            item.duration === 0 ||

            item.pauseReasons.size > 0 ||

            item.timer !== null

        ) return;

        if (item.remaining <= 0) {

            this.dismiss(item.id);

            return;

        }

        item.startedAt = performance.now();

        item.timer = setTimeout(() => {

            this.dismiss(item.id);

        }, item.remaining);

        item.animation?.play();

    },


    pauseTimer(item, reason) {

        item.pauseReasons.add(reason);

        if (item.timer === null) return;

        clearTimeout(item.timer);

        item.timer = null;

        const elapsed = performance.now() - item.startedAt;

        item.remaining = Math.max(

            0,

            item.remaining - elapsed

        );

        item.animation?.pause();

    },


    resumeTimer(item, reason) {

        item.pauseReasons.delete(reason);

        if (item.pauseReasons.size === 0) {

            this.startTimer(item);

        }

    },


    /* =====================================
       SHOW TOAST
    ====================================== */

    show(options = {}) {

        if (!this.initialized) {

            this.init();

        }

        const variant = Object.hasOwn(

            this.variants,

            options.variant

        ) ? options.variant : 'info';

        const duration = Number.isFinite(options.duration)

            ? Math.max(0, options.duration)

            : this.defaultDuration;

        const config = {

            variant,

            title: String(

                options.title ?? this.variants[variant].title

            ),

            message: String(options.message ?? ''),

            duration

        };

        const id = `app-toast-${++this.counter}`;

        // Limit the number of visible notifications.

        while (this.items.size >= this.maxToasts) {

            const oldestId = this.items.keys().next().value;

            this.dismiss(oldestId);

        }

        const element = this.createElement(id, config);

        const item = {

            id,

            element,

            duration,

            remaining: duration,

            startedAt: 0,

            timer: null,

            animation: null,

            pauseReasons: new Set()

        };

        this.items.set(id, item);

        this.container.appendChild(element);

        const progress = element.querySelector(

            '.toast-progress'

        );

        const reducedMotion = window.matchMedia(

            '(prefers-reduced-motion: reduce)'

        ).matches;

        if (duration > 0 && !reducedMotion && progress.animate) {

            item.animation = progress.animate(

                [

                    { transform: 'scaleX(1)' },

                    { transform: 'scaleX(0)' }

                ],

                {

                    duration,

                    easing: 'linear',

                    fill: 'forwards'

                }

            );

            item.animation.pause();

        }

        element.querySelector('.toast-close')

            .addEventListener('click', () => {

                this.dismiss(id);

            });

        element.addEventListener('mouseenter', () => {

            this.pauseTimer(item, 'hover');

        });

        element.addEventListener('mouseleave', () => {

            this.resumeTimer(item, 'hover');

        });

        element.addEventListener('focusin', () => {

            this.pauseTimer(item, 'focus');

        });

        element.addEventListener('focusout', event => {

            if (!element.contains(event.relatedTarget)) {

                this.resumeTimer(item, 'focus');

            }

        });

        if (document.hidden) {

            item.pauseReasons.add('visibility');

        }

        this.startTimer(item);

        window.lucide?.createIcons();

        return id;

    },


    /* =====================================
       DISMISS TOAST
    ====================================== */

    dismiss(id) {

        const item = this.items.get(id);

        if (!item) return;

        clearTimeout(item.timer);

        item.animation?.cancel();

        const hadFocus = item.element.contains(

            document.activeElement

        );

        const next = item.element.nextElementSibling

            || item.element.previousElementSibling;

        item.element.remove();

        this.items.delete(id);

        if (hadFocus) {

            const nextButton = next?.querySelector(

                '.toast-close'

            );

            if (nextButton) {

                nextButton.focus();

            } else {

                document.getElementById('main-content')

                    ?.focus({ preventScroll: true });

            }

        }

    },


    clear() {

        Array.from(this.items.keys()).forEach(id => {

            this.dismiss(id);

        });

    },


    /* =====================================
       SHORTCUT METHODS
    ====================================== */

    success(message, options = {}) {

        return this.show({

            ...options,

            variant: 'success',

            message

        });

    },


    error(message, options = {}) {

        return this.show({

            ...options,

            variant: 'danger',

            message

        });

    },


    warning(message, options = {}) {

        return this.show({

            ...options,

            variant: 'warning',

            message

        });

    },


    info(message, options = {}) {

        return this.show({

            ...options,

            variant: 'info',

            message

        });

    },


    /* =====================================
       INITIALIZATION
    ====================================== */

    init() {

        if (this.initialized) return;

        this.createContainer();

        document.addEventListener(

            'visibilitychange',

            () => {

                this.items.forEach(item => {

                    if (document.hidden) {

                        this.pauseTimer(item, 'visibility');

                    } else {

                        this.resumeTimer(item, 'visibility');

                    }

                });

            }

        );

        this.initialized = true;

    }

};
