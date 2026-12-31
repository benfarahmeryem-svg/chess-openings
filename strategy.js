/* ═══════════════════════════════════════
   strategy.js — Strategy lessons

   Runs the lessons in lessons.js. The open lesson is kept in the address
   (#strategy/center), so links and the phone's back button work.
═══════════════════════════════════════ */

const LESSONS_KEY = 'chessopener_lessons';

function loadLessonsDone() {
  try { return JSON.parse(localStorage.getItem(LESSONS_KEY)) || []; }
  catch { return []; }
}

function markLessonDone(id) {
  const done = loadLessonsDone();
  if (!done.includes(id)) localStorage.setItem(LESSONS_KEY, JSON.stringify([...done, id]));
}

/** "e4" → [row, col] */
const squareAt = name => [RANKS.indexOf(name[1]), FILES.indexOf(name[0])];

let strategyBoard = null;

/** Show the lesson with this id, or the list of lessons when there is none. */
function renderStrategy(lessonId) {
  const lesson = LESSONS.find(l => l.id === lessonId);
  const $ = id => document.getElementById(id);

  $('strategy-layout').classList.toggle('in-lesson', !!lesson);
  $('st-lesson').classList.toggle('hidden', !lesson);
  $('st-ph').classList.toggle('hidden', !!lesson);
  renderLessonList(lesson);

  if (lesson) return runLesson(lesson);
  Voice.say('strategy', '');

  const done = loadLessonsDone();
  const next = LESSONS.find(l => !done.includes(l.id)) || LESSONS[0];
  const verb = !done.length ? 'Start' : done.includes(next.id) ? 'Start again' : 'Continue';
  $('st-start').textContent = `${verb} with “${next.title}”`;
  $('st-start').href = '#strategy/' + next.id;
}

function renderLessonList(current) {
  const done = loadLessonsDone();
  const groups = [...new Set(LESSONS.map(l => l.group))];
  document.getElementById('st-list').innerHTML = groups.map(group => {
    const lessons = LESSONS.filter(l => l.group === group);
    const count = lessons.filter(l => done.includes(l.id)).length;
    return `<h2 class="st-group">${group}<span>${count}/${lessons.length}</span></h2>` + lessons.map(l => `
      <a class="op-item st-item${l === current ? ' active' : ''}" href="#strategy/${l.id}"${l === current ? ' aria-current="true"' : ''}>
        <h3>${l.title}</h3><p>${l.blurb}</p>
        ${done.includes(l.id) ? '<span class="st-done" role="img" aria-label="Done">✓</span>' : ''}
      </a>`).join('');
  }).join('');

  // The list scrolls on its own, so keep the open lesson visible in it
  const list = document.getElementById('st-list'), active = list.querySelector('.active');
  if (active) list.scrollTop = active.offsetTop - list.clientHeight / 2;
}

function runLesson(lesson) {
  const $ = id => document.getElementById(id);
  const board = strategyBoard ??= new ChessBoard(makeBoard('st-board-wrap'));
  let index = 0, hinted = false, solved = false;

  $('st-group').textContent = lesson.group;
  $('st-title').textContent = lesson.title;

  /** Put the board in the position of the current step. */
  function setUp(step) {
    if (step.fen) {
      board.setPosition(step.fen);
    } else {
      board.reset();
      const line = step.after ? OPENINGS.find(o => o.id === step.after).fm : [];
      const extra = step.moves ? step.moves.split(' ') : [];
      [...line, ...extra].forEach((mv, i) => board.applyNotation(mv, i % 2 === 0 ? 'white' : 'black'));
    }
    board.setHint((step.marks || []).map(squareAt));
    board.setArrows((step.arrows || []).map(a => [...squareAt(a.slice(0, 2)), ...squareAt(a.slice(2))]));
  }

  function say(html, type) {
    $('st-fb').innerHTML = html;
    $('st-fb').className = 'st-fb' + (type ? ' ' + type : '');
    $('st-fb').classList.toggle('hidden', !html);
    Voice.say('strategy', html);
  }

  function showStep(i) {
    index = i;
    hinted = false;
    solved = false;
    const step = lesson.steps[index];
    const last = index === lesson.steps.length - 1;

    board.setFlipped(step.view === 'black');
    setUp(step);
    $('st-count').textContent = `${index + 1} of ${lesson.steps.length}`;
    $('st-text').innerHTML = step.ask ? `<strong class="st-turn">Your move</strong>${step.ask}` : step.text;
    say('');
    Voice.say('strategy', $('st-text').innerHTML);

    $('st-back').disabled = index === 0;
    $('st-hint').classList.toggle('hidden', !step.ask);
    $('st-hint').disabled = false;
    $('st-hint').textContent = 'Hint';
    $('st-next').classList.toggle('hidden', !!step.ask || last);
    $('st-end').classList.toggle('hidden', !last);

    if (last) {
      markLessonDone(lesson.id);
      renderLessonList(lesson);
      const following = LESSONS[LESSONS.indexOf(lesson) + 1];
      $('st-practice').classList.toggle('hidden', !lesson.opening);
      $('st-following').textContent = following ? `Next: ${following.title}` : 'All lessons';
      $('st-following').href = '#strategy' + (following ? '/' + following.id : '');
    }
  }

  function solve(text) {
    solved = true;
    board.setHint([]);
    board.setArrows([]);
    say(`✓ ${text}`, 'ok');
    $('st-hint').classList.add('hidden');
    $('st-next').classList.remove('hidden');
    $('st-next').scrollIntoView({ block: 'nearest' });   // it can be below the screen on phones
  }

  // Only the side whose turn it is can move, and only while a question is open
  board.canMove = piece => {
    const step = lesson.steps[index];
    return !!step.ask && !solved && Object.keys(step.best).some(m => {
      const [r, c] = squareAt(m);
      return board.board[r][c] && board.board[r][c][0] === piece[0];
    });
  };

  board.onMove = (fr, fc, tr, tc) => {
    const step = lesson.steps[index];
    const move = FILES[fc] + RANKS[fr] + FILES[tc] + RANKS[tr];
    if (step.best[move]) return solve(step.best[move]);

    setUp(step);
    if (step.also?.[move])       say(step.also[move], 'near');
    else if (step.wrong?.[move]) say(`✗ ${step.wrong[move]}`, 'bad');
    else                         say('That is not the idea here. Try again, or use a hint.', 'near');
  };

  // First press: a hint in words. Second press: the move itself.
  $('st-hint').onclick = () => {
    const step = lesson.steps[index];
    if (!hinted) {
      hinted = true;
      say(step.hint, 'near');
      $('st-hint').textContent = 'Show the move';
      return;
    }
    const move = Object.keys(step.best)[0];
    setUp(step);
    board.setArrows([[...squareAt(move.slice(0, 2)), ...squareAt(move.slice(2))]]);
    say('Play the move shown by the arrow.', 'near');
    $('st-hint').disabled = true;
  };

  $('st-back').onclick = () => showStep(index - 1);
  $('st-next').onclick = () => showStep(index + 1);
  $('st-practice').onclick = () => practiceOpening(lesson.opening);

  showStep(0);
}
