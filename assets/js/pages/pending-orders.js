'use strict';

/* Page-specific date filters, using the shared table pipeline and CSV export. */
class PendingOrdersTable extends DataTableManager {

    getDateRange() {
        return {
            start: this.query('[data-order-start]')?.value || '',
            end: this.query('[data-order-end]')?.value || ''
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
        const message = this.query('[data-order-date-error]');
        if (message) message.hidden = !invalid;
        this.query('[data-order-end]')?.setAttribute('aria-invalid', String(invalid));
    }

    bindEvents() {
        super.bindEvents();

        this.root.addEventListener('change', event => {
            if (!event.target.matches('[data-order-start], [data-order-end]')) return;

            this.state.page = 1;
            this.updateDateValidation();
            this.render();
        }, { signal: this.events.signal });
    }

    reset() {
        for (const selector of ['[data-order-start]', '[data-order-end]']) {
            const input = this.query(selector);
            if (input) input.value = '';
        }
        this.updateDateValidation();
        super.reset();
    }
}

const PendingOrdersPage = {
    table: null,

    currency: 'USD',
    locale: 'en-US',

    statusStyles: {
        paid: ['Paid', 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'],
        unpaid: ['Unpaid', 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300']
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
        const completed = rows.filter(row => row.paymentStatus === 'paid');
        const stats = {
            total: rows.length,
            completed: completed.length,
            pending: rows.filter(row => row.paymentStatus === 'unpaid').length,
            revenue: this.formatAmount(rows.reduce((sum, row) => sum + row.amount, 0))
        };

        for (const [key, value] of Object.entries(stats)) {
            const element = document.querySelector(`[data-order-stat="${key}"]`);
            if (element) element.textContent = value;
        }
    },

    showDetails(row) {
        const dialog = document.getElementById('order-details-modal');
        if (!dialog) return;

        const values = {
            id: row.id,
            customer: row.customer,
            email: row.email,
            date: this.formatDate(row.date),
            description: row.description,
            paymentMethod: row.paymentMethod,
            amount: this.formatAmount(row.amount),
            status: this.getStatus(row.paymentStatus)[0]
        };

        for (const [key, value] of Object.entries(values)) {
            const element = dialog.querySelector(`[data-order-detail="${key}"]`);
            if (element) element.textContent = value;
        }

        ModalManager.open(dialog);
    },

    async changeOrder(action, row) {
        if (action === 'confirm' && row.paymentStatus !== 'paid') return;
        const accepted = await ModalManager.confirm({
            title: action === 'confirm' ? 'Confirm order?' : 'Cancel order?',
            message: `Update ${row.id} in this demo only? No payment or refund will be processed.`,
            confirmText: action === 'confirm' ? 'Confirm' : 'Cancel order',
            variant: action === 'confirm' ? 'primary' : 'danger'
        });
        if (!accepted) return;
        const original = window.OrdersData.find(item => item.id === row.id);
        if (!original || original.status !== 'pending') return;
        original.status = action === 'confirm' ? 'processing' : 'cancelled';
        this.table.setData(window.OrdersData.filter(item => item.status === 'pending'));
    },

    init() {
        if (this.table || !document.getElementById('orders-datatable')) return;

        this.table = new PendingOrdersTable({
            selector: '#orders-datatable',
            rowKey: 'id',
            selectable: false,
            pageSize: 10,
            exportFilename: 'orders-export.csv',
            defaultSort: { key: 'date', direction: 'desc' },

            columns: [
                { key: 'id', label: 'Order ID', searchable: true, sortable: true,
                    render: value => `<span class="font-semibold whitespace-nowrap text-content">${this.escape(value)}</span>` },
                { key: 'customer', label: 'Customer', searchable: true, sortable: true },
                { key: 'email', label: 'Email', searchable: true, sortable: true },
                { key: 'date', label: 'Date', searchable: true, sortable: true,
                    render: value => `<span class="whitespace-nowrap">${this.escape(this.formatDate(value))}</span>` },
                { key: 'description', label: 'Description', searchable: true, sortable: true },
                { key: 'paymentMethod', label: 'Payment Method', searchable: true, sortable: true },
                { key: 'amount', label: `Amount (${this.currency})`, sortable: true,
                    render: value => `<span class="font-semibold whitespace-nowrap text-content">${this.escape(this.formatAmount(value))}</span>` },
                { key: 'paymentStatus', label: 'Payment Status', searchable: true, sortable: true,
                    render: value => this.renderStatus(value) },
                { key: 'actions', label: 'Actions', exportable: false,
                    render: (value, row) => `<button type="button" class="table-action-button" data-row-action="view" data-row-id="${this.escape(row.id)}" aria-label="View order ${this.escape(row.id)}" title="View details"><i data-lucide="eye" class="size-4"></i></button>
                    ${row.paymentStatus === 'paid' ? `<button type="button" class="table-action-button" data-row-action="confirm" data-row-id="${this.escape(row.id)}" title="Confirm order" aria-label="Confirm order ${this.escape(row.id)}"><i data-lucide="check" class="size-4"></i></button>` : ''}
                    <button type="button" class="table-action-button" data-row-action="cancel" data-row-id="${this.escape(row.id)}" title="Cancel order" aria-label="Cancel order ${this.escape(row.id)}"><i data-lucide="x" class="size-4"></i></button>` }
            ],

            dataSource: async () => window.OrdersData.filter(row => row.status === 'pending').map(row => ({ ...row })),

            onDataChange: rows => this.updateStatistics(rows),

            onRowAction: (action, row) => {
                if (action === 'view') this.showDetails(row);
                else if (action === 'confirm' || action === 'cancel') this.changeOrder(action, row);
            }
        });

        this.table.init();
    }
};
