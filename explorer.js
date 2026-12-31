/* ═══════════════════════════════════════
   explorer.js — Opening Explorer
═══════════════════════════════════════ */

function initExplorer() {
  const list   = document.getElementById('op-list');
  const detail = document.getElementById('op-detail');

  OPENINGS.forEach(op => {
    const item = document.createElement('div');
    item.className = 'op-item';
    item.innerHTML = `<h3>${op.name}</h3><p>${op.eco} · ${op.color}</p>`;
    item.addEventListener('click', () => {
      document.querySelectorAll('.op-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      renderDetail(op);
      // On phones the details are below the list
      if (matchMedia('(max-width: 900px)').matches) detail.scrollIntoView({ behavior: 'smooth' });
    });
    list.appendChild(item);
  });

  function renderDetail(op) {
    const badges = op.fm.map((m, i) => {
      const num = i % 2 === 0
        ? `<span class="mn">${Math.floor(i / 2) + 1}.</span>`
        : '';
      return `<span class="mv-badge">${num}${m}</span>`;
    }).join('');

    const ideas = op.ideas.map(k => `<li>${k}</li>`).join('');
    const alts  = op.alts
      ? `<div class="d-section"><h4>Key Variations</h4><ul>${op.alts.map(a => `<li>${a}</li>`).join('')}</ul></div>`
      : '';

    detail.innerHTML = `
      <div class="d-eco">${op.eco} · ${op.color} plays</div>
      <div class="d-name">${op.name}</div>

      <div class="d-video">
        <div class="d-video-hdr">Demo Video</div>
        <a class="d-video-thumb"
           href="https://www.youtube.com/watch?v=${op.yt}"
           target="_blank" rel="noopener"
           title="${op.ytTitle}">
          <img src="https://img.youtube.com/vi/${op.yt}/hqdefault.jpg"
               alt="" loading="lazy" onerror="this.remove()"/>
          <div class="d-video-play">
            <div class="d-video-play-btn">▶</div>
            <span class="d-video-label">${op.ytTitle}</span>
          </div>
        </a>
      </div>

      <div class="d-moves">${badges}</div>
      <p class="d-desc">${op.desc}</p>

      <div class="fetch-row">
        <button class="btn btn-sm btn-outline" id="fetch-btn">Show Master Game Stats</button>
        <span class="fetch-status" id="fetch-status">Real tournament games, from Lichess</span>
      </div>
      <div id="lichess-stats"></div>

      <div class="d-section"><h4>Key Ideas</h4><ul>${ideas}</ul></div>
      ${alts}

      <button class="btn btn-primary" style="margin-top:16px" data-id="${op.id}">
        Practice This Opening
      </button>
    `;

    // Practice button
    detail.querySelector('[data-id]').addEventListener('click', () => {
      document.querySelector('[data-view="practice"]').click();
      const sel = document.getElementById('prac-sel');
      sel.value = op.id;
      sel.dispatchEvent(new Event('change'));
    });

    // Lichess fetch
    document.getElementById('fetch-btn').addEventListener('click', () => fetchLichess(op));
  }

  /** The opening's first moves as Lichess expects them: start and end squares, such as e2e4. */
  function uciMoves(op) {
    const board = new ChessBoard('');   // no element: used only to work out the squares
    return op.fm.slice(0, STATS_PLIES).map((san, i) => {
      const color = i % 2 === 0 ? 'white' : 'black';
      const [fr, fc, tr, tc] = board.findMove(san, color);
      board.applyNotation(san, color);
      return FILES[fc] + RANKS[fr] + FILES[tc] + RANKS[tr];
    });
  }

  async function fetchLichess(op) {
    const btn = document.getElementById('fetch-btn');
    const st  = document.getElementById('fetch-status');
    const box = document.getElementById('lichess-stats');
    btn.disabled = true;
    st.textContent = 'Loading from Lichess…';
    st.className = 'fetch-status';
    try {
      // The masters database is open to everyone; the one for all Lichess players needs a login
      const res = await fetch(
        `https://explorer.lichess.ovh/masters?play=${uciMoves(op).join(',')}&topGames=0`,
        { signal: AbortSignal.timeout(8000) }
      );
      if (!res.ok) throw new Error(`Lichess answered ${res.status}`);
      box.innerHTML = statsHtml(op, await res.json());
      st.textContent = '✓ Live data from Lichess';
      st.className = 'fetch-status ok';
    } catch (err) {
      console.warn('Live statistics unavailable:', err);
      const saved = SAVED_STATS[op.id];
      box.innerHTML = saved ? statsHtml(op, saved) : '';
      st.textContent = saved
        ? `Lichess can't be reached. Showing data saved on ${SAVED_STATS_DATE}.`
        : "Lichess can't be reached. Try again later.";
      st.className = 'fetch-status' + (saved ? '' : ' bad');
    } finally {
      btn.disabled = false;
    }
  }

  function statsHtml(op, data) {
    const games = x => x.white + x.draws + x.black;
    const total = games(data);
    if (!total) return '<p class="stats-note">No master games found for this position.</p>';
    const pct  = n => Math.round(n / total * 100);
    const line = op.fm.slice(0, STATS_PLIES)
      .map((m, i) => (i % 2 === 0 ? `${i / 2 + 1}. ` : '') + m).join(' ');
    const next = data.moves.filter(m => pct(games(m)) >= 1).slice(0, 6).map(m =>
      `<span class="mv-badge">${m.san} <span class="stats-n">${pct(games(m))}%</span></span>`
    ).join('');

    return `
      <div class="d-section">
        <h4>Results in Master Games</h4>
        <p class="stats-note">${total.toLocaleString('en')} games after ${line}</p>
        <div class="stats-bar">
          <span class="w" style="width:${data.white / total * 100}%"></span>
          <span class="d" style="width:${data.draws / total * 100}%"></span>
          <span class="b" style="width:${data.black / total * 100}%"></span>
        </div>
        <div class="stats-key">
          <span class="w">White wins ${pct(data.white)}%</span>
          <span class="d">Draws ${pct(data.draws)}%</span>
          <span class="b">Black wins ${pct(data.black)}%</span>
        </div>
        <h4>Most Played Next Moves</h4>
        <div class="stats-next">${next}</div>
      </div>`;
  }
}
