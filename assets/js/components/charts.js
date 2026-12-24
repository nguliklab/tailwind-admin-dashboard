
'use strict';

/* =========================================
   CHART MANAGER
========================================= */

const ChartManager = {

    container: null,

    loadingContainer: null,

    observer: null,

    currentPeriod: 'month',

    isLoading: false,

    initialized: false,

    charts: {

        revenue: null,

        orders: null,

        users: null

    },


    /* =====================================
       COLOR CONFIGURATION
    ====================================== */

    colors: {

        primary: '#2563eb',

        success: '#16a34a',

        warning: '#f59e0b',

        danger: '#ef4444',

        previous: '#94a3b8'

    },


    /* =====================================
       THEME CONFIGURATION
    ====================================== */

    getTheme() {

        const styles = getComputedStyle(
            document.documentElement
        );

        const getColor = (name, fallback) => {

            return styles
                .getPropertyValue(name)
                .trim() || fallback;

        };

        const isDark = document.documentElement
            .classList.contains('dark');

        return {

            isDark,

            text: getColor(
                '--app-text',
                '#0f172a'
            ),

            muted: getColor(
                '--app-text-muted',
                '#64748b'
            ),

            border: getColor(
                '--app-border',
                '#e2e8f0'
            ),

            surface: getColor(
                '--app-surface',
                '#ffffff'
            ),

            primary: isDark
                ? '#60a5fa'
                : '#2563eb',

            secondary: isDark
                ? '#475569'
                : '#bfdbfe'

        };

    },


    /* =====================================
       FORMATTERS
    ====================================== */

    formatNumber(value) {

        return new Intl.NumberFormat(
            'id-ID'
        ).format(value);

    },

    formatCurrency(value) {

        return new Intl.NumberFormat(
            'id-ID',
            {
                style: 'currency',
                currency: 'IDR',
                maximumFractionDigits: 0
            }
        ).format(value);

    },

    formatCompactCurrency(value) {

        const number = Number(value);

        if (Math.abs(number) >= 1000000000) {

            return 'Rp ' +
                (number / 1000000000)
                    .toLocaleString('id-ID', {
                        maximumFractionDigits: 1
                    }) + ' M';

        }

        if (Math.abs(number) >= 1000000) {

            return 'Rp ' +
                (number / 1000000)
                    .toLocaleString('id-ID', {
                        maximumFractionDigits: 1
                    }) + ' jt';

        }

        if (Math.abs(number) >= 1000) {

            return 'Rp ' +
                (number / 1000)
                    .toLocaleString('id-ID', {
                        maximumFractionDigits: 1
                    }) + ' rb';

        }

        return this.formatCurrency(number);

    },


    /* =====================================
       SHARED OPTIONS
    ====================================== */

    getBaseOptions() {

        const theme = this.getTheme();

        const reduceMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        return {

            responsive: true,

            maintainAspectRatio: false,

            animation: reduceMotion
                ? false
                : { duration: 400 },

            interaction: {

                mode: 'index',

                intersect: false

            },

            plugins: {

                legend: {

                    position: 'bottom',

                    labels: {

                        color: theme.muted,

                        usePointStyle: true,

                        pointStyle: 'circle',

                        padding: 20,

                        font: {

                            family: 'Inter, sans-serif',

                            size: 12

                        }

                    }

                },

                tooltip: {

                    backgroundColor: theme.surface,

                    titleColor: theme.text,

                    bodyColor: theme.text,

                    borderColor: theme.border,

                    borderWidth: 1,

                    padding: 12,

                    cornerRadius: 8,

                    displayColors: true,

                    titleFont: {

                        family: 'Inter, sans-serif',

                        weight: '600'

                    },

                    bodyFont: {

                        family: 'Inter, sans-serif'

                    }

                }

            }

        };

    },


    /* =====================================
       CARTESIAN AXES
    ====================================== */

    getScales(isCurrency = false) {

        const theme = this.getTheme();

        return {

            x: {

                grid: {

                    display: false

                },

                border: {

                    display: false

                },

                ticks: {

                    color: theme.muted,

                    maxRotation: 0,

                    autoSkip: true,

                    font: {

                        family: 'Inter, sans-serif',

                        size: 11

                    }

                }

            },

            y: {

                beginAtZero: true,

                border: {

                    display: false

                },

                grid: {

                    color: theme.border

                },

                ticks: {

                    color: theme.muted,

                    padding: 10,

                    maxTicksLimit: 6,

                    font: {

                        family: 'Inter, sans-serif',

                        size: 11

                    },

                    callback: value => {

                        return isCurrency

                            ? this.formatCompactCurrency(value)

                            : this.formatNumber(value);

                    }

                }

            }

        };

    },


    /* =====================================
       REVENUE CHART
    ====================================== */

    createRevenueChart(data) {

        const canvas = document.getElementById(
            'revenue-chart'
        );

        if (!canvas) return;

        const theme = this.getTheme();

        const options = this.getBaseOptions();

        options.scales = this.getScales(true);

        options.plugins.tooltip.callbacks = {

            label: context => {

                return context.dataset.label +
                    ': ' +
                    this.formatCurrency(
                        context.parsed.y
                    );

            }

        };

        this.charts.revenue = new Chart(canvas, {

            type: 'line',

            data: {

                labels: data.labels,

                datasets: [

                    {

                        label: 'Current Period',

                        data: data.revenue.current,

                        borderColor: theme.primary,

                        backgroundColor:
                            'rgba(59, 130, 246, 0.10)',

                        fill: true,

                        tension: 0.35,

                        borderWidth: 2.5,

                        pointRadius: 0,

                        pointHoverRadius: 5,

                        pointHoverBorderWidth: 2,

                        pointBackgroundColor:
                            theme.primary,

                        pointHoverBorderColor:
                            theme.surface

                    },

                    {

                        label: 'Previous Period',

                        data: data.revenue.previous,

                        borderColor: this.colors.previous,

                        backgroundColor:
                            this.colors.previous,

                        borderDash: [6, 5],

                        borderWidth: 2,

                        tension: 0.35,

                        pointRadius: 0,

                        pointHoverRadius: 4,

                        fill: false

                    }

                ]

            },

            options

        });

    },


    /* =====================================
       DOUGHNUT CENTER PLUGIN
    ====================================== */

    getDoughnutCenterPlugin() {

        const manager = this;

        return {

            id: 'doughnutCenter',

            afterDraw(chart) {

                const { ctx, chartArea } = chart;

                if (!chartArea) return;

                const theme = manager.getTheme();

                const total = chart.data.datasets[0]
                    .data.reduce(
                        (sum, value) => sum + value,
                        0
                    );

                const x = (
                    chartArea.left +
                    chartArea.right
                ) / 2;

                const y = (
                    chartArea.top +
                    chartArea.bottom
                ) / 2;

                ctx.save();

                ctx.textAlign = 'center';

                ctx.textBaseline = 'middle';

                ctx.fillStyle = theme.text;

                ctx.font = '700 26px Inter, sans-serif';

                ctx.fillText(
                    manager.formatNumber(total),
                    x,
                    y - 8
                );

                ctx.fillStyle = theme.muted;

                ctx.font = '12px Inter, sans-serif';

                ctx.fillText(
                    'Total Orders',
                    x,
                    y + 16
                );

                ctx.restore();

            }

        };

    },


    /* =====================================
       ORDER STATUS CHART
    ====================================== */

    createOrderChart(data) {

        const canvas = document.getElementById(
            'order-status-chart'
        );

        if (!canvas) return;

        const theme = this.getTheme();

        const labels = [

            'Completed',

            'Processing',

            'Pending',

            'Cancelled'

        ];

        const values = [

            data.orders.completed,

            data.orders.processing,

            data.orders.pending,

            data.orders.cancelled

        ];

        const colors = [

            this.colors.success,

            this.colors.primary,

            this.colors.warning,

            this.colors.danger

        ];

        const options = this.getBaseOptions();

        options.cutout = '76%';

        options.interaction = {

            mode: 'nearest',

            intersect: true

        };

        options.plugins.legend.display = false;

        options.plugins.tooltip.callbacks = {

            label: context => {

                const total = context.dataset.data
                    .reduce(
                        (sum, value) => sum + value,
                        0
                    );

                const value = context.parsed;

                const percentage = total > 0

                    ? (value / total * 100).toFixed(1)

                    : '0.0';

                return context.label +
                    ': ' +
                    this.formatNumber(value) +
                    ' (' + percentage + '%)';

            }

        };

        this.charts.orders = new Chart(canvas, {

            type: 'doughnut',

            data: {

                labels,

                datasets: [

                    {

                        data: values,

                        backgroundColor: colors,

                        borderColor: theme.surface,

                        borderWidth: 3,

                        hoverOffset: 5,

                        borderRadius: 3

                    }

                ]

            },

            options,

            plugins: [

                this.getDoughnutCenterPlugin()

            ]

        });

        this.renderOrderLegend(
            labels,
            values,
            colors
        );

    },


    /* =====================================
       CUSTOM ORDER LEGEND
    ====================================== */

    renderOrderLegend(labels, values, colors) {

        const container = document.getElementById(
            'order-status-legend'
        );

        if (!container) return;

        const total = values.reduce(
            (sum, value) => sum + value,
            0
        );

        container.replaceChildren();

        labels.forEach((label, index) => {

            const percentage = total > 0

                ? values[index] / total * 100

                : 0;

            const item = document.createElement('div');

            item.className = 'chart-legend-item';

            const labelContainer =
                document.createElement('span');

            labelContainer.className =
                'chart-legend-label';

            const dot = document.createElement('span');

            dot.className = 'chart-legend-dot';

            dot.style.backgroundColor = colors[index];

            dot.setAttribute('aria-hidden', 'true');

            const text = document.createElement('span');

            text.textContent = label;

            labelContainer.append(dot, text);

            const value = document.createElement('span');

            value.className = 'chart-legend-value';

            value.textContent =

                this.formatNumber(values[index]) +

                ' (' + percentage.toFixed(1) + '%)';

            item.append(labelContainer, value);

            container.appendChild(item);

        });

    },


    /* =====================================
       USER GROWTH CHART
    ====================================== */

    createUserChart(data) {

        const canvas = document.getElementById(
            'user-growth-chart'
        );

        if (!canvas) return;

        const theme = this.getTheme();

        const options = this.getBaseOptions();

        options.scales = this.getScales(false);

        options.scales.y.ticks.precision = 0;

        options.plugins.tooltip.callbacks = {

            label: context => {

                return context.dataset.label +
                    ': ' +
                    this.formatNumber(
                        context.parsed.y
                    );

            }

        };

        this.charts.users = new Chart(canvas, {

            type: 'bar',

            data: {

                labels: data.labels,

                datasets: [

                    {

                        label: 'New Users',

                        data: data.users.new,

                        backgroundColor: theme.primary,

                        borderRadius: 5,

                        borderSkipped: false,

                        maxBarThickness: 28

                    },

                    {

                        label: 'Returning Users',

                        data: data.users.returning,

                        backgroundColor: theme.secondary,

                        borderRadius: 5,

                        borderSkipped: false,

                        maxBarThickness: 28

                    }

                ]

            },

            options

        });

    },


    /* =====================================
       ACCESSIBLE DATA SUMMARIES
    ====================================== */

    renderSummaries(data) {

        const sum = values => values.reduce(
            (total, value) => total + value,
            0
        );

        const revenueSummary =
            document.getElementById(
                'revenue-chart-summary'
            );

        const userSummary =
            document.getElementById(
                'user-chart-summary'
            );

        if (revenueSummary) {

            revenueSummary.textContent =

                'Current period: ' +

                this.formatCurrency(
                    sum(data.revenue.current)
                ) +

                ' | Previous period: ' +

                this.formatCurrency(
                    sum(data.revenue.previous)
                );

        }

        if (userSummary) {

            userSummary.textContent =

                'New users: ' +

                this.formatNumber(
                    sum(data.users.new)
                ) +

                ' | Returning users: ' +

                this.formatNumber(
                    sum(data.users.returning)
                );

        }

    },


    /* =====================================
       CHART LIFECYCLE
    ====================================== */

    destroyAll() {

        Object.keys(this.charts).forEach(key => {

            if (this.charts[key]) {

                this.charts[key].destroy();

                this.charts[key] = null;

            }

        });

    },


    /* =====================================
       LOADING STATE
    ====================================== */

    showLoading() {

        if (!this.initialized) return;

        this.isLoading = true;

        this.destroyAll();

        this.container.hidden = true;

        if (this.loadingContainer) {

            this.loadingContainer.hidden = false;

        }

    },


    /* =====================================
       EMPTY STATE
    ====================================== */

    hide() {

        if (!this.initialized) return;

        this.isLoading = false;

        this.destroyAll();

        this.container.hidden = true;

        if (this.loadingContainer) {

            this.loadingContainer.hidden = true;

        }

    },


    /* =====================================
       RENDER ALL CHARTS
    ====================================== */

    render(period = this.currentPeriod) {

        if (!this.initialized) return;

        this.currentPeriod = period;

        this.isLoading = false;

        const data = ChartData[period];

        if (!data) {

            this.hide();

            return;

        }

        this.destroyAll();

        if (this.loadingContainer) {

            this.loadingContainer.hidden = true;

        }

        this.container.hidden = false;

        try {

            this.createRevenueChart(data);

            this.createOrderChart(data);

            this.createUserChart(data);

            this.renderSummaries(data);

        } catch (error) {

            console.error(
                'Chart rendering failed:',
                error
            );

            this.hide();

        }

    },


    /* =====================================
       DARK MODE UPDATE
    ====================================== */

    updateTheme() {

        if (
            !this.initialized ||
            this.isLoading ||
            this.container.hidden
        ) {

            return;

        }

        const theme = this.getTheme();

        Object.values(this.charts)
            .filter(Boolean)
            .forEach(chart => {

                chart.options.plugins.legend
                    .labels.color = theme.muted;

                Object.assign(

                    chart.options.plugins.tooltip,

                    {

                        backgroundColor: theme.surface,

                        titleColor: theme.text,

                        bodyColor: theme.text,

                        borderColor: theme.border

                    }

                );

                if (chart.options.scales?.x) {

                    chart.options.scales.x
                        .ticks.color = theme.muted;

                }

                if (chart.options.scales?.y) {

                    chart.options.scales.y
                        .ticks.color = theme.muted;

                    chart.options.scales.y
                        .grid.color = theme.border;

                }

            });

        if (this.charts.revenue) {

            const dataset = this.charts.revenue
                .data.datasets[0];

            dataset.borderColor = theme.primary;

            dataset.pointBackgroundColor =
                theme.primary;

            dataset.pointHoverBorderColor =
                theme.surface;

        }

        if (this.charts.orders) {

            this.charts.orders.data.datasets[0]
                .borderColor = theme.surface;

        }

        if (this.charts.users) {

            this.charts.users.data.datasets[0]
                .backgroundColor = theme.primary;

            this.charts.users.data.datasets[1]
                .backgroundColor = theme.secondary;

        }

        Object.values(this.charts)
            .filter(Boolean)
            .forEach(chart => chart.update('none'));

    },


    /* =====================================
       OBSERVE THEME CHANGES
    ====================================== */

    observeTheme() {

        this.observer = new MutationObserver(() => {

            this.updateTheme();

        });

        this.observer.observe(

            document.documentElement,

            {

                attributes: true,

                attributeFilter: ['class']

            }

        );

    },


    /* =====================================
       CLEANUP
    ====================================== */

    destroy() {

        this.destroyAll();

        this.observer?.disconnect();

        this.observer = null;

        this.initialized = false;

    },


    /* =====================================
       INITIALIZATION
    ====================================== */

    init() {

        if (this.initialized) return;

        this.container = document.getElementById(
            'dashboard-charts'
        );

        this.loadingContainer =
            document.getElementById(
                'dashboard-charts-loading'
            );

        if (!this.container) return;

        if (typeof Chart === 'undefined') {

            console.error(
                'Chart.js library is not available.'
            );

            return;

        }

        if (typeof ChartData === 'undefined') {

            console.error(
                'Chart data source is not available.'
            );

            return;

        }

        this.initialized = true;

        this.observeTheme();

    }

};
