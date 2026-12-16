/* Hello, Server! — the interactive parts. Author: Maleeha.
   1. Background sparkles
   2. Request demo: a pretend server with a tiny database, and the flying envelope
   3. Quiz with confetti
   Everything runs in the browser, so the "server" here is simulated. */

const $ = (sel) => document.querySelector(sel);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? Math.min(ms, 150) : ms));

/* ---------------- 1. sparkles ---------------- */
(function sparkles() {
  const box = $('.sparkles');
  const bits = ['✨', '💖', '⭐', '🌸', '💜', '💫'];
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('i');
    s.textContent = bits[i % bits.length];
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.fontSize = 12 + Math.random() * 18 + 'px';
    s.style.animationDelay = -Math.random() * 9 + 's';
    box.appendChild(s);
  }
})();

/* ---------------- 2. the pretend server ---------------- */

// Stella's "database": a tiny jewel box of data.
const database = {
  users: { cleo: { name: 'Cleo', favourite: 'strawberry latte 🍓', joined: '2026' } },
  messages: [],
};

// The requests Cleo can send. Each one says what goes over the wire
// and how the server handles it.
const REQUESTS = {
  profile: {
    line: 'GET /profile/cleo',
    says: 'Hi Stella! Can I please see my profile?',
    usesDb: true,
    handle() {
      const user = database.users.cleo;
      return { code: 200, text: 'OK', kind: 'ok',
        body: `{ "name": "${user.name}", "favourite": "${user.favourite}" }`,
        dbNote: 'Found Cleo in the users table 💎',
        thanks: 'Yay, there is my profile! ✨' };
    },
  },
  message: {
    line: 'POST /messages  { "text": "You are amazing!" }',
    says: 'Please save this sweet message for me!',
    usesDb: true,
    handle() {
      database.messages.push('You are amazing!');
      return { code: 201, text: 'Created', kind: 'new',
        body: `{ "saved": true, "totalMessages": ${database.messages.length} }`,
        dbNote: `Saved it! The jewel box now holds ${database.messages.length} message(s) 💌`,
        thanks: 'Message delivered, hooray! 🎉' };
    },
  },
  missing: {
    line: 'GET /unicorns',
    says: 'Can I have the unicorns page?',
    usesDb: false,
    handle() {
      return { code: 404, text: 'Not Found', kind: 'warn',
        body: '{ "error": "There is no /unicorns page here 🦄" }',
        thanks: 'Oh no, that page does not exist. I will show a friendly "not found" screen.' };
    },
  },
  busy: {
    line: 'GET /profile/cleo',
    says: 'Hello? Are you there, Stella?',
    usesDb: false,
    handle() {
      return { code: 503, text: 'Service Unavailable', kind: 'err',
        body: '{ "error": "Too many visitors right now, try again soon" }',
        thanks: 'Stella is overloaded. I will wait a little and try again later. 💤' };
    },
  },
};

const log = $('#log');
const envelope = $('#envelope');
const client = $('#client');
const server = $('#server');
const db = $('#db');
const buttons = document.querySelectorAll('[data-req]');

function say(who, html) {
  const icons = { client: '💻 Cleo', server: '🏰 Stella', db: '💎 Database' };
  const b = document.createElement('div');
  b.className = `bubble bubble--${who}`;
  b.innerHTML = `<b>${icons[who]}</b><p>${html}</p>`;
  log.appendChild(b);
}

function hop(el) {
  el.classList.remove('bounce');
  void el.offsetWidth;           // restart the animation
  el.classList.add('bounce');
}

// Fly the envelope across the wire: to the server (forward) or back.
function fly(forward, emoji) {
  envelope.textContent = emoji;
  const width = envelope.parentElement.clientWidth;
  const from = forward ? 0 : width, to = forward ? width : 0;
  const anim = envelope.animate(
    [
      { left: from + 'px', opacity: 0, transform: 'translate(-50%,-50%) scale(.6)' },
      { opacity: 1, transform: 'translate(-50%,-90%) scale(1.15) rotate(-8deg)', offset: 0.5 },
      { left: to + 'px', opacity: 0, transform: 'translate(-50%,-50%) scale(.8)' },
    ],
    { duration: reduceMotion ? 1 : 1100, easing: 'ease-in-out' }
  );
  return anim.finished;
}

const escapeHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

async function sendRequest(key) {
  const req = REQUESTS[key];
  buttons.forEach((b) => (b.disabled = true));
  server.classList.remove('sad');
  log.innerHTML = '';

  // 1. the client sends a request
  hop(client);
  say('client', `${req.says}<br><code>${escapeHtml(req.line)}</code>`);
  await fly(true, '💌');

  // 2. the server receives and processes it
  hop(server);
  server.classList.add('thinking');
  say('server', 'Got your request! Let me check it... 🤔');
  await wait(700);

  const res = req.handle();

  // 3. the database, when needed
  if (req.usesDb) {
    db.classList.add('glow');
    say('db', res.dbNote);
    await wait(800);
    db.classList.remove('glow');
  }
  server.classList.remove('thinking');
  if (res.code >= 400) server.classList.add('sad');

  // 4. the response flies back
  say('server', `Here is my answer: <span class="badge badge--${res.kind}">${res.code} ${res.text}</span><br><code>${escapeHtml(res.body)}</code>`);
  await fly(false, res.code < 400 ? '💝' : '💔');

  // 5. the client shows the result
  hop(client);
  say('client', res.thanks);
  buttons.forEach((b) => (b.disabled = false));
}

buttons.forEach((b) => b.addEventListener('click', () => sendRequest(b.dataset.req)));

/* ---------------- 3. quiz ---------------- */
const QUIZ = [
  { q: 'Who sends the request?', opts: ['The server', 'The client', 'The database'], answer: 1,
    why: 'The client (like your browser) always starts the conversation.' },
  { q: 'What does the status code 404 mean?', opts: ['Everything is OK', 'Saved something new', 'Page not found'], answer: 2,
    why: '404 means the server could not find what was asked for.' },
  { q: 'Where does the server keep its data?', opts: ['In the database', 'In your keyboard', 'In the envelope'], answer: 0,
    why: 'Servers store data in a database so it is safe and easy to find.' },
];

const quizBox = $('#quizBox');
const score = $('#score');
const solved = new Set();

QUIZ.forEach((item, i) => {
  const card = document.createElement('div');
  card.className = 'q';
  card.innerHTML = `<h3>${i + 1}. ${item.q}</h3><div class="q__opts"></div><p class="q__note"></p>`;
  const opts = card.querySelector('.q__opts');
  const note = card.querySelector('.q__note');
  item.opts.forEach((text, k) => {
    const btn = document.createElement('button');
    btn.className = 'opt';
    btn.textContent = text;
    btn.addEventListener('click', () => {
      if (solved.has(i)) return;
      if (k === item.answer) {
        btn.classList.add('right');
        note.textContent = '💚 Correct! ' + item.why;
        solved.add(i);
        if (solved.size === QUIZ.length) celebrate();
        else score.textContent = `${solved.size} of ${QUIZ.length} right so far ✨`;
      } else {
        btn.classList.remove('wrong');
        void btn.offsetWidth;
        btn.classList.add('wrong');
        note.textContent = 'Not quite, try another one! 🌸';
      }
    });
    opts.appendChild(btn);
  });
  quizBox.appendChild(card);
});

function celebrate() {
  score.textContent = '🎉 3 of 3! You understand client-server architecture! 🎉';
  if (reduceMotion) return;
  const box = $('#confetti');
  const bits = ['🎉', '💖', '✨', '🌸', '💜', '⭐', '🎀'];
  for (let i = 0; i < 60; i++) {
    const c = document.createElement('i');
    c.textContent = bits[i % bits.length];
    c.style.left = Math.random() * 100 + 'vw';
    c.style.animationDuration = 2.2 + Math.random() * 2.2 + 's';
    c.style.animationDelay = Math.random() * 0.8 + 's';
    box.appendChild(c);
    setTimeout(() => c.remove(), 5500);
  }
}
