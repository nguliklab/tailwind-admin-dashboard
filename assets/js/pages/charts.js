'use strict';

/* Chart gallery only. Dashboard ChartManager remains unchanged. */
const ChartsPage = {
    charts: new Map(),
    initialized: false,

    theme() {
        const dark = document.documentElement.classList.contains('dark');
        return {
            text: dark ? '#cbd5e1' : '#475569',
            grid: dark ? '#334155' : '#e2e8f0',
            background: dark ? '#0f172a' : '#ffffff'
        };
    },

    applyTheme(chart) {
        const theme = this.theme();
        const options = chart.options;
        options.color = theme.text;
        options.font = {family: 'Inter, system-ui, sans-serif'};
        options.plugins.legend.labels.color = theme.text;
        for (const scale of Object.values(options.scales || {})) {
            if (scale.ticks) scale.ticks.color = theme.text;
            if (scale.grid) scale.grid.color = theme.grid;
            if (scale.title) scale.title.color = theme.text;
            if (scale.pointLabels) scale.pointLabels.color = theme.text;
            if (scale.angleLines) scale.angleLines.color = theme.grid;
        }
    },

    codeFor(id, configuration) {
        // Self-contained HTML snippet; assumes the local Chart.js script was loaded first.
        return '<div style="position: relative; height: 300px;">\n' +
            '  <canvas id="example-' + id + '"></canvas>\n</div>\n' +
            '<script>\nnew Chart(document.getElementById("example-' + id + '"), ' +
            JSON.stringify(configuration, null, 2) + ');\n</script>';
    },

    render(id, card, randomized = false) {
        const config = ChartExamples.make(id, randomized);
        const code = this.codeFor(id, config);
        card.querySelector('[data-chart-code]').value = code;
        this.charts.get(id)?.destroy();

        // Disable entrance animation in the gallery to keep 24 canvases lightweight.
        config.options.animation = false;
        const chart = new Chart(card.querySelector('canvas'), config);
        this.charts.set(id, chart);
        this.applyTheme(chart);
        chart.update('none');
    },

    async copy(card) {
        const field = card.querySelector('[data-chart-code]');
        const details = card.querySelector('details');
        details.open = true;
        try {
            if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
            await navigator.clipboard.writeText(field.value);
            this.report(card, 'Code copied.');
        } catch {
            field.focus();
            field.select();
            this.report(card, 'Code selected. Press Ctrl+C or Command+C to copy.');
        }
    },

    download(id, card) {
        const chart = this.charts.get(id);
        if (!chart) return;
        // Opaque PNG background preserves readable text in dark and light themes.
        const canvas = document.createElement('canvas');
        canvas.width = chart.canvas.width;
        canvas.height = chart.canvas.height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = this.theme().background;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(chart.canvas, 0, 0);
        const a = document.createElement('a');
        a.download = id + '.png';
        a.href = canvas.toDataURL('image/png');
        a.click();
        this.report(card, 'PNG download requested.');
    },

    report(card, message) {
        card.querySelector('[data-chart-status]').textContent = message;
    },

    init() {
        const root = document.getElementById('charts-gallery');
        if (!root || this.initialized) return;
        this.initialized = true;
        const error = document.getElementById('charts-error');
        if (typeof Chart === 'undefined' || typeof ChartExamples === 'undefined') {
            error.hidden = false;
            error.textContent = 'Chart.js or chart-examples.js could not be loaded. Check the local script paths.';
            return;
        }
        for (const card of root.querySelectorAll('[data-chart-id]')) {
            try {
                this.render(card.dataset.chartId, card);
                card.querySelectorAll('[data-chart-action]').forEach(button => {button.disabled = false;});
            } catch (err) {
                console.error('Chart gallery:', card.dataset.chartId, err);
                this.report(card, 'Could not render this chart. Check the console.');
            }
        }
        root.addEventListener('click', async event => {
            const button = event.target.closest('[data-chart-action]');
            if (!button || button.disabled) return;
            const card = button.closest('[data-chart-id]');
            const id = card.dataset.chartId;
            try {
                switch (button.dataset.chartAction) {
                    case 'randomize': this.render(id,card,true); this.report(card,'Sample data randomized.'); break;
                    case 'reset': this.render(id,card); this.report(card,'Original data restored.'); break;
                    case 'copy': await this.copy(card); break;
                    case 'download': this.download(id,card); break;
                }
            } catch (err) {
                console.error('Chart gallery action:', err);
                this.report(card,'Action failed. Check the console.');
            }
        });
        // Follow existing theme changes, including changes from appearance settings.
        let previous = this.theme().background;
        const observer = new MutationObserver(() => {
            const current = this.theme().background;
            if (current === previous) return;
            previous = current;
            for (const chart of this.charts.values()) {
                this.applyTheme(chart);
                chart.update('none');
            }
        });
        observer.observe(document.documentElement, {attributes:true,attributeFilter:['class','data-theme']});
    }
};
