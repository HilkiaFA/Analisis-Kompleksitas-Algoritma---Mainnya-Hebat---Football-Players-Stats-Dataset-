(() => {
  const players = [
    { name: 'Jay Idzes', pos: 'CB', ovr: 88 },
    { name: 'Thom Haye', pos: 'CM', ovr: 87 },
    { name: 'Ragnar Oratmangoen', pos: 'ST', ovr: 87 },
    { name: 'Rizky Ridho', pos: 'CB', ovr: 86 },
    { name: 'Marselino Ferdinan', pos: 'CAM', ovr: 86 },
    { name: 'Ivar Jenner', pos: 'CM', ovr: 85 },
    { name: 'Rafael Struick', pos: 'ST', ovr: 85 },
    { name: 'Nadeo Argawinata', pos: 'GK', ovr: 84 },
    { name: 'Witan Sulaeman', pos: 'RW', ovr: 84 },
    { name: 'Asnawi Mangkualam', pos: 'RB', ovr: 83 }
  ];

  let currentN = 8;
  let currentAlgo = 'keduanya';
  let sortKey = 'ovr';
  let sortAsc = false;

  function factorial(n) {
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res.toLocaleString('id-ID');
  }

  function toggleSort(key) {
    if (sortKey === key) {
      sortAsc = !sortAsc;
    } else {
      sortKey = key;
      sortAsc = key === 'name';
    }
    renderPreview(currentN);
  }

  function renderPreview(n) {
    currentN = Math.max(1, Math.min(10, Number(n) || 8));
    document.getElementById('input-n').value = currentN;
    document.getElementById('range-n').value = currentN;
    document.getElementById('perm-badge').textContent = `${currentN}! = ${factorial(currentN)} susunan`;
    document.getElementById('preview-count').textContent = `${currentN} dari 10 pemain aktif`;

    document.querySelectorAll('#n-presets button').forEach(btn => {
      const val = Number(btn.dataset.n);
      if (val === currentN) {
        btn.className = 'px-gutter-sm py-0.5 rounded bg-light-primary text-light-on-primary font-mono text-mono-sm transition-colors duration-state-change';
      } else {
        btn.className = 'px-gutter-sm py-0.5 rounded bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary font-mono text-mono-sm transition-colors duration-state-change';
      }
    });

    const sorted = [...players].sort((a, b) => {
      if (sortKey === 'name') {
        return sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
      }
      return sortAsc ? a.ovr - b.ovr : b.ovr - a.ovr;
    });

    const tbody = document.getElementById('preview-tbody');
    tbody.innerHTML = sorted.map((p, idx) => {
      const active = idx < currentN;
      return `
        <tr class="${active ? 'bg-light-surface-container-lowest hover:bg-light-surface-container-low' : 'bg-light-surface-container-low'} transition-colors duration-state-change">
          <td class="px-gutter-lg py-gutter-sm">
            <span data-design-text-token="mono-sm" class="font-mono text-mono-sm tabular-nums ${active ? 'text-light-primary' : 'text-light-on-surface-variant'}">${idx + 1}</span>
          </td>
          <td class="px-gutter-lg py-gutter-sm">
            <span data-design-text-token="body-md" class="font-body text-body-md ${active ? 'text-light-on-surface' : 'text-light-on-surface-variant'}">${p.name}</span>
          </td>
          <td class="px-gutter-lg py-gutter-sm">
            <span data-design-text-token="mono-sm" class="font-mono text-mono-sm px-gutter-sm py-0.5 rounded bg-light-surface-container ${active ? 'text-light-on-surface' : 'text-light-on-surface-variant'}">${p.pos}</span>
          </td>
          <td class="px-gutter-lg py-gutter-sm text-right">
            <span data-design-text-token="mono-md" class="font-mono text-mono-md tabular-nums ${active ? 'text-light-on-surface' : 'text-light-on-surface-variant'}">${p.ovr}</span>
          </td>
        </tr>
      `;
    }).join('');
    saveConfig();
  }

  function setN(val) {
    renderPreview(val);
  }

  function setAlgo(algo) {
    currentAlgo = algo;
    document.querySelectorAll('[data-algo]').forEach(btn => {
      if (btn.dataset.algo === algo) {
        btn.className = 'px-gutter-sm py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-md transition-colors duration-state-change';
      } else {
        btn.className = 'px-gutter-sm py-gutter-sm rounded text-light-on-surface-variant hover:text-light-on-surface font-label text-label-md transition-colors duration-state-change';
      }
    });
    saveConfig();
  }

  function saveConfig(mode) {
    try {
      const existing = JSON.parse(localStorage.getItem('formasilab_config') || 'null') || {};
      localStorage.setItem('formasilab_config', JSON.stringify({
        ...existing,
        n: currentN,
        algo: currentAlgo,
        formation: document.getElementById('select-posisi').value,
        ...(mode ? { mode } : {})
      }));
    } catch (e) {}
  }

  function handleFileSelect(e) {
    const file = e.target.files && e.target.files[0];
    if (file) {
      document.getElementById('file-name').textContent = file.name;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    try {
      const saved = JSON.parse(localStorage.getItem('formasilab_config') || 'null');
      if (saved) {
        if (saved.n) currentN = Math.max(1, Math.min(10, Number(saved.n) || 8));
        if (saved.algo && ['keduanya', 'iteratif', 'rekursif'].includes(saved.algo)) {
          currentAlgo = saved.algo;
        }
        if (saved.formation && ['442', '433', '352'].includes(saved.formation)) {
          document.getElementById('select-posisi').value = saved.formation;
        }
      }
    } catch (e) {}

    document.getElementById('file-upload')?.addEventListener('change', handleFileSelect);

    document.querySelectorAll('#n-presets button[data-n]').forEach(btn => {
      btn.addEventListener('click', () => setN(btn.dataset.n));
    });

    document.getElementById('range-n')?.addEventListener('input', e => setN(e.target.value));
    document.getElementById('input-n')?.addEventListener('input', e => setN(e.target.value));

    document.querySelectorAll('[data-algo]').forEach(btn => {
      btn.addEventListener('click', () => setAlgo(btn.dataset.algo));
    });

    document.getElementById('select-posisi')?.addEventListener('change', () => saveConfig());

    document.querySelectorAll('[data-sort]').forEach(btn => {
      btn.addEventListener('click', () => toggleSort(btn.dataset.sort));
    });

    document.getElementById('btn-test-all')?.addEventListener('click', () => saveConfig('all'));
    document.getElementById('btn-run')?.addEventListener('click', () => saveConfig('single'));

    setAlgo(currentAlgo);
    renderPreview(currentN);
  });
})();
