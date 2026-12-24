
'use strict';

/* =========================================
   DASHBOARD MANAGER
========================================= */

const DashboardManager = {

    statistics: null,

    secondary: null,

    revenueTarget: null,

    periodSelect: null,

    widgets: null,

    status: null,

    currentPeriod: 'month',

    requestId: 0,


    /* =====================================
       METRIC CONFIGURATION
    ====================================== */

    metrics: [

        {
            key: 'revenue',
            label: 'Total Revenue',
            icon: 'wallet',
            variant: 'primary',
            color: '#2563eb',
            format: 'currency',
            higherIsBetter: true
        },

        {
            key: 'users',
            label: 'Total Users',
            icon: 'users',
            variant: 'success',
            color: '#16a34a',
            format: 'number',
            higherIsBetter: true
        },

        {
            key: 'orders',
            label: 'Total Orders',
            icon: 'shopping-cart',
            variant: 'purple',
            color: '#9333ea',
            format: 'number',
            higherIsBetter: true
        },

        {
            key: 'pending',
            label: 'Pending Orders',
            icon: 'clock',
            variant: 'warning',
            color: '#d97706',
            format: 'number',
            higherIsBetter: false
        }

    ],


    /* =====================================
       NUMBER FORMATTING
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

    formatValue(value, format) {

        return format === 'currency'
            ? this.formatCurrency(value)
            : this.formatNumber(value);

    },


    /* =====================================
       TREND CALCULATION
    ====================================== */

    calculateTrend(current, previous, higherIsBetter) {

        if (
            !Number.isFinite(current) ||
            !Number.isFinite(previous) ||
            previous === 0
        ) {

            return {
                label: 'N/A',
                icon: 'minus',
                variant: 'neutral'
            };

        }

        const change = (
            (current - previous) / previous
        ) * 100;

        if (change === 0) {

            return {
                label: '0.0%',
                icon: 'minus',
                variant: 'neutral'
            };

        }

        const isPositive = higherIsBetter
            ? change > 0
            : change < 0;

        return {

            label:
                `${change > 0 ? '+' : ''}` +
                `${change.toFixed(1)}%`,

            icon: change > 0
                ? 'trending-up'
                : 'trending-down',

            variant: isPositive
                ? 'positive'
                : 'negative'

        };

    },


    /* =====================================
       SVG SPARKLINE
    ====================================== */

    createSparkline(values, color) {

        if (
            !Array.isArray(values) ||
            values.length < 2 ||
            !values.every(Number.isFinite)
        ) {
            return '';
        }

        const width = 240;

        const height = 48;

        const padding = 3;

        const min = Math.min(...values);

        const max = Math.max(...values);

        const range = max - min;

        const points = values.map((value, index) => {

            const x = padding +
                (
                    index / (values.length - 1)
                ) * (width - padding * 2);

            const y = range === 0
                ? height / 2
                : height - padding -
                    (
                        (value - min) / range
                    ) * (height - padding * 2);

            return [
                x.toFixed(2),
                y.toFixed(2)
            ];

        });

        const linePoints = points.map(
            point => point.join(',')
        ).join(' ');

        const areaPath = [

            `M ${points[0][0]} ${height}`,

            ...points.map(
                point => `L ${point[0]} ${point[1]}`
            ),

            `L ${points.at(-1)[0]} ${height}`,

            'Z'

        ].join(' ');

        return `
            <svg
                viewBox="0 0 ${width} ${height}"
                preserveAspectRatio="none"
                class="h-full w-full"
                aria-hidden="true">

                <path
                    d="${areaPath}"
                    fill="${color}"
                    fill-opacity="0.08">
                </path>

                <polyline
                    points="${linePoints}"
                    fill="none"
                    stroke="${color}"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    vector-effect="non-scaling-stroke">
                </polyline>

            </svg>
        `;

    },


    /* =====================================
       STATISTIC CARD
    ====================================== */

    createStatCard(config, data, comparison) {

        const value = this.formatValue(
            data.current,
            config.format
        );

        const trend = this.calculateTrend(
            data.current,
            data.previous,
            config.higherIsBetter
        );

        const sparkline = this.createSparkline(
            data.history,
            config.color
        );

        return `
            <article class="stat-card">

                <div class="stat-header">

                    <h2 class="stat-label">
                        ${config.label}
                    </h2>

                    <div class="stat-icon
                                stat-icon-${config.variant}">

                        <i
                            data-lucide="${config.icon}"
                            class="size-5"
                            aria-hidden="true">
                        </i>

                    </div>

                </div>


                <p class="stat-value">
                    ${value}
                </p>


                <div class="stat-sparkline">

                    ${sparkline}

                </div>


                <div class="stat-footer">

                    <span class="stat-trend
                                 stat-trend-${trend.variant}">

                        <i
                            data-lucide="${trend.icon}"
                            class="size-4"
                            aria-hidden="true">
                        </i>

                        ${trend.label}

                    </span>

                    <span class="stat-comparison">
                        ${comparison}
                    </span>

                </div>

            </article>
        `;

    },


    /* =====================================
       RENDER STATISTICS
    ====================================== */

    renderStatistics(data) {

        this.statistics.innerHTML = this.metrics

            .map(config => {

                const metricData = data[config.key];

                if (!metricData) {
                    return '';
                }

                return this.createStatCard(
                    config,
                    metricData,
                    data.comparison
                );

            })

            .join('');

    },


    /* =====================================
       REVENUE TARGET
    ====================================== */

    renderRevenueTarget(data) {

        const current = data.revenue.current;

        const target = data.target;

        if (!Number.isFinite(target) || target <= 0) {

            this.revenueTarget.textContent =
                'Revenue target has not been configured.';

            return;

        }

        const percentage =
            (current / target) * 100;

        const progress = Math.min(
            Math.max(percentage, 0),
            100
        );

        const remaining = Math.max(
            target - current,
            0
        );

        this.revenueTarget.innerHTML = `

            <div class="mb-4 flex flex-wrap
                        items-end justify-between gap-2">

                <div>

                    <p class="text-xs
                              text-content-muted">

                        Current Revenue

                    </p>

                    <p class="mt-1 text-2xl
                              font-bold tabular-nums">

                        ${this.formatCurrency(current)}

                    </p>

                </div>

                <span class="text-lg font-semibold
                             text-primary-600
                             dark:text-primary-400">

                    ${percentage.toFixed(1)}%

                </span>

            </div>


            <div
                class="progress-track"
                role="progressbar"
                aria-label="Revenue target progress"
                aria-valuemin="0"
                aria-valuemax="100"
                aria-valuenow="${progress.toFixed(1)}"
                aria-valuetext="${percentage.toFixed(1)}% of target">

                <div
                    class="progress-fill"
                    style="width: ${progress}%">

                </div>

            </div>


            <div class="mt-4 flex flex-wrap
                        justify-between gap-4">

                <div>

                    <p class="text-xs text-content-muted">
                        Target
                    </p>

                    <p class="mt-1 text-sm font-semibold">

                        ${this.formatCurrency(target)}

                    </p>

                </div>

                <div class="text-right">

                    <p class="text-xs text-content-muted">
                        Remaining
                    </p>

                    <p class="mt-1 text-sm font-semibold">

                        ${this.formatCurrency(remaining)}

                    </p>

                </div>

            </div>


            <div class="mt-5 rounded-lg bg-app
                        p-3 text-xs text-content-secondary">

                ${
                    percentage >= 100
                        ? 'Revenue target achieved.'
                        : 'Keep going! You are making progress toward your target.'
                }

            </div>

        `;

    },


    /* =====================================
       SKELETON LOADING
    ====================================== */

    renderLoading() {

        this.widgets.setAttribute(
            'aria-busy',
            'true'
        );

        this.status.textContent =
            'Loading dashboard statistics.';

        this.secondary.hidden = true;

        this.statistics.innerHTML = Array.from(

            { length: this.metrics.length },

            () => `

                <article
                    class="stat-card"
                    aria-hidden="true">

                    <div class="flex items-center
                                justify-between gap-3">

                        <div class="skeleton
                                    h-4 w-28">
                        </div>

                        <div class="skeleton
                                    size-11 rounded-xl">
                        </div>

                    </div>

                    <div class="skeleton
                                mt-4 h-8 w-3/4">
                    </div>

                    <div class="skeleton
                                mt-5 h-12 w-full">
                    </div>

                    <div class="skeleton
                                mt-4 h-3 w-2/3">
                    </div>

                </article>

            `

        ).join('');

        if (typeof ChartManager !== 'undefined') {

            ChartManager.showLoading();

        }
    },


    /* =====================================
       EMPTY STATE
    ====================================== */

    renderEmpty() {

        this.secondary.hidden = true;

        this.statistics.innerHTML = `

            <section class="widget-card col-span-full">

                <div class="empty-state">

                    <div class="empty-state-icon">

                        <i
                            data-lucide="chart-no-axes-column"
                            class="size-8">
                        </i>

                    </div>

                    <h2 class="empty-state-title">

                        No data available

                    </h2>

                    <p class="empty-state-description">

                        There are no statistics for
                        the selected reporting period.

                    </p>

                </div>

            </section>

        `;

        this.status.textContent =
            'No dashboard data available.';

        this.refreshIcons();

    },


    /* =====================================
       ERROR STATE
    ====================================== */

    renderError() {

        this.secondary.hidden = true;

        this.statistics.innerHTML = `

            <section class="widget-card col-span-full">

                <div class="empty-state">

                    <div class="empty-state-icon">

                        <i
                            data-lucide="triangle-alert"
                            class="size-8 text-danger">
                        </i>

                    </div>

                    <h2 class="empty-state-title">

                        Unable to load dashboard

                    </h2>

                    <p class="empty-state-description">

                        Please use the refresh button
                        to try again.

                    </p>

                </div>

            </section>

        `;

        this.status.textContent =
            'Unable to load dashboard statistics.';

        this.refreshIcons();

        if (typeof ChartManager !== 'undefined') {

            ChartManager.hide();

        }

    },


    /* =====================================
       DATA PROVIDER
    ====================================== */

    async getData(period) {

        // Simulate an asynchronous request.

        await new Promise(resolve => {

            setTimeout(resolve, 400);

        });

        return DashboardData[period] ?? null;

    },


    
    /* =========================================
    LOAD DASHBOARD
    ========================================= */

    async load(period = this.currentPeriod) {

        this.currentPeriod = period;

        const requestId = ++this.requestId;

        this.renderLoading();

        try {

            const data = await this.getData(period);

            if (requestId !== this.requestId) {

                return;

            }

            if (!data) {

                this.renderEmpty();

                return;

            }


            /* Render Statistic Cards */

            this.renderStatistics(data);


            /* Render Revenue Target */

            this.renderRevenueTarget(data);


            /* Render Dashboard Charts */

            if (typeof ChartManager !== 'undefined') {

                ChartManager.render(period);

            }


            /* Show Secondary Widgets */

            this.secondary.hidden = false;


            /* Update Accessibility Status */

            this.status.textContent =
                'Dashboard statistics updated.';


            /* Refresh Lucide Icons */

            this.refreshIcons();

        } catch (error) {

            if (requestId !== this.requestId) {

                return;

            }

            console.error(
                'Dashboard loading failed:',
                error
            );

            this.renderError();

        } finally {

            if (requestId === this.requestId) {

                this.widgets.setAttribute(
                    'aria-busy',
                    'false'
                );

            }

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

        this.periodSelect.addEventListener(
            'change',
            event => {

                this.load(event.target.value);

            }
        );

        document.querySelectorAll(
            '[data-dashboard-refresh]'
        ).forEach(button => {

            button.addEventListener('click', () => {

                this.load(this.currentPeriod);

            });

        });

    },


    /* =====================================
       INITIALIZATION
    ====================================== */

    init() {

        this.statistics = document.getElementById(
            'dashboard-statistics'
        );

        this.secondary = document.getElementById(
            'dashboard-secondary'
        );

        this.revenueTarget = document.getElementById(
            'revenue-target'
        );

        this.periodSelect = document.getElementById(
            'dashboard-period'
        );

        this.widgets = document.getElementById(
            'dashboard-widgets'
        );

        this.status = document.getElementById(
            'dashboard-status'
        );

        if (
            !this.statistics ||
            !this.secondary ||
            !this.revenueTarget ||
            !this.periodSelect ||
            !this.widgets ||
            !this.status
        ) {
            return;
        }

        this.bindEvents();

        this.load(this.periodSelect.value);

    }

};

