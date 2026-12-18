(() => {
  const squadPool = [
    { pos: 'GK', name: 'Nadeo', ovr: 84, x: 10, y: 50 },
    { pos: 'CB', name: 'Rizky', ovr: 86, x: 32, y: 32 },
    { pos: 'CB', name: 'Idzes', ovr: 88, x: 32, y: 68 },
    { pos: 'CM', name: 'Thom', ovr: 87, x: 56, y: 24 },
    { pos: 'CM', name: 'Ivar', ovr: 85, x: 56, y: 52 },
    { pos: 'CAM', name: 'Marselino', ovr: 86, x: 58, y: 78 },
    { pos: 'ST', name: 'Ragnar', ovr: 87, x: 82, y: 34 },
    { pos: 'ST', name: 'Struick', ovr: 85, x: 82, y: 68 },
    { pos: 'RW', name: 'Witan', ovr: 84, x: 76, y: 18 },
    { pos: 'RB', name: 'Asnawi', ovr: 83, x: 30, y: 86 }
  ];

  const benchmarks = [
    { n: 3, perms: '6', iter: 0.02, rec: 0.04, score: 258, avg: '86,0', speedup: '2,0x' },
    { n: 5, perms: '120', permsLabel: '120', iter: 0.18, rec: 0.31, score: 431, avg: '86,2', speedup: '1,7x' },
    { n: 8, perms: '40.320', iter: 14.20, rec: 21.80, score: 688, avg: '86,0', speedup: '1,5x' },
    { n: 10, perms: '3.628.800', iter: 1284.50, rec: 2045.10, score: 855, avg: '85,5', speedup: '1,6x' }
  ];

  const formationLabels = {
    '442': '4-4-2',
    '433': '4-3-3',
    '352': '3-5-2'
  };

  let activeN = 8;
  let activeFormation = '4-4-2';
  let chartScale = 'linear';

  function fmtMs(val) {
    return val.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function selectBenchmark(n) {
    activeN = Number(n);
    renderAll();
  }

  function setChartScale(scale) {
    chartScale = scale;
    document.getElementById('scale-linear').className = scale === 'linear'
      ? 'px-gutter-sm py-0.5 rounded bg-light-primary text-light-on-primary font-mono text-mono-sm transition-colors duration-state-change'
      : 'px-gutter-sm py-0.5 rounded text-light-on-surface-variant hover:text-light-on-surface font-mono text-mono-sm transition-colors duration-state-change';
    document.getElementById('scale-log').className = scale === 'log'
      ? 'px-gutter-sm py-0.5 rounded bg-light-primary text-light-on-primary font-mono text-mono-sm transition-colors duration-state-change'
      : 'px-gutter-sm py-0.5 rounded text-light-on-surface-variant hover:text-light-on-surface font-mono text-mono-sm transition-colors duration-state-change';
    renderChart();
  }

  function renderAll() {
    const row = benchmarks.find(b => b.n === activeN) || benchmarks[2];

    document.getElementById('active-config-pill').textContent = `n = ${row.n} · ${activeFormation}`;
    document.getElementById('pitch-slot-count').textContent = `${row.n} slot terisi`;
    document.getElementById('metric-score').textContent = row.score;
    document.getElementById('metric-avg').textContent = `Rata-rata ${row.avg}`;
    document.getElementById('metric-perms').textContent = row.perms;
    document.getElementById('metric-perms-label').textContent = `${row.n}! permutasi`;
    document.getElementById('metric-time-label').textContent = `Waktu eksekusi (n = ${row.n})`;
    document.getElementById('metric-iter').textContent = `${fmtMs(row.iter)} ms`;
    document.getElementById('metric-rec').textContent = `vs ${fmtMs(row.rec)} ms`;
    document.getElementById('metric-speedup').textContent = `Iteratif ${row.speedup} lebih cepat`;

    document.getElementById('result-pitch-nodes').innerHTML = squadPool.slice(0, row.n).map(p => `
      <div class="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-0.5" style="left: ${p.x}%; top: ${p.y}%;">
        <span class="w-9 h-9 rounded-full bg-light-primary border-2 border-pitch-on-turf text-light-on-primary flex items-center justify-center font-mono text-mono-sm tabular-nums">${p.ovr}</span>
        <span data-design-text-token="label-sm" class="px-1.5 py-0.5 rounded bg-light-surface-container-lowest text-light-on-surface font-label text-label-sm">${p.pos} · ${p.name}</span>
      </div>
    `).join('');

    document.getElementById('benchmark-tbody').innerHTML = benchmarks.map(b => {
      const isActive = b.n === activeN;
      return `
        <tr data-n="${b.n}" class="cursor-pointer ${isActive ? 'bg-light-surface-container-low' : 'hover:bg-light-surface-container-low'} transition-colors duration-state-change">
          <td class="px-gutter-lg py-gutter-md"><span data-design-text-token="mono-md" class="font-mono text-mono-md tabular-nums ${isActive ? 'text-light-primary' : 'text-light-on-surface'}">${b.n}</span></td>
          <td class="px-gutter-lg py-gutter-md text-right"><span data-design-text-token="mono-md" class="font-mono text-mono-md tabular-nums text-light-on-surface">${b.perms}</span></td>
          <td class="px-gutter-lg py-gutter-md text-right"><span data-design-text-token="mono-md" class="font-mono text-mono-md tabular-nums text-light-primary">${fmtMs(b.iter)}</span></td>
          <td class="px-gutter-lg py-gutter-md text-right"><span data-design-text-token="mono-md" class="font-mono text-mono-md tabular-nums text-light-tertiary">${fmtMs(b.rec)}</span></td>
        </tr>
      `;
    }).join('');

    renderChart();
  }

  function renderChart() {
    const xs = [140, 380, 620, 860];
    const yMin = 28;
    const yMax = 174;

    function mapY(val) {
      if (chartScale === 'log') {
        const minLog = Math.log10(0.01);
        const maxLog = Math.log10(3000);
        const norm = (Math.log10(Math.max(0.01, val)) - minLog) / (maxLog - minLog);
        return yMax - norm * (yMax - yMin);
      }
      const norm = val / 2200;
      return yMax - norm * (yMax - yMin);
    }

    const iterPts = benchmarks.map((b, i) => `${xs[i]},${mapY(b.iter).toFixed(1)}`).join(' ');
    const recPts = benchmarks.map((b, i) => `${xs[i]},${mapY(b.rec).toFixed(1)}`).join(' ');
    const yLabels = chartScale === 'log' ? ['3.000', '100', '1', '0,01'] : ['2.200', '1.500', '750', '0'];

    const activeIdx = benchmarks.findIndex(b => b.n === activeN);
    const activeX = xs[activeIdx >= 0 ? activeIdx : 2];

    document.getElementById('runtime-chart').innerHTML = `
      <line x1="72" y1="24" x2="920" y2="24" class="stroke-light-outline-variant" stroke-width="1" />
      <line x1="72" y1="74" x2="920" y2="74" class="stroke-light-outline-variant" stroke-width="1" />
      <line x1="72" y1="124" x2="920" y2="124" class="stroke-light-outline-variant" stroke-width="1" />
      <line x1="72" y1="174" x2="920" y2="174" class="stroke-light-outline" stroke-width="1.5" />
      <line x1="${activeX}" y1="24" x2="${activeX}" y2="174" class="stroke-light-primary opacity-25" stroke-width="2" />

      <text x="60" y="28" text-anchor="end" class="fill-light-on-surface-variant font-mono text-mono-sm">${yLabels[0]}</text>
      <text x="60" y="78" text-anchor="end" class="fill-light-on-surface-variant font-mono text-mono-sm">${yLabels[1]}</text>
      <text x="60" y="128" text-anchor="end" class="fill-light-on-surface-variant font-mono text-mono-sm">${yLabels[2]}</text>
      <text x="60" y="178" text-anchor="end" class="fill-light-on-surface-variant font-mono text-mono-sm">${yLabels[3]}</text>

      ${benchmarks.map((b, i) => `
        <text x="${xs[i]}" y="202" text-anchor="middle" class="${b.n === activeN ? 'fill-light-primary' : 'fill-light-on-surface-variant'} font-mono text-mono-sm">n = ${b.n}</text>
      `).join('')}

      <polyline points="${recPts}" class="stroke-light-tertiary" stroke-width="3" stroke-dasharray="8 6" stroke-linecap="round" stroke-linejoin="round" />
      <polyline points="${iterPts}" class="stroke-light-primary" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />

      ${benchmarks.map((b, i) => `
        <circle data-n="${b.n}" cx="${xs[i]}" cy="${mapY(b.rec).toFixed(1)}" r="${b.n === activeN ? 6.5 : 4.5}" class="fill-light-tertiary cursor-pointer" />
        <circle data-n="${b.n}" cx="${xs[i]}" cy="${mapY(b.iter).toFixed(1)}" r="${b.n === activeN ? 6.5 : 4.5}" class="fill-light-primary cursor-pointer" />
      `).join('')}
    `;
  }

  document.addEventListener('DOMContentLoaded', () => {
    try {
      const saved = JSON.parse(localStorage.getItem('formasilab_config') || 'null');
      if (saved) {
        if ([3, 5, 8, 10].includes(Number(saved.n))) {
          activeN = Number(saved.n);
        }
        if (saved.formation && formationLabels[saved.formation]) {
          activeFormation = formationLabels[saved.formation];
        }
      }
    } catch (e) {}

    document.getElementById('scale-linear')?.addEventListener('click', () => setChartScale('linear'));
    document.getElementById('scale-log')?.addEventListener('click', () => setChartScale('log'));

    document.getElementById('benchmark-tbody')?.addEventListener('click', e => {
      const row = e.target.closest('tr[data-n]');
      if (row) {
        selectBenchmark(row.dataset.n);
      }
    });

    document.getElementById('runtime-chart')?.addEventListener('click', e => {
      const circle = e.target.closest('circle[data-n]');
      if (circle) {
        selectBenchmark(circle.dataset.n);
      }
    });

    renderAll();
  });
})();
