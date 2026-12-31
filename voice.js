/* ═══════════════════════════════════════
   voice.js — Reads explanations aloud

   Uses the voices built into the browser or device, so there is nothing to download.
   Each view passes its current text to Voice.say(). The text is only spoken while the
   voice is on and that view is open; otherwise it is kept for the Repeat button.
═══════════════════════════════════════ */

const VOICE_KEY = 'chessopener_voice';

const SPOKEN_PIECES = { K: 'king', Q: 'queen', R: 'rook', B: 'bishop', N: 'knight' };

/**
 * Turn text from the page into sentences a voice can read:
 * "Play <strong>2. Nf3</strong>" → ["Play knight to F3."]
 * Squares get a capital letter, so that "a6" is not read as the word "a".
 */
function speakable(html) {
  const el = document.createElement('div');
  el.innerHTML = html
    .replace(/<br\s*\/?>|<span class="why|<\/strong>(?=[A-Z])/g, '\n$&');   // these start a new line on the page

  return el.textContent
    .replace(/[✓✗•“”"]/g, ' ')
    // A pause between moves written one after another, such as "Nxd4 exd4"
    .replace(/([a-h][1-8]) (?=…?(?:[KQRBN]x?|[a-h]x)[a-h][1-8]\b)/g, '$1, ')
    .replace(/(\d+)\/(\d+)/g, '$1 out of $2')
    // Castling, then moves. A move number shows that a bare square is a pawn move.
    .replace(/(?:\d+\s*[.…]\s*)?…?O-O(-O)?/g, (_, long) => (long ? 'castling queenside' : 'castling'))
    .replace(/(\d+\s*[.…]\s*)?…?\b([KQRBN])?([a-h]?[1-8]?)(x?)([a-h])([1-8])\b/g,
      (all, number, piece, from, takes, file, rank) => {
        const square = file.toUpperCase() + rank;
        if (piece) return `${SPOKEN_PIECES[piece]} ${takes ? 'takes' : 'to'} ${square}`;
        if (takes) return `${from.toUpperCase()} pawn takes ${square}`;
        return number ? `pawn to ${square}` : square;
      })
    .replace(/([A-H][1-8])–(?=[A-H][1-8])/g, '$1 to ')
    .replace(/\b([a-h])-(?=file|pawn)/g, (_, file) => file.toUpperCase() + ' ')
    .split('\n')
    // Short pieces: some browsers stop a voice that talks for more than 15 seconds
    .flatMap(line => line.match(/[^.!?]+[.!?]*/g) || [])
    .map(s => s.replace(/\s+/g, ' ').trim())
    .filter(s => /\w/.test(s));
}

const Voice = (() => {
  const synth = window.speechSynthesis;
  const texts = {};          // view → its current text
  let view = '';
  let on = false;
  let timer = null;
  let queue = [];            // keeps the sentences alive: some browsers drop them otherwise
  let localOnly = false;     // set when an online voice has failed

  /** The most natural English voice available, or undefined. */
  function pickVoice() {
    const score = v =>
      (/natural|neural|premium|enhanced/i.test(v.name) ? 8 : 0) +
      (/google/i.test(v.name) ? 4 : 0) +
      (/samantha|daniel|aria|jenny|zira/i.test(v.name) ? 2 : 0) +
      (/^en[-_](US|GB)/i.test(v.lang) ? 1 : 0);
    return synth.getVoices()
      .filter(v => /^en\b|^en_/i.test(v.lang) && (v.localService || (navigator.onLine && !localOnly)))
      .sort((a, b) => score(b) - score(a))[0];
  }

  function note(text) {
    document.querySelectorAll('.voice-note').forEach(n => { n.textContent = text; });
  }

  function stop() {
    clearTimeout(timer);
    queue = [];
    synth.cancel();
  }

  function speak(html) {
    stop();
    const voice = pickVoice();
    const missing = !voice && synth.getVoices().length > 0;
    note(missing ? 'No English voice found. Add one in your device’s text-to-speech settings.' : '');
    if (missing) return;

    const sentences = speakable(html).map(text => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = voice ? voice.lang.replace('_', '-') : 'en-US';
      if (voice) u.voice = voice;
      u.rate = 0.95;
      u.onerror = e => {
        // Ignore our own stop(), and browsers that stay silent until the first tap
        if (!queue.includes(u) || ['interrupted', 'canceled', 'not-allowed'].includes(e.error)) return;
        if (voice && !voice.localService) {
          localOnly = true;
          return speak(html);
        }
        stop();
        note('The voice could not play on this device.');
      };
      return u;
    });
    queue = sentences;
    sentences.forEach(u => synth.speak(u));
  }

  /** Set the text of a view, and read it if the voice is on. An empty text means silence. */
  function say(forView, html) {
    texts[forView] = html;
    if (!on || forView !== view) return;
    stop();
    // A short wait, so only the last of several quick changes is read
    if (html) timer = setTimeout(() => speak(html), 80);
  }

  function enter(newView) {
    view = newView;
    if (synth) say(view, texts[view] || '');
  }

  function render() {
    document.querySelectorAll('.voice-toggle').forEach(b => {
      b.setAttribute('aria-pressed', on);
      b.querySelector('span').textContent = on ? 'Voice on' : 'Read aloud';
    });
    document.querySelectorAll('.voice-repeat').forEach(b => b.classList.toggle('hidden', !on));
  }

  function init() {
    if (!synth) return;      // the buttons stay out of the page
    on = localStorage.getItem(VOICE_KEY) === 'on';
    synth.getVoices();       // starts loading the list

    document.querySelectorAll('.voice-bar').forEach(bar => {
      bar.innerHTML = `
        <button type="button" class="btn btn-sm btn-outline voice-toggle"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/></svg><span></span></button>
        <button type="button" class="btn btn-sm btn-outline voice-repeat">Repeat</button>
        <span class="voice-note dim-text small-text" role="status"></span>`;
      bar.querySelector('.voice-toggle').addEventListener('click', () => {
        on = !on;
        localStorage.setItem(VOICE_KEY, on ? 'on' : 'off');
        render();
        note('');
        if (on) speak(texts[view] || 'Voice on.');
        else stop();
      });
      bar.querySelector('.voice-repeat').addEventListener('click', () => speak(texts[view] || 'Nothing to read yet.'));
    });
    render();

    // iPhones only allow speech after it was first started by a tap
    document.addEventListener('click', () => {
      if (on && !synth.speaking) synth.speak(new SpeechSynthesisUtterance(''));
    }, { once: true, capture: true });

    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
    window.addEventListener('pagehide', stop);
  }

  return { init, say, enter };
})();
