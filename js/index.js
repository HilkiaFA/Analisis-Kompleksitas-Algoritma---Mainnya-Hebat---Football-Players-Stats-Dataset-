(() => {
  const presets = {
    '442': [
      { pos: 'GK', name: 'Nadeo', ovr: 84, x: 8, y: 50 },
      { pos: 'LB', name: 'Arhan', ovr: 82, x: 28, y: 13 },
      { pos: 'CB', name: 'Rizky', ovr: 86, x: 26, y: 37 },
      { pos: 'CB', name: 'Idzes', ovr: 88, x: 26, y: 63 },
      { pos: 'RB', name: 'Asnawi', ovr: 83, x: 28, y: 87 },
      { pos: 'LM', name: 'Witan', ovr: 84, x: 54, y: 13 },
      { pos: 'CM', name: 'Thom', ovr: 87, x: 52, y: 37 },
      { pos: 'CM', name: 'Ivar', ovr: 85, x: 52, y: 63 },
      { pos: 'RM', name: 'Marselino', ovr: 86, x: 54, y: 87 },
      { pos: 'ST', name: 'Ragnar', ovr: 87, x: 80, y: 34 },
      { pos: 'ST', name: 'Struick', ovr: 85, x: 80, y: 66 }
    ],
    '433': [
      { pos: 'GK', name: 'Nadeo', ovr: 84, x: 8, y: 50 },
      { pos: 'LB', name: 'Arhan', ovr: 82, x: 28, y: 13 },
      { pos: 'CB', name: 'Rizky', ovr: 86, x: 26, y: 37 },
      { pos: 'CB', name: 'Idzes', ovr: 88, x: 26, y: 63 },
      { pos: 'RB', name: 'Asnawi', ovr: 83, x: 28, y: 87 },
      { pos: 'CM', name: 'Thom', ovr: 87, x: 52, y: 24 },
      { pos: 'CDM', name: 'Ivar', ovr: 85, x: 46, y: 50 },
      { pos: 'CM', name: 'Marselino', ovr: 86, x: 52, y: 76 },
      { pos: 'LW', name: 'Witan', ovr: 84, x: 78, y: 20 },
      { pos: 'ST', name: 'Ragnar', ovr: 87, x: 82, y: 50 },
      { pos: 'RW', name: 'Struick', ovr: 85, x: 78, y: 80 }
    ],
    '352': [
      { pos: 'GK', name: 'Nadeo', ovr: 84, x: 8, y: 50 },
      { pos: 'CB', name: 'Rizky', ovr: 86, x: 26, y: 22 },
      { pos: 'CB', name: 'Idzes', ovr: 88, x: 24, y: 50 },
      { pos: 'CB', name: 'Hubner', ovr: 85, x: 26, y: 78 },
      { pos: 'LWB', name: 'Arhan', ovr: 82, x: 50, y: 12 },
      { pos: 'CM', name: 'Thom', ovr: 87, x: 48, y: 36 },
      { pos: 'CAM', name: 'Marselino', ovr: 86, x: 62, y: 50 },
      { pos: 'CM', name: 'Ivar', ovr: 85, x: 48, y: 64 },
      { pos: 'RWB', name: 'Asnawi', ovr: 83, x: 50, y: 88 },
      { pos: 'ST', name: 'Ragnar', ovr: 87, x: 80, y: 34 },
      { pos: 'ST', name: 'Struick', ovr: 85, x: 80, y: 66 }
    ]
  };

  let currentPreset = '442';
  let selectedIdx = 3;

  function selectPlayer(idx) {
    selectedIdx = idx;
    renderPitch();
  }

  function setPitchPreset(key) {
    if (!presets[key]) return;
    currentPreset = key;
    selectedIdx = 3;
    ['442', '433', '352'].forEach(k => {
      const btn = document.getElementById('btn-' + k);
      if (!btn) return;
      if (k === key) {
        btn.className = 'px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary font-mono text-mono-sm transition-colors duration-state-change';
      } else {
        btn.className = 'px-gutter-md py-gutter-xs rounded text-light-on-surface-variant hover:text-light-on-surface font-mono text-mono-sm transition-colors duration-state-change';
      }
    });
    renderPitch();
  }

  function renderPitch() {
    const players = presets[currentPreset];
    const active = players[selectedIdx] || players[0];
    const chip = document.getElementById('selected-player-chip');
    if (chip) {
      chip.textContent = `${active.pos} · ${active.name} (OVR ${active.ovr})`;
    }

    const linesSvg = document.getElementById('pitch-lines');
    if (linesSvg) {
      const links = players.slice(1).map((p, i) => {
        const prev = players[Math.max(0, i)];
        return `<line x1="${prev.x}" y1="${prev.y}" x2="${p.x}" y2="${p.y}" />`;
      }).join('');
      linesSvg.innerHTML = links;
    }

    const container = document.getElementById('pitch-nodes');
    if (container) {
      container.innerHTML = players.map((p, idx) => {
        const isSelected = idx === selectedIdx;
        return `
          <button
            type="button"
            data-player-idx="${idx}"
            class="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-gutter-xs group focus:outline-none ${isSelected ? 'z-10' : ''}"
            style="left: ${p.x}%; top: ${p.y}%;"
          >
            <div class="w-10 h-10 rounded-full ${isSelected ? 'bg-light-surface-container-lowest text-light-primary ring-4 ring-light-primary' : 'bg-light-primary text-light-on-primary'} border-2 border-pitch-on-turf flex items-center justify-center font-mono text-mono-sm tabular-nums group-hover:scale-110 transition-transform duration-state-change">
              ${p.ovr}
            </div>
            <span class="px-gutter-sm py-0.5 rounded ${isSelected ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-container-lowest text-light-on-surface'} font-label text-label-sm whitespace-nowrap transition-colors duration-state-change">
              ${p.pos} · ${p.name}
            </span>
          </button>
        `;
      }).join('');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-preset]').forEach(btn => {
      btn.addEventListener('click', () => setPitchPreset(btn.dataset.preset));
    });

    const pitchNodes = document.getElementById('pitch-nodes');
    if (pitchNodes) {
      pitchNodes.addEventListener('click', e => {
        const btn = e.target.closest('[data-player-idx]');
        if (btn) {
          selectPlayer(Number(btn.dataset.playerIdx));
        }
      });
    }

    setPitchPreset('442');
  });
})();
