'use strict';

/* Page-specific date filters, using the shared table pipeline and CSV export. */
class TransactionsTable extends DataTableManager {

    getDateRange() {
        return {
            start: this.query('[data-transaction-start]')?.value || '',
            end: this.query('[data-transaction-end]')?.value || ''
        };
    }

    getFilteredData() {
        const { start, end } = this.getDateRange();

        if (start && end && start > end) return [];

        return super.getFilteredData().filter(row =>
            (!start || row.date >= start) &&
            (!end || row.date <= end)
        );
    }

    updateDateValidation() {
        const { start, end } = this.getDateRange();
        const invalid = Boolean(start && end && start > end);
        const message = this.query('[data-transaction-date-error]');
        if (message) message.hidden = !invalid;
        this.query('[data-transaction-end]')?.setAttribute('aria-invalid', String(invalid));
    }

    bindEvents() {
        super.bindEvents();

        this.root.addEventListener('change', event => {
            if (!event.target.matches('[data-transaction-start], [data-transaction-end]')) return;

            this.state.page = 1;
            this.updateDateValidation();
            this.render();
        }, { signal: this.events.signal });
    }

    reset() {
        for (const selector of ['[data-transaction-start]', '[data-transaction-end]']) {
            const input = this.query(selector);
            if (input) input.value = '';
        }
        this.updateDateValidation();
        super.reset();
    }
}

const TransactionsPage = {
    table: null,

    currency: 'USD',
    locale: 'en-US',

    statusStyles: {
        completed: ['Completed', 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'],
        pending: ['Pending', 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'],
        failed: ['Failed', 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'],
        refunded: ['Refunded', 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'],
        cancelled: ['Cancelled', 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300']
    },

    escape(value) {
        return DataTableManager.escapeHTML(value);
    },

    formatAmount(value) {
        return new Intl.NumberFormat(this.locale, {
            style: 'currency',
            currency: this.currency
        }).format(value);
    },

    formatDate(value) {
        const date = new Date(value + 'T00:00:00');
        return Number.isNaN(date.getTime()) ? String(value ?? '') :
            new Intl.DateTimeFormat('en-GB', {
                day: '2-digit', month: 'short', year: 'numeric'
            }).format(date);
    },

    getStatus(status) {
        return Object.hasOwn(this.statusStyles, status) ? this.statusStyles[status] :
            ['Unknown', 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'];
    },

    renderStatus(status) {
        const [label, classes] = this.getStatus(status);
        return `<span class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${classes}">
            <span class="size-1.5 rounded-full bg-current" aria-hidden="true"></span>${this.escape(label)}
        </span>`;
    },

    updateStatistics(rows) {
        const completed = rows.filter(row => row.status === 'completed');
        const stats = {
            total: rows.length,
            completed: completed.length,
            pending: rows.filter(row => row.status === 'pending').length,
            revenue: this.formatAmount(completed.reduce((sum, row) => sum + row.amount, 0))
        };

        for (const [key, value] of Object.entries(stats)) {
            const element = document.querySelector(`[data-transaction-stat="${key}"]`);
            if (element) element.textContent = value;
        }
    },

    showDetails(row) {
        const dialog = document.getElementById('transaction-details-modal');
        if (!dialog) return;

        const values = {
            id: row.id,
            customer: row.customer,
            email: row.email,
            date: this.formatDate(row.date),
            description: row.description,
            paymentMethod: row.paymentMethod,
            amount: this.formatAmount(row.amount),
            status: this.getStatus(row.status)[0]
        };

        for (const [key, value] of Object.entries(values)) {
            const element = dialog.querySelector(`[data-transaction-detail="${key}"]`);
            if (element) element.textContent = value;
        }

        ModalManager.open(dialog);
    },

    init() {
        if (this.table || !document.getElementById('transactions-datatable')) return;

        this.table = new TransactionsTable({
            selector: '#transactions-datatable',
            rowKey: 'id',
            selectable: false,
            pageSize: 10,
            exportFilename: 'transactions-export.csv',
            defaultSort: { key: 'date', direction: 'desc' },

            columns: [
                { key: 'id', label: 'Transaction ID', searchable: true, sortable: true,
                    render: value => `<span class="font-semibold whitespace-nowrap text-content">${this.escape(value)}</span>` },
                { key: 'customer', label: 'Customer', searchable: true, sortable: true },
                { key: 'email', label: 'Email', searchable: true, sortable: true },
                { key: 'date', label: 'Date', searchable: true, sortable: true,
                    render: value => `<span class="whitespace-nowrap">${this.escape(this.formatDate(value))}</span>` },
                { key: 'description', label: 'Description', searchable: true, sortable: true },
                { key: 'paymentMethod', label: 'Payment Method', searchable: true, sortable: true },
                { key: 'amount', label: `Amount (${this.currency})`, sortable: true,
                    render: value => `<span class="font-semibold whitespace-nowrap text-content">${this.escape(this.formatAmount(value))}</span>` },
                { key: 'status', label: 'Status', searchable: true, sortable: true,
                    render: value => this.renderStatus(value) },
                { key: 'actions', label: 'Actions', exportable: false,
                    render: (value, row) => `<button type="button" class="table-action-button" data-row-action="view" data-row-id="${this.escape(row.id)}" aria-label="View transaction ${this.escape(row.id)}" title="View details"><i data-lucide="eye" class="size-4"></i></button>` }
            ],

            dataSource: async () => window.TransactionsData.map(row => ({ ...row })),

            onDataChange: rows => this.updateStatistics(rows),

            onRowAction: (action, row) => {
                if (action === 'view') this.showDetails(row);
            }
        });

        this.table.init();
    }
};
