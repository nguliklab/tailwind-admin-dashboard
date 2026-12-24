
'use strict';

/* =========================================
   CHART DEMO DATA
========================================= */

const ChartData = {

    week: {

        labels: [
            'Mon', 'Tue', 'Wed',
            'Thu', 'Fri', 'Sat', 'Sun'
        ],

        revenue: {

            current: [
                1200000, 1600000, 1400000,
                1800000, 1750000, 2200000,
                2500000
            ],

            previous: [
                1000000, 1400000, 1200000,
                1500000, 1600000, 2000000,
                2300000
            ]

        },

        orders: {

            completed: 248,
            processing: 48,
            pending: 12,
            cancelled: 20

        },

        users: {

            new: [18, 24, 20, 32, 26, 29, 35],

            returning: [
                12, 16, 14, 20, 18, 22, 24
            ]

        }

    },


    month: {

        labels: [
            'Week 1',
            'Week 2',
            'Week 3',
            'Week 4'
        ],

        revenue: {

            current: [
                9250000,
                11000000,
                12000000,
                16000000
            ],

            previous: [
                8000000,
                10000000,
                11000000,
                13888889
            ]

        },

        orders: {

            completed: 950,
            processing: 234,
            pending: 36,
            cancelled: 64

        },

        users: {

            new: [
                520, 650, 775, 900
            ],

            returning: [
                340, 420, 510, 620
            ]

        }

    },


    year: {

        labels: [
            'Jan', 'Feb', 'Mar',
            'Apr', 'May', 'Jun',
            'Jul', 'Aug', 'Sep',
            'Oct', 'Nov', 'Dec'
        ],

        revenue: {

            current: [
                32000000, 35000000,
                38000000, 41000000,
                43000000, 40000000,
                48000000, 52000000,
                55000000, 58000000,
                62000000, 78500000
            ],

            previous: [
                25000000, 30000000,
                32000000, 35000000,
                36000000, 38000000,
                40000000, 42000000,
                45000000, 48000000,
                54000000, 60000000
            ]

        },

        orders: {

            completed: 12000,
            processing: 2510,
            pending: 128,
            cancelled: 770

        },

        users: {

            new: [
                550, 680, 750, 820,
                900, 960, 1020, 1100,
                1150, 1350, 1500, 1800
            ],

            returning: [
                350, 420, 480, 530,
                580, 620, 690, 720,
                780, 850, 950, 1100
            ]

        }

    }

};

Object.keys(ChartData).forEach(period => {

    const chart = ChartData[period];

    const dashboard = DashboardData[period];

    ['current', 'previous'].forEach(key => {

        const values = chart.revenue[key];

        const total = values.reduce(
            (sum, value) => sum + value,
            0
        );

        const target = dashboard.revenue[key];

        if (total <= 0) return;

        const normalized = values.map(value =>
            Math.round(value / total * target)
        );

        const difference = target -
            normalized.reduce(
                (sum, value) => sum + value,
                0
            );

        normalized[normalized.length - 1] += difference;

        chart.revenue[key] = normalized;

    });

});