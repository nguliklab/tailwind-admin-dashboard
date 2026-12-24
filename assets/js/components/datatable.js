
'use strict';

/* =========================================
   REUSABLE DATA TABLE MANAGER
========================================= */

class DataTableManager {

    constructor(config) {

        this.config = config;

        this.root = document.querySelector(
            config.selector
        );

        if (!this.root) {
            throw new Error('Data table not found.');
        }

        this.columns = config.columns || [];

        this.rowKey = config.rowKey || 'id';

        this.data = [];

        this.selected = new Set();

        this.state = {

            search: '',

            filters: {},

            sortKey: config.defaultSort?.key || null,

            sortDirection:
                config.defaultSort?.direction || 'asc',

            page: 1,

            pageSize: config.pageSize || 10

        };

        this.searchTimer = null;

        this.requestId = 0;

        this.loading = false;

        this.error = null;

        this.initialized = false;

        this.events = new AbortController();

        this.collator = new Intl.Collator('id-ID', {

            numeric: true,

            sensitivity: 'base'

        });

    }


    /* =====================================
       UTILITIES
    ====================================== */

    static escapeHTML(value) {

        return String(value ?? '').replace(

            /[&<>"']/g,

            character => ({

                '&': '&amp;',

                '<': '&lt;',

                '>': '&gt;',

                '"': '&quot;',

                "'": '&#39;'

            })[character]

        );

    }

    query(selector) {

        return this.root.querySelector(selector);

    }

    getId(row) {

        return String(row[this.rowKey]);

    }

    getColumnCount() {

        return this.columns.length +
            (this.config.selectable ? 1 : 0);

    }

    refreshIcons() {

        window.lucide?.createIcons();

    }

    announce(message) {

        const element = this.query(
            '[data-table-announcement]'
        );

        if (element) {
            element.textContent = message;
        }

    }


    /* =====================================
       DATA MANAGEMENT
    ====================================== */

    setData(rows) {

        if (!Array.isArray(rows)) {

            throw new TypeError(
                'Data must be an array.'
            );

        }

        const ids = new Set();

        rows.forEach(row => {

            if (row[this.rowKey] == null) {

                throw new Error(
                    'Every row requires a unique ID.'
                );

            }

            const id = this.getId(row);

            if (ids.has(id)) {

                throw new Error(
                    'Duplicate row ID: ' + id
                );

            }

            ids.add(id);

        });

        this.data = rows.map(row => ({ ...row }));

        this.selected = new Set(

            [...this.selected].filter(
                id => ids.has(id)
            )

        );

        this.error = null;

        this.render();

        this.config.onDataChange?.(this.data);

    }


    async load() {

        const requestId = ++this.requestId;

        this.loading = true;

        this.error = null;

        this.render();

        try {

            const rows = await this.config.dataSource();

            if (requestId !== this.requestId) return;

            this.loading = false;

            this.setData(rows);

        } catch (error) {

            if (requestId !== this.requestId) return;

            console.error(error);

            this.loading = false;

            this.error = error;

            this.render();

        }

    }


    /* =====================================
       SEARCH
    ====================================== */

    getSearchedData() {

        const keyword = this.state.search
            .trim()
            .toLowerCase();

        if (!keyword) {

            return [...this.data];

        }

        const searchable = this.columns.filter(
            column => column.searchable
        );

        return this.data.filter(row => {

            return searchable.some(column => {

                const value = String(
                    row[column.key] ?? ''
                ).toLowerCase();

                return value.includes(keyword);

            });

        });

    }


    /* =====================================
       FILTER
    ====================================== */

    getFilteredData() {

        return this.getSearchedData().filter(row => {

            return Object.entries(
                this.state.filters
            ).every(([key, value]) => {

                return !value ||
                    String(row[key]) === value;

            });

        });

    }


    /* =====================================
       SORTING
    ====================================== */

    getSortedData() {

        const rows = this.getFilteredData();

        const key = this.state.sortKey;

        if (!key) return rows;

        const direction =
            this.state.sortDirection === 'asc'
                ? 1
                : -1;

        return rows.sort((a, b) => {

            const first = a[key];

            const second = b[key];

            if (first == null && second == null) {
                return 0;
            }

            if (first == null) return 1;

            if (second == null) return -1;

            if (
                typeof first === 'number' &&
                typeof second === 'number'
            ) {

                return (first - second) * direction;

            }

            return this.collator.compare(

                String(first),

                String(second)

            ) * direction;

        });

    }


    /* =====================================
       PAGINATION
    ====================================== */

    getPagination() {

        const rows = this.getSortedData();

        const total = rows.length;

        const pageCount = Math.max(

            1,

            Math.ceil(total / this.state.pageSize)

        );

        this.state.page = Math.min(

            Math.max(1, this.state.page),

            pageCount

        );

        const start =

            (this.state.page - 1) *
            this.state.pageSize;

        const end = Math.min(

            start + this.state.pageSize,

            total

        );

        return {

            rows: rows.slice(start, end),

            total,

            pageCount,

            start: total ? start + 1 : 0,

            end

        };

    }


    setPage(page) {

        if (!Number.isInteger(page)) return;

        this.state.page = page;

        this.render();

    }


    /* =====================================
       TABLE HEADER
    ====================================== */

    renderHead() {

        const head = this.query('[data-table-head]');

        const escape = DataTableManager.escapeHTML;

        let html = '<tr>';

        if (this.config.selectable) {

            html += `

                <th scope="col" class="w-12">

                    <input
                        type="checkbox"
                        class="datatable-checkbox"
                        data-table-select-all
                        aria-label="Select current page">

                </th>

            `;

        }

        this.columns.forEach(column => {

            const active =
                this.state.sortKey === column.key;

            const direction =
                this.state.sortDirection;

            const icon = active

                ? direction === 'asc'
                    ? 'arrow-up'
                    : 'arrow-down'

                : 'arrow-up-down';

            const ariaSort = active

                ? direction === 'asc'
                    ? 'ascending'
                    : 'descending'

                : 'none';

            if (column.sortable) {

                html += `

                    <th scope="col"
                        aria-sort="${ariaSort}">

                        <button
                            type="button"
                            class="datatable-sort"
                            data-table-sort="${escape(column.key)}">

                            ${escape(column.label)}

                            <i
                                data-lucide="${icon}"
                                class="size-3.5">
                            </i>

                        </button>

                    </th>

                `;

            } else {

                html += `

                    <th scope="col">

                        ${escape(column.label)}

                    </th>

                `;

            }

        });

        html += '</tr>';

        head.innerHTML = html;

    }


    /* =====================================
       TABLE BODY
    ====================================== */

    renderBody(pagination) {

        const body = this.query('[data-table-body]');

        const escape = DataTableManager.escapeHTML;

        if (this.loading) {

            this.renderLoading();

            return;

        }

        if (this.error) {

            this.renderError();

            return;

        }

        if (!pagination.rows.length) {

            this.renderEmpty();

            return;

        }

        body.innerHTML = pagination.rows.map(row => {

            const id = this.getId(row);

            const checked = this.selected.has(id);

            let html = `

                <tr
                    data-row-id="${escape(id)}"
                    class="${checked ? 'is-selected' : ''}">

            `;

            if (this.config.selectable) {

                html += `

                    <td>

                        <input
                            type="checkbox"
                            class="datatable-checkbox"
                            data-table-select-row="${escape(id)}"
                            aria-label="Select ${escape(id)}"
                            ${checked ? 'checked' : ''}>

                    </td>

                `;

            }

            this.columns.forEach(column => {

                const content = column.render

                    ? column.render(
                        row[column.key],
                        row
                    )

                    : escape(row[column.key]);

                html += `<td>${content}</td>`;

            });

            return html + '</tr>';

        }).join('');

    }


    /* =====================================
       LOADING STATE
    ====================================== */

    renderLoading() {

        const body = this.query('[data-table-body]');

        const cells = Array.from(

            { length: this.getColumnCount() },

            () => `

                <td>

                    <div class="datatable-skeleton
                                w-24"></div>

                </td>

            `

        ).join('');

        body.innerHTML = Array.from(

            { length: Math.min(this.state.pageSize, 5) },

            () => `<tr aria-hidden="true">${cells}</tr>`

        ).join('');

    }


    /* =====================================
       EMPTY STATE
    ====================================== */

    renderEmpty() {

        this.query('[data-table-body]').innerHTML = `

            <tr>

                <td colspan="${this.getColumnCount()}">

                    <div class="datatable-empty">

                        <i data-lucide="search-x"
                           class="size-12
                                  text-content-muted"></i>

                        <p class="font-semibold
                                  text-content">

                            No records found

                        </p>

                        <p class="text-sm
                                  text-content-muted">

                            Try changing your
                            search or filters.

                        </p>

                        <button
                            type="button"
                            data-table-reset
                            class="datatable-button">

                            Reset Filters

                        </button>

                    </div>

                </td>

            </tr>

        `;

    }


    /* =====================================
       ERROR STATE
    ====================================== */

    renderError() {

        this.query('[data-table-body]').innerHTML = `

            <tr>

                <td colspan="${this.getColumnCount()}">

                    <div class="datatable-empty">

                        <i data-lucide="circle-alert"
                           class="size-12
                                  text-red-500"></i>

                        <p class="font-semibold
                                  text-content">

                            Unable to load data

                        </p>

                        <p class="text-sm
                                  text-content-muted">

                            Please try again.

                        </p>

                        <button
                            type="button"
                            data-table-retry
                            class="datatable-button">

                            Retry

                        </button>

                    </div>

                </td>

            </tr>

        `;

    }


    /* =====================================
       PAGINATION BUTTONS
    ====================================== */

    getPageNumbers(pageCount) {

        const current = this.state.page;

        if (pageCount <= 7) {

            return Array.from(

                { length: pageCount },

                (_, index) => index + 1

            );

        }

        const numbers = new Set([1, pageCount]);

        for (
            let page = Math.max(2, current - 1);
            page <= Math.min(pageCount - 1, current + 1);
            page++
        ) {

            numbers.add(page);

        }

        const sorted = [...numbers].sort(
            (a, b) => a - b
        );

        const result = [];

        sorted.forEach((page, index) => {

            if (
                index > 0 &&
                page - sorted[index - 1] > 1
            ) {

                result.push('...');

            }

            result.push(page);

        });

        return result;

    }


    renderPagination(pagination) {

        const container = this.query(
            '[data-table-pagination]'
        );

        const info = this.query('[data-table-info]');

        if (this.loading || this.error) {

            container.innerHTML = '';

            info.textContent = this.loading

                ? 'Loading records...'

                : 'Unable to load records.';

            return;

        }

        info.textContent =

            `Showing ${pagination.start}–` +

            `${pagination.end} of ` +

            `${pagination.total} entries`;

        const current = this.state.page;

        const pageCount = pagination.pageCount;

        let html = `

            <button
                type="button"
                data-table-page="${current - 1}"
                class="pagination-button"
                aria-label="Previous page"
                ${current === 1 ? 'disabled' : ''}>

                <i data-lucide="chevron-left"
                   class="size-4"></i>

            </button>

        `;

        this.getPageNumbers(pageCount).forEach(page => {

            if (page === '...') {

                html += `

                    <span class="px-2
                                 text-content-muted">

                        ...

                    </span>

                `;

                return;

            }

            html += `

                <button
                    type="button"
                    data-table-page="${page}"
                    aria-label="Page ${page}"
                    class="pagination-button
                           ${page === current
                               ? 'is-active'
                               : ''}"
                    ${page === current
                        ? 'aria-current="page"'
                        : ''}>

                    ${page}

                </button>

            `;

        });

        html += `

            <button
                type="button"
                data-table-page="${current + 1}"
                class="pagination-button"
                aria-label="Next page"
                ${current === pageCount
                    ? 'disabled'
                    : ''}>

                <i data-lucide="chevron-right"
                   class="size-4"></i>

            </button>

        `;

        container.innerHTML = html;

    }


    /* =====================================
       ROW SELECTION
    ====================================== */

    updateSelection() {

        const pagination = this.getPagination();

        const checkbox = this.query(
            '[data-table-select-all]'
        );

        if (checkbox) {

            const selectedOnPage =
                pagination.rows.filter(

                    row => this.selected.has(
                        this.getId(row)
                    )

                ).length;

            checkbox.checked =

                pagination.rows.length > 0 &&

                selectedOnPage ===
                    pagination.rows.length;

            checkbox.indeterminate =

                selectedOnPage > 0 &&

                selectedOnPage <
                    pagination.rows.length;

            checkbox.disabled =

                this.loading ||

                Boolean(this.error) ||

                pagination.rows.length === 0;

        }

        const bulk = this.query('[data-table-bulk]');

        const count = this.query(
            '[data-table-selected-count]'
        );

        if (bulk) {

            bulk.hidden =

                this.selected.size === 0 ||

                this.loading ||

                Boolean(this.error);

        }

        if (count) {

            count.textContent =
                `${this.selected.size} selected`;

        }

        this.root.querySelectorAll(
            '[data-table-select-row]'
        ).forEach(input => {

            const checked = this.selected.has(
                input.dataset.tableSelectRow
            );

            input.checked = checked;

            input.closest('tr')?.classList.toggle(
                'is-selected',
                checked
            );

        });

    }


    selectRow(id, checked) {

        if (checked) {

            this.selected.add(id);

        } else {

            this.selected.delete(id);

        }

        this.updateSelection();

    }


    selectCurrentPage(checked) {

        this.getPagination().rows.forEach(row => {

            const id = this.getId(row);

            if (checked) {

                this.selected.add(id);

            } else {

                this.selected.delete(id);

            }

        });

        this.updateSelection();

    }


    clearSelection() {

        this.selected.clear();

        this.updateSelection();

    }


    getSelectedRows() {

        return this.data.filter(

            row => this.selected.has(
                this.getId(row)
            )

        );

    }


    /* =====================================
       RESET FILTERS
    ====================================== */

    reset() {

        clearTimeout(this.searchTimer);

        this.state.search = '';

        this.state.filters = {};

        this.state.page = 1;

        this.state.sortKey =
            this.config.defaultSort?.key || null;

        this.state.sortDirection =
            this.config.defaultSort?.direction || 'asc';

        const search = this.query(
            '[data-table-search]'
        );

        if (search) search.value = '';

        this.root.querySelectorAll(
            '[data-table-filter]'
        ).forEach(input => {

            input.value = '';

        });

        this.selected.clear();

        this.render();

    }


    /* =====================================
       CSV EXPORT
    ====================================== */

    escapeCSV(value) {

        let text = String(value ?? '');

        // Mitigate spreadsheet formula injection.

        if (/^[\s]*[=+\-@]|^[\t\r\n]/.test(text)) {

            text = "'" + text;

        }

        return '"' +

            text.replace(/"/g, '""') +

            '"';

    }


    exportCSV() {

        if (this.loading || this.error) return;

        const columns = this.columns.filter(

            column => column.exportable !== false

        );

        const rows = this.getSortedData();

        const header = columns.map(column =>

            this.escapeCSV(column.label)

        ).join(',');

        const body = rows.map(row => {

            return columns.map(column => {

                return this.escapeCSV(
                    row[column.key]
                );

            }).join(',');

        });

        const csv = '\uFEFF' +

            [header, ...body].join('\r\n');

        const blob = new Blob(

            [csv],

            { type: 'text/csv;charset=utf-8;' }

        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');

        link.href = url;

        link.download =

            this.config.exportFilename ||

            'data-export.csv';

        document.body.appendChild(link);

        link.click();

        link.remove();

        setTimeout(() => {

            URL.revokeObjectURL(url);

        }, 1000);

        this.announce(
            `${rows.length} records exported.`
        );

    }


    /* =====================================
       ROW ACTIONS
    ====================================== */

    closeActionMenus(restoreFocus = false) {

        this.root.querySelectorAll(
            '[data-row-menu-toggle]'
        ).forEach(button => {

            const menu = button.parentElement
                .querySelector('[data-row-menu]');

            if (!menu) return;

            if (!menu.hidden && restoreFocus) {

                button.focus();

            }

            menu.hidden = true;

            button.setAttribute(
                'aria-expanded',
                'false'
            );

        });

    }


    toggleActionMenu(button) {

        const menu = button.parentElement
            .querySelector('[data-row-menu]');

        if (!menu) return;

        const wasOpen = !menu.hidden;

        this.closeActionMenus();

        menu.hidden = wasOpen;

        button.setAttribute(
            'aria-expanded',
            String(!wasOpen)
        );

        if (!wasOpen) {

            menu.querySelector('button')?.focus();

        }

    }


    /* =====================================
       MAIN RENDER
    ====================================== */

    render() {

        const pagination = this.getPagination();

        this.root.setAttribute(

            'aria-busy',

            String(this.loading)

        );

        this.renderHead();

        this.renderBody(pagination);

        this.renderPagination(pagination);

        this.updateSelection();

        const exportButton = this.query(
            '[data-table-export]'
        );

        if (exportButton) {

            exportButton.disabled =

                this.loading ||

                Boolean(this.error) ||

                pagination.total === 0;

        }

        this.refreshIcons();

    }


    /* =====================================
       EVENT HANDLING
    ====================================== */

    bindEvents() {

        const signal = this.events.signal;

        this.root.addEventListener('input', event => {

            const input = event.target.closest(
                '[data-table-search]'
            );

            if (!input) return;

            clearTimeout(this.searchTimer);

            this.searchTimer = setTimeout(() => {

                this.state.search = input.value;

                this.state.page = 1;

                this.render();

            }, 250);

        }, { signal });


        this.root.addEventListener('change', event => {

            const target = event.target;

            if (target.matches('[data-table-filter]')) {

                this.state.filters[
                    target.dataset.tableFilter
                ] = target.value;

                this.state.page = 1;

                this.render();

            }

            if (
                target.matches('[data-table-page-size]')
            ) {

                const size = Number(target.value);

                if (![5, 10, 25, 50].includes(size)) {
                    return;
                }

                this.state.pageSize = size;

                this.state.page = 1;

                this.render();

            }

            if (
                target.matches('[data-table-select-all]')
            ) {

                this.selectCurrentPage(target.checked);

            }

            if (
                target.matches('[data-table-select-row]')
            ) {

                this.selectRow(

                    target.dataset.tableSelectRow,

                    target.checked

                );

            }

        }, { signal });


        this.root.addEventListener('click', event => {

            const button = event.target.closest('button');

            if (!button || button.disabled) return;

            if (button.matches('[data-table-sort]')) {

                const key = button.dataset.tableSort;

                if (this.state.sortKey === key) {

                    this.state.sortDirection =

                        this.state.sortDirection === 'asc'

                            ? 'desc'

                            : 'asc';

                } else {

                    this.state.sortKey = key;

                    this.state.sortDirection = 'asc';

                }

                this.state.page = 1;

                this.render();

                [...this.root.querySelectorAll(
                    '[data-table-sort]'
                )].find(element =>

                    element.dataset.tableSort === key

                )?.focus();

            }

            else if (
                button.matches('[data-table-page]')
            ) {

                this.setPage(
                    Number(button.dataset.tablePage)
                );

                this.query(
                    '[aria-current="page"]'
                )?.focus();

            }

            else if (
                button.matches('[data-table-reset]')
            ) {

                this.reset();

                this.query('[data-table-search]')?.focus();

            }

            else if (
                button.matches('[data-table-export]')
            ) {

                this.exportCSV();

            }

            else if (
                button.matches('[data-table-retry]')
            ) {

                this.load();

            }

            else if (
                button.matches(
                    '[data-table-clear-selection]'
                )
            ) {

                this.clearSelection();

                this.query(
                    '[data-table-select-all]'
                )?.focus();

            }

            else if (
                button.matches('[data-bulk-action]')
            ) {

                this.config.onBulkAction?.(

                    button.dataset.bulkAction,

                    this.getSelectedRows(),

                    this

                );

            }

            else if (
                button.matches('[data-row-menu-toggle]')
            ) {

                this.toggleActionMenu(button);

            }

            else if (
                button.matches('[data-row-action]')
            ) {

                const id = button.dataset.rowId;

                const row = this.data.find(

                    item => this.getId(item) === id

                );

                this.closeActionMenus(true);

                if (row) {

                    this.config.onRowAction?.(

                        button.dataset.rowAction,

                        row,

                        this

                    );

                }

            }

        }, { signal });


        document.addEventListener('click', event => {

            if (!event.target.closest(
                '[data-row-action-wrapper]'
            )) {

                this.closeActionMenus();

            }

        }, { signal });


        document.addEventListener('keydown', event => {

            if (event.key === 'Escape') {

                this.closeActionMenus(true);

            }

        }, { signal });

    }


    /* =====================================
       INITIALIZATION
    ====================================== */

    init() {

        if (this.initialized) return this;

        this.initialized = true;

        const pageSize = this.query(
            '[data-table-page-size]'
        );

        if (pageSize) {

            pageSize.value = String(
                this.state.pageSize
            );

        }

        this.bindEvents();

        this.load();

        return this;

    }


    /* =====================================
       CLEANUP
    ====================================== */

    destroy() {

        this.requestId++;

        clearTimeout(this.searchTimer);

        this.events.abort();

        this.events = new AbortController();

        this.selected.clear();

        this.initialized = false;

        this.loading = false;

        this.root.setAttribute('aria-busy', 'false');

    }

}
