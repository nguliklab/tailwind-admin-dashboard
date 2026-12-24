
'use strict';

/* =========================================
   SIDEBAR MANAGER
========================================= */

const SidebarManager = {

    storageKey: 'admin-template-sidebar',

    sidebar: null,

    tooltip: null,

    collapseButtons: [],

    submenuButtons: [],

    desktopMedia: window.matchMedia(
        '(min-width: 1024px)'
    ),


    /* =====================================
       SIDEBAR STATE
    ====================================== */

    isDesktop() {

        return this.desktopMedia.matches;

    },

    isCollapsed() {

        return this.isDesktop() &&
            document.documentElement.classList.contains(
                'sidebar-collapsed'
            );

    },

    getSavedState() {

        try {

            return localStorage.getItem(
                this.storageKey
            ) === 'collapsed';

        } catch {

            return false;

        }

    },

    saveState(collapsed) {

        try {

            localStorage.setItem(
                this.storageKey,
                collapsed ? 'collapsed' : 'expanded'
            );

        } catch {

            // Continue without persistent storage.

        }

    },

    setCollapsed(collapsed, persist = true) {

        document.documentElement.classList.toggle(
            'sidebar-collapsed',
            collapsed
        );

        if (persist) {

            this.saveState(collapsed);

        }

        this.hideTooltip();

        this.updateCollapseButtons();

    },

    toggleCollapse() {

        if (!this.isDesktop()) {
            return;
        }

        this.setCollapsed(
            !this.isCollapsed()
        );

    },

    updateCollapseButtons() {

        const collapsed = this.isCollapsed();

        this.collapseButtons.forEach(button => {

            button.setAttribute(
                'aria-expanded',
                String(!collapsed)
            );

            button.setAttribute(
                'aria-label',
                collapsed
                    ? 'Expand sidebar'
                    : 'Collapse sidebar'
            );

            button.innerHTML = `
                <i
                    data-lucide="${
                        collapsed
                            ? 'panel-left-open'
                            : 'panel-left-close'
                    }"
                    class="size-5">
                </i>
            `;

        });

        this.refreshIcons();

    },


    /* =====================================
       SUBMENU MANAGEMENT
    ====================================== */

    getSubmenu(button) {

        const submenuId = button.getAttribute(
            'aria-controls'
        );

        if (!submenuId) {
            return null;
        }

        return document.getElementById(submenuId);

    },

    isSubmenuOpen(button) {

        return button.getAttribute(
            'aria-expanded'
        ) === 'true';

    },

    setSubmenuState(button, expanded) {

        const submenu = this.getSubmenu(button);

        if (!submenu) {
            return;
        }

        button.setAttribute(
            'aria-expanded',
            String(expanded)
        );

        submenu.hidden = !expanded;

        const arrow = button.querySelector(
            '.sidebar-arrow'
        );

        if (arrow) {

            arrow.classList.toggle(
                'rotate-90',
                expanded
            );

        }

    },

    closeSiblingSubmenus(button) {

        const currentItem = button.closest('li');

        const parentList = currentItem?.parentElement;

        if (!parentList) {
            return;
        }

        Array.from(parentList.children)
            .forEach(item => {

                if (item === currentItem) {
                    return;
                }

                const siblingButton =
                    item.querySelector(
                        ':scope > [data-submenu-toggle]'
                    );

                if (siblingButton) {

                    this.setSubmenuState(
                        siblingButton,
                        false
                    );

                }

            });

    },

    openSubmenu(button) {

        this.closeSiblingSubmenus(button);

        this.setSubmenuState(button, true);

    },

    closeSubmenu(button) {

        this.setSubmenuState(button, false);

    },

    toggleSubmenu(button) {

        if (this.isCollapsed()) {

            this.setCollapsed(false);

            this.openSubmenu(button);

            return;

        }

        if (this.isSubmenuOpen(button)) {

            this.closeSubmenu(button);

        } else {

            this.openSubmenu(button);

        }

    },


    /* =====================================
       ACTIVE NAVIGATION
    ====================================== */

    normalizePath(path) {

        return path
            .replace(/\/index\.html$/, '/')
            .replace(/\/+$/, '') || '/';

    },

    activateParentMenus(link) {

        let submenu = link.closest(
            '.sidebar-submenu'
        );

        while (submenu) {

            const parentItem = submenu.parentElement;

            const parentButton =
                parentItem.querySelector(
                    ':scope > [data-submenu-toggle]'
                );

            if (parentButton) {

                parentButton.classList.add(
                    'has-active-child'
                );

                this.setSubmenuState(
                    parentButton,
                    true
                );

            }

            submenu = parentItem.closest(
                '.sidebar-submenu'
            );

        }

    },

    setActiveNavigation() {

        const currentPath = this.normalizePath(
            window.location.pathname
        );

        const links = this.sidebar.querySelectorAll(
            '[data-nav-link]'
        );

        links.forEach(link => {

            link.classList.remove('active');

            link.removeAttribute('aria-current');

        });

        this.submenuButtons.forEach(button => {

            button.classList.remove(
                'has-active-child'
            );

        });

        links.forEach(link => {

            const url = new URL(
                link.href,
                window.location.href
            );

            if (url.origin !== window.location.origin) {
                return;
            }

            const linkPath = this.normalizePath(
                url.pathname
            );

            if (currentPath === linkPath) {

                link.classList.add('active');

                link.setAttribute(
                    'aria-current',
                    'page'
                );

                this.activateParentMenus(link);

            }

        });

    },


    /* =====================================
       TOOLTIP MANAGEMENT
    ====================================== */

    createTooltip() {

        this.tooltip = document.createElement('div');

        this.tooltip.className = 'sidebar-tooltip';

        this.tooltip.id = 'sidebar-tooltip';

        this.tooltip.setAttribute(
            'role',
            'tooltip'
        );

        this.tooltip.hidden = true;

        document.body.appendChild(
            this.tooltip
        );

    },

    showTooltip(element) {

        if (!this.isCollapsed()) {
            return;
        }

        const text = element.dataset.tooltip;

        if (!text || !this.tooltip) {
            return;
        }

        this.tooltip.textContent = text;

        this.tooltip.hidden = false;

        const rect = element.getBoundingClientRect();

        const tooltipRect =
            this.tooltip.getBoundingClientRect();

        const top = Math.max(
            8,
            Math.min(
                rect.top +
                    rect.height / 2 -
                    tooltipRect.height / 2,
                window.innerHeight -
                    tooltipRect.height - 8
            )
        );

        this.tooltip.style.left =
            `${rect.right + 12}px`;

        this.tooltip.style.top =
            `${top}px`;

    },

    hideTooltip() {

        if (this.tooltip) {

            this.tooltip.hidden = true;

        }

    },


    /* =====================================
       ICON MANAGEMENT
    ====================================== */

    refreshIcons() {

        if (window.lucide) {

            window.lucide.createIcons();

        }

    },


    /* =====================================
       EVENT LISTENERS
    ====================================== */

    bindEvents() {

        this.collapseButtons.forEach(button => {

            button.addEventListener('click', () => {

                this.toggleCollapse();

            });

        });

        this.submenuButtons.forEach(button => {

            button.addEventListener('click', () => {

                this.toggleSubmenu(button);

            });

        });

        this.sidebar.querySelectorAll('[data-tooltip]')
            .forEach(element => {

                element.addEventListener(
                    'mouseenter',
                    () => this.showTooltip(element)
                );

                element.addEventListener(
                    'mouseleave',
                    () => this.hideTooltip()
                );

                element.addEventListener(
                    'focus',
                    () => this.showTooltip(element)
                );

                element.addEventListener(
                    'blur',
                    () => this.hideTooltip()
                );

            });

        this.sidebar.querySelector(
            '.app-sidebar-nav'
        )?.addEventListener('scroll', () => {

            this.hideTooltip();

        });

        window.addEventListener('resize', () => {

            this.hideTooltip();

        });

        this.desktopMedia.addEventListener(
            'change',
            () => {

                this.hideTooltip();

                this.updateCollapseButtons();

            }
        );

        document.addEventListener(
            'keydown',
            event => {

                if (event.key === 'Escape') {

                    this.hideTooltip();

                }

            }
        );

    },


    /* =====================================
       INITIALIZATION
    ====================================== */

    init() {

        this.sidebar = document.getElementById(
            'app-sidebar'
        );

        if (!this.sidebar) {
            return;
        }

        this.collapseButtons = Array.from(

            document.querySelectorAll(
                '[data-sidebar-collapse]'
            )

        );

        this.submenuButtons = Array.from(

            this.sidebar.querySelectorAll(
                '[data-submenu-toggle]'
            )

        );

        this.createTooltip();

        this.setCollapsed(
            this.getSavedState(),
            false
        );

        this.setActiveNavigation();

        this.bindEvents();

        this.refreshIcons();

    }

};
