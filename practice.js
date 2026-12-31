/* ═══════════════════════════════════════
   practice.js — Practice Mode

   Learn:  the next move is shown on the board, with the reason for it.
   Recall: you play from memory; hints are optional.
   Only Recall counts towards progress, once per move.
═══════════════════════════════════════ */

const REPLY_DELAY = 450;

/** Open Practice with this opening selected. */
function practiceOpening(id) {
  location.hash = 'practice';
  const sel = document.getElementById('prac-sel');
  sel.value = id;
  sel.dispatchEvent(new Event('change'));
}

function initPractice() {
  const board = new ChessBoard(makeBoard('prac-board-wrap', false));

  const $ = id => document.getElementById(id);
  const sel = $('prac-sel'), hintBtn = $('prac-hint-btn'), drillBtn = $('prac-drill'), planBtn = $('prac-plan');

  let current = null;
  let mode = 'learn';
  let moveIndex = 0;
  let myTurn = false;
  let timer = null;
  let tries = 0;            // wrong attempts at the current move
  let hintLevel = 0;        // 0 none, 1 piece shown, 2 move shown
  let hintQueued = false;   // Hint was pressed before it was your turn
  let missed = new Set();   // move indexes not found unaided in this run
  let drill = null;         // queue of missed move indexes, or null in a full run

  const sideToMove = i => (i % 2 === 0 ? 'white' : 'black');
  const mySide     = () => current.color.toLowerCase();
  const isMine     = i => sideToMove(i) === mySide();
  const label      = i => `${Math.floor(i / 2) + 1}${i % 2 === 0 ? '.' : '…'} ${current.fm[i]}`;

  const why        = i => `<span class="why">${current.why[i]}</span>`;
  const theirIdea  = i => (i < 0 ? '' : `<span class="why dim-text">${sideToMove(i) === 'white' ? 'White' : 'Black'}’s ${label(i)}: ${current.why[i]}</span>`);

  /** Show a message. The voice reads it too, or reads `speech` instead when given. */
  function setStatus(msg, type, speech = msg) {
    const bar = $('prac-st');
    bar.innerHTML = msg;
    bar.className = 'status-bar' + (type ? ' ' + type : '');
    Voice.say('practice', speech);
  }

  function renderHistory() {
    const list = $('mv-hist');
    list.innerHTML = '';
    for (let i = 0; i < moveIndex; i += 2) {
      const li = document.createElement('li');
      li.innerHTML = `<span class="mn">${i / 2 + 1}.</span>`;
      [i, i + 1].filter(j => j < moveIndex).forEach(j => {
        const cls = (j % 2 === 0 ? 'mv-w' : 'mv-b') + (missed.has(j) ? ' mv-miss' : '');
        li.innerHTML += `<span class="mv ${cls}">${current.fm[j]}</span>`;
      });
      list.appendChild(li);
    }
  }

  /** Put the board in the position before move `index`. */
  function setPosition(index) {
    board.reset();
    for (let i = 0; i < index; i++) board.applyNotation(current.fm[i], sideToMove(i));
    moveIndex = index;
    renderHistory();
  }

  function clearTimer() {
    clearTimeout(timer);
    timer = null;
  }

  function start() {
    clearTimer();
    drill = null;
    hintQueued = false;
    missed = new Set();
    board.setFlipped(mySide() === 'black');
    drillBtn.classList.add('hidden');
    planBtn.classList.add('hidden');
    setPosition(0);
    nextTurn();
  }

  function nextTurn() {
    myTurn = false;
    tries = 0;
    hintLevel = 0;
    board.setHint([]);

    if (moveIndex >= current.fm.length) return finish();
    if (isMine(moveIndex)) return promptMove();

    setStatus(`${sideToMove(moveIndex) === 'white' ? 'White' : 'Black'} is replying…`, '', '');
    timer = setTimeout(() => {
      board.applyNotation(current.fm[moveIndex], sideToMove(moveIndex));
      moveIndex++;
      renderHistory();
      nextTurn();
    }, REPLY_DELAY);
  }

  function promptMove() {
    myTurn = true;
    hintBtn.disabled = false;
    if (mode === 'learn' && !drill) {
      showHint(2);
      const play = `Play <strong>${label(moveIndex)}</strong>${why(moveIndex)}`;
      const reply = theirIdea(moveIndex - 1);
      setStatus(play + reply, '', `${reply}<br>${play}`);   // aloud, in the order the moves are played
      if (hintQueued) giveHint();
      return;
    }
    const reply = moveIndex > 0 ? `After <strong>${label(moveIndex - 1)}</strong>, what` : 'What';
    const left  = drill ? ` <span class="dim-text">(${drill.length} to review)</span>` : '';
    setStatus(`${reply} do you play as ${current.color}?${left}`);
    if (hintQueued) giveHint();
  }

  /** Level 1 marks the piece to move; level 2 also marks its destination. */
  function showHint(level) {
    const [fr, fc, tr, tc] = board.findMove(current.fm[moveIndex], sideToMove(moveIndex));
    hintLevel = level;
    board.setHint(level === 1 ? [[fr, fc]] : [[fr, fc], [tr, tc]]);
  }

  /** The next move in words, such as "knight from g1 to f3". */
  function describeMove() {
    const [fr, fc, tr, tc] = board.findMove(current.fm[moveIndex], sideToMove(moveIndex));
    const piece = PIECE_NAMES[board.board[fr][fc][1]];
    const castles = current.fm[moveIndex].startsWith('O-O') ? ', and the rook follows' : '';
    return `${piece} from ${FILES[fc]}${RANKS[fr]} to ${FILES[tc]}${RANKS[tr]}${castles}`;
  }

  /**
   * Learn already marks the move, so its hint spells the move out.
   * Recall gives the piece first, then the full move.
   */
  function giveHint() {
    hintQueued = false;
    markMissed();
    showHint(mode === 'learn' && !drill ? 2 : Math.min(hintLevel + 1, 2));
    setStatus(hintLevel === 1
      ? 'Hint: move the marked piece. Press Hint again to see where it goes.'
      : `Hint: <strong>${label(moveIndex)}</strong> is the ${describeMove()}.${why(moveIndex)}`, 'hinting',
      hintLevel === 1 ? undefined : `Hint: move the ${describeMove()}.${why(moveIndex)}`);
    board.el.querySelectorAll('.hint').forEach(sq => sq.classList.add('pulse'));
  }

  /** Record the current move as missed, once. */
  function markMissed() {
    if (drill || mode === 'learn' || missed.has(moveIndex)) return;
    missed.add(moveIndex);
    recordMove(current.id, false);
  }

  function finish() {
    hintBtn.disabled = true;
    planBtn.classList.remove('hidden');
    const total = current.fm.filter((_, i) => isMine(i)).length;

    if (mode === 'learn') {
      const last = moveIndex - 1;
      const reply = isMine(last) ? '' : theirIdea(last);
      const done = `✓ That's the ${current.name}. Switch to <strong>Recall</strong> to play it from memory.`;
      setStatus(done + reply, 'ok', `${reply}<br>${done}`);
    } else if (!missed.size) {
      setStatus(`✓ ${total}/${total} from memory. You know this line of the ${current.name}!`, 'ok');
    } else {
      setStatus(`${total - missed.size}/${total} from memory. Review the moves you missed, then try again.`);
      drillBtn.textContent = `Review ${missed.size} missed`;
      drillBtn.classList.remove('hidden');
    }
  }

  function nextDrill() {
    clearTimer();
    if (!drill.length) {
      drill = null;
      hintQueued = false;
      myTurn = false;
      hintBtn.disabled = true;
      board.setHint([]);
      setStatus('✓ Missed moves reviewed. Restart to try the full line again.', 'ok');
      return;
    }
    setPosition(drill[0]);
    nextTurn();
  }

  board.canMove = piece => myTurn && piece[0] === mySide()[0];

  board.onMove = (fr, fc, tr, tc) => {
    const played = [fr, fc, tr, tc].join();
    // The board has already moved, so rebuild the position to look up the answer.
    setPosition(moveIndex);
    const expected = board.findMove(current.fm[moveIndex], sideToMove(moveIndex)).join();

    if (played !== expected) {
      tries++;
      markMissed();
      if (mode === 'learn' && !drill) {
        showHint(2);
        setStatus(`✗ Not that one. Play <strong>${label(moveIndex)}</strong>`, 'bad');
      } else {
        if (hintLevel) showHint(hintLevel);
        setStatus(tries === 1 ? '✗ Not the move in this line. Try again.' : '✗ Still not it. Try again, or use a hint.', 'bad');
      }
      return;
    }

    const unaided = tries === 0 && hintLevel === 0;
    if (mode === 'recall' && !drill && unaided) recordMove(current.id, true);

    board.applyNotation(current.fm[moveIndex], sideToMove(moveIndex));
    moveIndex++;
    renderHistory();

    if (drill) {
      const done = drill.shift();
      if (!unaided) drill.push(done);   // bring it back until it's found unaided
      myTurn = false;
      board.setHint([]);
      setStatus(`✓ <strong>${label(done)}</strong>`, 'ok');
      timer = setTimeout(nextDrill, REPLY_DELAY * 2);
      return;
    }
    nextTurn();
  };

  hintBtn.addEventListener('click', () => {
    if (myTurn) giveHint();
    else hintQueued = true;   // shown as soon as the other side has replied
  });

  drillBtn.addEventListener('click', () => {
    drill = [...missed].sort((a, b) => a - b);
    drillBtn.classList.add('hidden');
    nextDrill();
  });

  document.querySelectorAll('#prac-modes [data-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.mode;
      document.querySelectorAll('#prac-modes [data-mode]').forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', b === btn);
      });
      start();
    });
  });

  OPENINGS.forEach(op => {
    const opt = document.createElement('option');
    opt.value = op.id;
    opt.textContent = `${op.name} (${op.color})`;
    sel.appendChild(opt);
  });

  sel.addEventListener('change', () => {
    current = OPENINGS.find(o => o.id === sel.value);
    start();
  });
  planBtn.addEventListener('click', () => {
    location.hash = 'strategy/' + LESSONS.find(l => l.opening === current.id).id;
  });
  $('prac-rst').addEventListener('click', start);

  current = OPENINGS[0];
  start();
}
