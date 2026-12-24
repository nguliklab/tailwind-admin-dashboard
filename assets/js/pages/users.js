
'use strict';

/* =========================================
   USER MANAGEMENT PAGE
========================================= */

const UsersPage = {

    table: null,


    /* =====================================
       FORMATTERS
    ====================================== */

    escape(value) {

        return DataTableManager.escapeHTML(value);

    },


    getInitials(name) {

        return String(name)

            .trim()

            .split(/\s+/)

            .slice(0, 2)

            .map(word => word[0] || '')

            .join('')

            .toUpperCase();

    },


    formatDate(value) {

        const date = new Date(
            value + 'T00:00:00'
        );

        if (Number.isNaN(date.getTime())) {

            return this.escape(value);

        }

        return new Intl.DateTimeFormat(

            'en-GB',

            {

                day: '2-digit',

                month: 'short',

                year: 'numeric'

            }

        ).format(date);

    },


    /* =====================================
       USER CELL
    ====================================== */

    renderUser(value, row) {

        return `

            <div class="table-user">

                <div
                    class="table-avatar"
                    aria-hidden="true">

                    ${this.escape(
                        this.getInitials(row.name)
                    )}

                </div>

                <div>

                    <p class="table-user-name">

                        ${this.escape(row.name)}

                    </p>

                    <p class="table-user-email">

                        ${this.escape(row.email)}

                    </p>

                </div>

            </div>

        `;

    },


    /* =====================================
       STATUS CELL
    ====================================== */

    renderStatus(status) {

        const styles = {

            Active: 'table-status-active',

            Inactive: 'table-status-inactive',

            Pending: 'table-status-pending'

        };

        const style = styles[status] ||

            'table-status-inactive';

        return `

            <span class="table-status ${style}">

                <span
                    class="size-1.5 rounded-full
                           bg-current"
                    aria-hidden="true">
                </span>

                ${this.escape(status)}

            </span>

        `;

    },


    /* =====================================
       ACTION CELL
    ====================================== */

    renderActions(value, row) {

        const id = this.escape(row.id);

        return `

            <div data-row-action-wrapper>

                <details class="relative">

                    <summary
                        class="table-action-button
                               list-none
                               [&::-webkit-details-marker]:hidden"
                        aria-label="Actions for ${this.escape(row.name)}">

                        <i data-lucide="ellipsis"
                           class="size-5"></i>

                    </summary>

                    <div class="mt-2 space-y-1
                                rounded-lg border
                                border-line bg-surface
                                p-1">

                        <button
                            type="button"
                            data-row-action="view"
                            data-row-id="${id}"
                            class="table-action-item">

                            View Details

                        </button>

                        <button
                            type="button"
                            data-row-action="activate"
                            data-row-id="${id}"
                            class="table-action-item">

                            Activate

                        </button>

                        <button
                            type="button"
                            data-row-action="deactivate"
                            data-row-id="${id}"
                            class="table-action-item">

                            Deactivate

                        </button>

                    </div>

                </details>

            </div>

        `;

    },


    /* =====================================
       UPDATE USER STATISTICS
    ====================================== */

    updateStatistics(rows) {

        const statistics = {

            total: rows.length,

            active: rows.filter(
                row => row.status === 'Active'
            ).length,

            inactive: rows.filter(
                row => row.status === 'Inactive'
            ).length,

            pending: rows.filter(
                row => row.status === 'Pending'
            ).length

        };

        Object.entries(statistics).forEach(

            ([key, value]) => {

                const element = document.querySelector(

                    `[data-user-stat="${key}"]`

                );

                if (element) {

                    element.textContent =

                        value.toLocaleString('id-ID');

                }

            }

        );

    },


    /* =====================================
       DEMO FEEDBACK
    ====================================== */

    showFeedback(message) {

        const element = document.getElementById(
            'users-feedback'
        );

        if (!element) return;

        element.textContent = message;

        element.hidden = false;

    },


    /* =====================================
       UPDATE USER STATUS
    ====================================== */

    updateStatus(rows, status, table) {

        if (!rows.length) return;

        const ids = new Set(
            rows.map(row => row.id)
        );

        const updated = table.data.map(row => {

            if (!ids.has(row.id)) {

                return row;

            }

            return {

                ...row,

                status

            };

        });

        table.selected.clear();

        table.setData(updated);

        table.announce(

            `${rows.length} user(s) updated.`

        );

        this.showFeedback(

            `${rows.length} user(s) updated ` +

            `to ${status}. Demo only.`

        );

        table.query('[data-table-search]')?.focus();

    },


    /* =====================================
       INDIVIDUAL ACTIONS
    ====================================== */

    handleRowAction(action, row, table) {

        switch (action) {

            case 'view':

                this.showFeedback(

                    `${row.name} | ` +

                    `${row.email} | ` +

                    `${row.role} | ` +

                    `${row.status}`

                );

                break;

            case 'activate':

                this.updateStatus(
                    [row],
                    'Active',
                    table
                );

                break;

            case 'deactivate':

                this.updateStatus(
                    [row],
                    'Inactive',
                    table
                );

                break;

        }

    },


    /* =====================================
       BULK ACTIONS
    ====================================== */

    handleBulkAction(action, rows, table) {

        if (action === 'activate') {

            this.updateStatus(

                rows,

                'Active',

                table

            );

        }

        if (action === 'deactivate') {

            this.updateStatus(

                rows,

                'Inactive',

                table

            );

        }

    },


    /* =====================================
       INITIALIZATION
    ====================================== */

    init() {

        if (this.table) return;

        if (!document.getElementById(
            'users-datatable'
        )) return;

        this.table = new DataTableManager({

            selector: '#users-datatable',

            rowKey: 'id',

            selectable: true,

            pageSize: 10,

            exportFilename: 'users-export.csv',

            defaultSort: {

                key: 'id',

                direction: 'asc'

            },


            columns: [

                {

                    key: 'id',

                    label: 'ID',

                    searchable: true,

                    sortable: true

                },

                {

                    key: 'name',

                    label: 'User',

                    searchable: true,

                    sortable: true,

                    render: (value, row) =>

                        this.renderUser(value, row)

                },

                {

                    key: 'email',

                    label: 'Email',

                    searchable: true,

                    sortable: true

                },

                {

                    key: 'role',

                    label: 'Role',

                    searchable: true,

                    sortable: true

                },

                {

                    key: 'status',

                    label: 'Status',

                    searchable: true,

                    sortable: true,

                    render: value =>

                        this.renderStatus(value)

                },

                {

                    key: 'joined',

                    label: 'Joined Date',

                    sortable: true,

                    render: value =>

                        this.formatDate(value)

                },

                {

                    key: 'actions',

                    label: 'Actions',

                    exportable: false,

                    sortable: false,

                    render: (value, row) =>

                        this.renderActions(value, row)

                }

            ],


            dataSource: async () => {

                // Simulate a network request.

                await new Promise(resolve =>

                    setTimeout(resolve, 400)

                );

                return UsersData.map(
                    row => ({ ...row })
                );

            },


            onDataChange: rows => {

                this.updateStatistics(rows);

            },


            onRowAction: (action, row, table) => {

                this.handleRowAction(
                    action,
                    row,
                    table
                );

            },


            onBulkAction: (action, rows, table) => {

                this.handleBulkAction(
                    action,
                    rows,
                    table
                );

            }

        });

        this.table.init();

    }

    

};


