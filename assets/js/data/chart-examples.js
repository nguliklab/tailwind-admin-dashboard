'use strict';

/* Each example is a standalone Chart.js configuration.
   All demo numbers are local. No API or backend is required. */
const ChartExamples = (() => {
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#06b6d4'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const categories = ['Laptop', 'Phone', 'Tablet', 'Monitor', 'Accessories'];
    const clone = value => JSON.parse(JSON.stringify(value));
    const rgba = (hex, opacity = '33') => hex + opacity;
    const entries = [];

    function add(id, title, group, description, config, randomize = null) {
        entries.push({ id, title, group, description, config, randomize });
    }

    const line = (label, data, color = colors[0], extra = {}) => ({
        label, data, borderColor: color, backgroundColor: rgba(color),
        borderWidth: 2, tension: 0.35, pointRadius: 3, ...extra
    });
    const bar = (label, data, color = colors[0], extra = {}) => ({
        label, data, backgroundColor: rgba(color, 'cc'), borderColor: color,
        borderWidth: 1, borderRadius: 4, ...extra
    });
    const config = (type, labels, datasets, options = {}) => ({
        type, data: { labels, datasets },
        options: { responsive: true, maintainAspectRatio: false, ...options }
    });
    const stacked = { scales: { x: { stacked: true }, y: { stacked: true, beginAtZero: true } } };
    const sales = [32, 51, 44, 72, 61, 86];
    const online = [18, 30, 23, 36, 29, 42];
    const retail = [14, 21, 18, 24, 32, 39];
    const ring = (type, values, labels, options = {}) => config(type, labels, [{
        label: 'Share', data: values, backgroundColor: colors.slice(0, values.length),
        borderWidth: 1
    }], options);
    const random = n => Math.max(0, Math.round(n * (0.65 + Math.random() * 0.7)));
    const values = [35, 25, 20, 12, 8];

    add('line', 'Basic Line Chart', 'line', 'Monthly trends in a single series.',
        config('line', months, [line('Sales', sales)], { scales: { y: { beginAtZero: true } } }));
    add('multi-line', 'Multi-Series Line', 'line', 'Compare two trends across the same period.',
        config('line', months, [line('Online', online), line('Retail', retail, colors[1])]));
    add('stepped-line', 'Stepped Line', 'line', 'Values that change in discrete steps.',
        config('line', months, [line('Inventory', [25, 25, 42, 42, 63, 50], colors[3], { stepped: true, tension: 0 })]));
    add('area', 'Area Chart', 'line', 'A filled line emphasizes volume over time.',
        config('line', months, [line('Visitors', sales, colors[0], { fill: 'origin' })], { scales: { y: { beginAtZero: true } } }));
    add('stacked-area', 'Stacked Area', 'line', 'Show cumulative contributions from two series.',
        config('line', months, [line('Online', online, colors[0], { fill: 'origin' }),
            line('Retail', retail, colors[1], { fill: '-1' })], stacked));
    add('sparkline', 'Sparkline', 'line', 'Compact trend for a metric card.',
        config('line', months, [line('Visits', sales, colors[1], { pointRadius: 0, fill: 'origin' })],
            { plugins: { legend: { display: false } }, scales: { x: { display: false }, y: { display: false } } }));

    add('bar', 'Vertical Bar Chart', 'bar', 'Compare category totals.',
        config('bar', months, [bar('Orders', sales)], { scales: { y: { beginAtZero: true } } }));
    add('horizontal-bar', 'Horizontal Bar Chart', 'bar', 'Compare categories with longer labels.',
        config('bar', categories, [bar('Units', [80, 65, 48, 35, 23])], { indexAxis: 'y', scales: { x: { beginAtZero: true } } }));
    add('grouped-bar', 'Grouped Bar Chart', 'bar', 'Compare related series side by side.',
        config('bar', months, [bar('Online', online), bar('Retail', retail, colors[1])], { scales: { y: { beginAtZero: true } } }));
    add('stacked-bar', 'Stacked Bar Chart', 'bar', 'Compare the composition of category totals.',
        config('bar', months, [bar('Online', online), bar('Retail', retail, colors[1])], stacked));
    add('horizontal-stacked', 'Horizontal Stacked Bar', 'bar', 'Stack components on a horizontal axis.',
        config('bar', categories, [bar('In stock', [50, 30, 40, 20, 30]), bar('Reserved', [15, 25, 10, 18, 10], colors[2])],
            { indexAxis: 'y', scales: { x: { stacked: true, beginAtZero: true }, y: { stacked: true } } }));
    add('floating-bar', 'Floating Bar Chart', 'bar', 'Display a minimum-to-maximum range.',
        config('bar', months, [bar('Temperature range', [[12, 24], [15, 28], [14, 30], [18, 32], [20, 34], [17, 29]], colors[3])]),
        c => { c.data.datasets[0].data = c.data.datasets[0].data.map(([a,b]) => [random(a), random(a) + (b-a)]).map(([a,b]) => [Math.min(a,b),Math.max(a,b)]); });

    function percentConfig(a, b) {
        const p = a.map((v,i) => Math.round(v / (v+b[i] || 1) * 100));
        return config('bar', months, [bar('Online %', p), bar('Retail %', p.map(v => 100-v), colors[1])],
            { scales: { x: { stacked: true }, y: { stacked: true, min: 0, max: 100, title: { display: true, text: 'Percent' } } } });
    }
    add('percent-bar', '100% Stacked Bar', 'bar', 'Each category is normalized to 100%.',
        percentConfig(online, retail), c => { c.data = percentConfig(online.map(random), retail.map(random)).data; });

    const samples = [11,15,17,22,23,24,27,28,29,31,32,33,34,35,36,38,40,41,43,45,48,53,55,58,64,67,75,84,91];
    function histogram(raw) {
        const counts = Array(5).fill(0);
        for (const v of raw) counts[Math.min(4, Math.floor(v/20))]++;
        return config('bar', ['0–19','20–39','40–59','60–79','80–99'],
            [bar('Frequency', counts, colors[5], { categoryPercentage: 1, barPercentage: 1, borderRadius: 0 })],
            { scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } });
    }
    add('histogram', 'Histogram', 'bar', 'Count observations in equal-width bins.',
        histogram(samples), c => { c.data = histogram(samples.map(v => Math.min(99,random(v)))).data; });

    function waterfall(changes) {
        let running = 0;
        const ranges = changes.map(delta => {
            const start = running;
            running += delta;
            return [Math.min(start, running), Math.max(start, running)];
        });
        ranges.push([Math.min(0,running),Math.max(0,running)]);
        const fill = [...changes.map(v => v >= 0 ? colors[1] : colors[4]), colors[0]];
        return config('bar', ['Opening', 'Sales', 'Returns', 'Costs', 'Closing'],
            [bar('Balance range', ranges, colors[0], { backgroundColor: fill, borderColor: fill })],
            { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } });
    }
    const changes = [50, 55, -15, -30];
    add('waterfall', 'Waterfall Chart', 'bar', 'Floating bars show increases, decreases and the final balance.',
        waterfall(changes), c => { c.data = waterfall(changes.map(v => Math.sign(v)*random(Math.abs(v)))).data; });

    add('pie', 'Pie Chart', 'circular', 'Part-to-whole distribution.',
        ring('pie', values, ['Direct', 'Search', 'Social', 'Referral', 'Other']));
    add('doughnut', 'Doughnut Chart', 'circular', 'A ring with a clear central space.',
        ring('doughnut', values, ['Direct', 'Search', 'Social', 'Referral', 'Other'], { cutout: '64%' }));
    add('polar', 'Polar Area Chart', 'circular', 'Compare magnitudes by radial distance.',
        ring('polarArea', [30, 65, 45, 50, 25], ['A','B','C','D','E']));
    add('gauge', 'Gauge / Half Doughnut', 'circular', 'A half-ring displaying progress towards a target.',
        ring('doughnut', [72, 28], ['Achieved', 'Remaining'], { cutout: '75%', rotation: -90, circumference: 180 }),
        c => { const p = Math.floor(30 + Math.random()*65); c.data.datasets[0].data = [p,100-p]; });

    add('radar', 'Radar Chart', 'advanced', 'Compare performance across multiple indicators.',
        config('radar', ['Speed','Quality','Service','Value','Reliability','Design'],
            [line('Product A', [80,65,90,70,88,75]), line('Product B', [60,85,70,90,68,83], colors[1])],
            { scales: { r: { beginAtZero: true, max: 100 } } }));
    add('scatter', 'Scatter Chart', 'advanced', 'Relationship between two numerical variables.',
        config('scatter', [], [{label:'Observations', data: [{x:5,y:12},{x:10,y:15},{x:14,y:30},{x:22,y:24},{x:28,y:42},{x:38,y:55},{x:45,y:53}],
            backgroundColor: colors[0], pointRadius: 5}], { scales: { x: { type: 'linear', title: { display: true, text: 'Input' } }, y: { title: { display: true, text: 'Output' } } } }));
    add('bubble', 'Bubble Chart', 'advanced', 'Position represents X and Y; radius represents size.',
        config('bubble', [], [{label:'Product groups', data: [{x:15,y:20,r:9},{x:25,y:50,r:15},{x:40,y:30,r:12},{x:55,y:70,r:20},{x:70,y:50,r:14}],
            backgroundColor: rgba(colors[3],'88'), borderColor: colors[3]}]));
    add('mixed', 'Bar and Line Chart', 'advanced', 'Compare actual and target values on a common axis.',
        config('bar', months, [bar('Actual', sales), line('Target', [35,45,50,65,70,80], colors[1], {type:'line',order:0})].map((d,i) => i===0 ? {...d,order:1} : d)));
    add('dual-axis', 'Dual Axis Chart', 'advanced', 'Show revenue and orders with independent units.',
        config('bar', months, [bar('Revenue ($)', [320,510,440,720,610,860], colors[0], { yAxisID:'revenue',order:1 }),
            line('Orders', sales, colors[1], {type:'line',yAxisID:'orders',order:0})],
            { scales: { revenue: {type:'linear',axis:'y',position:'left',beginAtZero:true,title:{display:true,text:'Revenue ($)'}},
                orders:{type:'linear',axis:'y',position:'right',beginAtZero:true,title:{display:true,text:'Orders'},grid:{drawOnChartArea:false}} } }));

    function make(id, randomized = false) {
        const example = entries.find(item => item.id === id);
        if (!example) throw new Error('Unknown chart example: ' + id);
        const result = clone(example.config);
        if (randomized) {
            if (example.randomize) example.randomize(result);
            else for (const dataset of result.data.datasets) {
                dataset.data = dataset.data.map(v => typeof v === 'number'
                    ? (id === 'radar' ? Math.min(100, random(v)) : random(v))
                    : {...v, x:random(v.x), y:random(v.y), ...(v.r == null ? {} : {r:Math.max(3,random(v.r))})});
            }
        }
        return result;
    }
    return { items: entries.map(({id,title,group,description}) => ({id,title,group,description})), make };
})();
