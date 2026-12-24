
'use strict';

/* =========================================
   DASHBOARD DEMO DATA
========================================= */

const DashboardData = {

    week: {

        comparison: 'vs previous week',

        revenue: {
            current: 12450000,
            previous: 11000000,
            history: [
                1200000, 1600000, 1400000,
                1800000, 1750000, 2200000,
                2500000
            ]
        },

        users: {
            current: 184,
            previous: 168,
            history: [18, 24, 20, 32, 26, 29, 35]
        },

        orders: {
            current: 328,
            previous: 294,
            history: [35, 42, 38, 50, 45, 55, 63]
        },

        pending: {
            current: 12,
            previous: 15,
            history: [19, 17, 20, 16, 14, 13, 12]
        },

        target: 15000000

    },


    month: {

        comparison: 'vs previous month',

        revenue: {
            current: 48250000,
            previous: 42888889,
            history: [
                2500000, 4000000, 3200000,
                5000000, 4300000, 6500000,
                5800000, 8000000, 7500000,
                9500000
            ]
        },

        users: {
            current: 2845,
            previous: 2629,
            history: [
                200, 280, 420, 300, 520,
                580, 500, 750, 820, 950
            ]
        },

        orders: {
            current: 1284,
            previous: 1103,
            history: [
                25, 35, 30, 45, 55,
                45, 72, 65, 82, 90
            ]
        },

        pending: {
            current: 36,
            previous: 38,
            history: [
                85, 78, 90, 62, 70,
                58, 45, 50, 40, 36
            ]
        },

        target: 62000000

    },


    year: {

        comparison: 'vs previous year',

        revenue: {
            current: 582500000,
            previous: 485000000,
            history: [
                32000000, 35000000, 38000000,
                41000000, 43000000, 40000000,
                48000000, 52000000, 55000000,
                58000000, 62000000, 78500000
            ]
        },

        users: {
            current: 12580,
            previous: 10250,
            history: [
                550, 680, 750, 820, 900,
                960, 1020, 1100, 1150,
                1350, 1500, 1800
            ]
        },

        orders: {
            current: 15408,
            previous: 12800,
            history: [
                750, 850, 920, 1050, 1100,
                1200, 1280, 1350, 1420,
                1550, 1700, 1850
            ]
        },

        pending: {
            current: 128,
            previous: 145,
            history: [
                190, 175, 182, 160, 168,
                150, 155, 145, 138,
                140, 132, 128
            ]
        },

        target: 720000000

    },


    /* Empty State Demo */

    empty: null

};
