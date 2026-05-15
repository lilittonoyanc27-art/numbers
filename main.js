import './index.css';

const lessons = [
  {
    id: 'saludos',
    icon: '👋',
    title: 'Ողջույններ',
    subtitle: 'Առաջին խոսքերը և քաղաքավարություն',
    tip: 'Իսպաներենում հարցական նախադասությունը սկսվում է բացվող նշանով՝ ¿Qué tal?',
    words: [
      { hy: 'Բարև', es: 'Hola', hint: 'օ-լա' },
      { hy: 'Բարի լույս', es: 'Buenos días', hint: 'բուենոս դիաս' },
      { hy: 'Բարի երեկո', es: 'Buenas noches', hint: 'բուենաս նոչես' },
      { hy: 'Ցտեսություն', es: 'Adiós', hint: 'ադիոս' },
      { hy: 'Խնդրում եմ', es: 'Por favor', hint: 'պոր ֆավոր' },
      { hy: 'Շնորհակալություն', es: 'Gracias', hint: 'գրասիաս' },
      { hy: 'Ներողություն', es: 'Perdón', hint: 'պերդոն' },
      { hy: 'Ինչպե՞ս ես', es: '¿Cómo estás?', hint: 'կոմո էստաս' },
    ],
  },
  {
    id: 'aula',
    icon: '🎒',
    title: 'Դասարանում',
    subtitle: 'Ա1 բառեր ուսման համար',
    tip: 'El / la օգնում են հասկանալ բառի սեռը. el libro, la mesa:',
    words: [
      { hy: 'Գիրք', es: 'El libro', hint: 'էլ լիբրո' },
      { hy: 'Գրիչ', es: 'El bolígrafo', hint: 'էլ բոլիգրաֆո' },
      { hy: 'Տետր', es: 'El cuaderno', hint: 'էլ կուադեռնո' },
      { hy: 'Սեղան', es: 'La mesa', hint: 'լա մեբա' },
      { hy: 'Աթոռ', es: 'La silla', hint: 'լա սիյա' },
      { hy: 'Դպրոց', es: 'La escuela', hint: 'լա էսկուելա' },
      { hy: 'Ուսուցիչ', es: 'El profesor', hint: 'էլ պրոֆեսոր' },
      { hy: 'Աշակերտ', es: 'El estudiante', hint: 'էլ էստուդիանտե' },
    ],
  },
  {
    id: 'numeros',
    icon: '🔢',
    title: 'Թվեր',
    subtitle: '0-ից 20 և հիմնական տասնյակներ',
    tip: '16-19 թվերը միանում են diez + y + թիվ գաղափարից՝ dieciséis:',
    words: [
      { hy: 'Զրո', es: 'Cero', hint: 'սերո' },
      { hy: 'Մեկ', es: 'Uno', hint: 'ունո' },
      { hy: 'Երկու', es: 'Dos', hint: 'դոս' },
      { hy: 'Երեք', es: 'Tres', hint: 'տրես' },
      { hy: 'Չորս', es: 'Cuatro', hint: 'կուատրո' },
      { hy: 'Հինգ', es: 'Cinco', hint: 'սինկո' },
      { hy: 'Տասը', es: 'Diez', hint: 'դիես' },
      { hy: 'Քսան', es: 'Veinte', hint: 'բեյնտե' },
    ],
  },
  {
    id: 'colores',
    icon: '🎨',
    title: 'Գույներ',
    subtitle: 'Նկարագրում ենք առարկաները',
    tip: 'Գույները հաճախ փոխվում են ըստ սեռի և թվի՝ rojo/roja, blancos/blancas:',
    words: [
      { hy: 'Կարմիր', es: 'Rojo', hint: 'ռոխո' },
      { hy: 'Կապույտ', es: 'Azul', hint: 'ասուլ' },
      { hy: 'Կանաչ', es: 'Verde', hint: 'բերդե' },
      { hy: 'Դեղին', es: 'Amarillo', hint: 'ամարիյո' },
      { hy: 'Սև', es: 'Negro', hint: 'նեգրո' },
      { hy: 'Սպիտակ', es: 'Blanco', hint: 'բլանկո' },
      { hy: 'Վարդագույն', es: 'Rosa', hint: 'ռոսա' },
      { hy: 'Շագանակագույն', es: 'Marrón', hint: 'մարոն' },
    ],
  },
  {
    id: 'familia',
    icon: '👨‍👩‍👧',
    title: 'Ընտանիք',
    subtitle: 'Մարդիկ և հարաբերություններ',
    tip: 'Mi նշանակում է «իմ»՝ mi madre, mi hermano:',
    words: [
      { hy: 'Մայր', es: 'La madre', hint: 'լա մադրե' },
      { hy: 'Հայր', es: 'El padre', hint: 'էլ պադրե' },
      { hy: 'Եղբայր', es: 'El hermano', hint: 'էլ էրմանո' },
      { hy: 'Քույր', es: 'La hermana', hint: 'լա էրմանաւ' },
      { hy: 'Ընտանիք', es: 'La familia', hint: 'լա ֆամիլիա' },
      { hy: 'Ընկեր', es: 'El amigo', hint: 'էլ ամիգո' },
      { hy: 'Երեխա', es: 'El niño', hint: 'էլ նինյո' },
      { hy: 'Տատիկ', es: 'La abuela', hint: 'լա աբուելա' },
    ],
  },
  {
    id: 'comida',
    icon: '🍎',
    title: 'Ուտելիք',
    subtitle: 'Պատվիրում և ասում ենք ինչ ենք սիրում',
    tip: 'Me gusta նշանակում է «ինձ դուր է գալիս»՝ Me gusta el café:',
    words: [
      { hy: 'Ջուր', es: 'El agua', hint: 'էլ ագուա' },
      { hy: 'Հաց', es: 'El pan', hint: 'էլ պան' },
      { hy: 'Խնձոր', es: 'La manzana', hint: 'լա մանսանա' },
      { hy: 'Կաթ', es: 'La leche', hint: 'լա լեչե' },
      { hy: 'Սուրճ', es: 'El café', hint: 'էլ կաֆե' },
      { hy: 'Պանիր', es: 'El queso', hint: 'էլ կեսո' },
      { hy: 'Բրինձ', es: 'El arroz', hint: 'էլ արոս' },
      { hy: 'Աղցան', es: 'La ensalada', hint: 'լա էնսալադա' },
    ],
  },
  {
    id: 'dias',
    icon: '📅',
    title: 'Օրեր և ժամանակ',
    subtitle: 'Շաբաթ, այսօր, վաղը',
    tip: 'Շաբաթվա օրերը իսպաներեն սովորաբար փոքրատառ են գրվում:',
    words: [
      { hy: 'Երկուշաբթի', es: 'Lunes', hint: 'լունես' },
      { hy: 'Երեքշաբթի', es: 'Martes', hint: 'մարտես' },
      { hy: 'Չորեքշաբթի', es: 'Miércoles', hint: 'միերկոլես' },
      { hy: 'Հինգշաբթի', es: 'Jueves', hint: 'խուեբես' },
      { hy: 'Ուրբաթ', es: 'Viernes', hint: 'բիերնես' },
      { hy: 'Շաբաթ', es: 'Sábado', hint: 'սաբադո' },
      { hy: 'Կիրակի', es: 'Domingo', hint: 'դոմինգո' },
      { hy: 'Այսօր', es: 'Hoy', hint: 'ոյ' },
    ],
  },
  {
    id: 'verbos',
    icon: '🏃',
    title: 'Ա1 բայեր',
    subtitle: 'Գործողություններ ամեն օր',
    tip: 'Quiero + բայ նշանակում է «ուզում եմ ...»՝ Quiero comer:',
    words: [
      { hy: 'Լինել', es: 'Ser', hint: 'սեր' },
      { hy: 'Ունենալ', es: 'Tener', hint: 'տեներ' },
      { hy: 'Գնալ', es: 'Ir', hint: 'իր' },
      { hy: 'Ուտել', es: 'Comer', hint: 'կոմեր' },
      { hy: 'Խմել', es: 'Beber', hint: 'բեբեր' },
      { hy: 'Ապրել', es: 'Vivir', hint: 'բիբիր' },
      { hy: 'Խոսել', es: 'Hablar', hint: 'աբլար' },
      { hy: 'Սիրել', es: 'Amar', hint: 'ամար' },
    ],
  },
  {
    id: 'frases',
    icon: '💬',
    title: 'Օգտակար արտահայտություններ',
    subtitle: 'Փոքր երկխոսություններ Ա1-ի համար',
    tip: 'No entiendo նշանակում է «չեմ հասկանում». շատ օգտակար է դասարանում:',
    words: [
      { hy: 'Իմ անունն է...', es: 'Me llamo...', hint: 'մե յամո' },
      { hy: 'Ես Հայաստանից եմ', es: 'Soy de Armenia', hint: 'սոյ դե արմենիա' },
      { hy: 'Ես չեմ հասկանում', es: 'No entiendo', hint: 'նո էնտիենդո' },
      { hy: 'Կրկնեք, խնդրում եմ', es: 'Repite, por favor', hint: 'ռեպիտե պոր ֆավոր' },
      { hy: 'Որքա՞ն արժե', es: '¿Cuánto cuesta?', hint: 'կուանտո կուեստա' },
      { hy: 'Ես ուզում եմ ջուր', es: 'Quiero agua', hint: 'կիերո ագուա' },
      { hy: 'Շատ հաճելի է', es: 'Mucho gusto', hint: 'մուչո գուստո' },
      { hy: 'Որտե՞ղ է զուգարանը', es: '¿Dónde está el baño?', hint: 'դոնդե էստա էլ բանյո' },
    ],
  },
];

const achievements = [
  { key: 'lesson', icon: '📚', text: 'Բացիր առաջին դասը' },
  { key: 'quiz10', icon: '🎯', text: 'Հավաքիր 10 միավոր' },
  { key: 'streak5', icon: '🔥', text: '5 ճիշտ պատասխան անընդմեջ' },
  { key: 'typing', icon: '⌨️', text: 'Հաղթիր գրելու խաղում' },
];

const state = {
  lessonId: lessons[0].id,
  game: 'quiz',
  score: Number(localStorage.getItem('score') || 0),
  streak: Number(localStorage.getItem('streak') || 0),
  learned: JSON.parse(localStorage.getItem('learned') || '[]'),
  badges: JSON.parse(localStorage.getItem('badges') || '[]'),
  quiz: null,
  flashIndex: 0,
  flipped: false,
  match: null,
  typeItem: null,
  message: 'Ընտրիր դասը և սկսիր խաղալ:',
};

const $ = (selector) => document.querySelector(selector);
const shuffle = (items) => [...items].sort(() => Math.random() - 0.5);
const normalize = (value) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f¿?¡!.,]/g, '').trim();
const currentLesson = () => lessons.find((lesson) => lesson.id === state.lessonId) || lessons[0];
const allWords = () => lessons.flatMap((lesson) => lesson.words.map((word) => ({ ...word, lessonTitle: lesson.title })));

function save() {
  localStorage.setItem('score', state.score);
  localStorage.setItem('streak', state.streak);
  localStorage.setItem('learned', JSON.stringify(state.learned));
  localStorage.setItem('badges', JSON.stringify(state.badges));
}

function addBadge(key) {
  if (!state.badges.includes(key)) {
    state.badges.push(key);
    state.message = `Նոր նվաճում՝ ${achievements.find((item) => item.key === key).text}`;
  }
}

function markLearned(word) {
  const id = `${state.lessonId}:${word.es}`;
  if (!state.learned.includes(id)) state.learned.push(id);
}

function reward(points, word) {
  state.score += points;
  state.streak += 1;
  if (word) markLearned(word);
  if (state.score >= 10) addBadge('quiz10');
  if (state.streak >= 5) addBadge('streak5');
  save();
}

function miss() {
  state.streak = 0;
  save();
}

function speak(text) {
  if (!('speechSynthesis' in window)) {
    state.message = 'Ձայնը հասանելի չէ այս դիտարկիչում:';
    renderStats();
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'es-ES';
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}

function render() {
  renderLessons();
  renderStats();
  renderLessonDetail();
  renderGameTabs();
  renderGame();
}

function renderLessons() {
  const list = $('#lessonList');
  list.innerHTML = lessons.map((lesson, index) => `
    <button class="lesson-card ${lesson.id === state.lessonId ? 'active' : ''}" data-lesson="${lesson.id}">
      <span class="lesson-number">${index + 1}</span>
      <span class="lesson-icon">${lesson.icon}</span>
      <span><strong>${lesson.title}</strong><small>${lesson.subtitle}</small></span>
    </button>
  `).join('');
}

function renderStats() {
  const wordsCount = allWords().length;
  $('#score').textContent = state.score;
  $('#streak').textContent = state.streak;
  $('#learned').textContent = `${state.learned.length}/${wordsCount}`;
  $('#progressBar').style.width = `${Math.min(100, (state.learned.length / wordsCount) * 100)}%`;
  $('#message').textContent = state.message;
  $('#badges').innerHTML = achievements.map((badge) => `
    <span class="badge ${state.badges.includes(badge.key) ? 'earned' : ''}" title="${badge.text}">${badge.icon}</span>
  `).join('');
}

function renderLessonDetail() {
  const lesson = currentLesson();
  $('#lessonTitle').textContent = `${lesson.icon} ${lesson.title}`;
  $('#lessonSubtitle').textContent = lesson.subtitle;
  $('#lessonTip').textContent = lesson.tip;
  $('#wordGrid').innerHTML = lesson.words.map((word) => `
    <article class="word-card">
      <div>
        <small>հայերեն</small>
        <h3>${word.hy}</h3>
      </div>
      <div>
        <small>español</small>
        <strong>${word.es}</strong>
        <em>${word.hint}</em>
      </div>
      <button class="sound" data-say="${word.es}" aria-label="Լսել ${word.es}">🔊</button>
    </article>
  `).join('');
}

function renderGameTabs() {
  $('#gameTabs').innerHTML = [
    ['quiz', 'Թեստ'],
    ['flash', 'Քարտեր'],
    ['match', 'Զույգեր'],
    ['typing', 'Գրել'],
    ['listen', 'Լսել'],
  ].map(([id, label]) => `<button class="tab ${state.game === id ? 'active' : ''}" data-game="${id}">${label}</button>`).join('');
}

function startQuiz() {
  const lessonWords = currentLesson().words;
  const answer = shuffle(lessonWords)[0];
  const options = shuffle([answer, ...shuffle(allWords().filter((word) => word.es !== answer.es)).slice(0, 3)]);
  state.quiz = { answer, options, checked: false, selected: null, ok: null };
}

function renderGame() {
  if (state.game === 'quiz') renderQuiz();
  if (state.game === 'flash') renderFlash();
  if (state.game === 'match') renderMatch();
  if (state.game === 'typing') renderTyping();
  if (state.game === 'listen') renderListen();
}

function renderQuiz() {
  if (!state.quiz) startQuiz();
  const quiz = state.quiz;
  $('#gameArea').innerHTML = `
    <div class="game-panel">
      <p class="eyebrow">Թարգմանիր իսպաներեն</p>
      <h2>${quiz.answer.hy}</h2>
      <div class="options">
        ${quiz.options.map((option) => `<button class="option ${quiz.selected === option.es ? 'selected' : ''} ${quiz.checked && option.es === quiz.answer.es ? 'right' : ''} ${quiz.checked && quiz.selected === option.es && option.es !== quiz.answer.es ? 'wrong' : ''}" data-answer="${option.es}">${option.es}<small>${option.hint}</small></button>`).join('')}
      </div>
      <div class="actions">
        <button class="primary" id="checkQuiz" ${quiz.selected ? '' : 'disabled'}>${quiz.checked ? 'Հաջորդ հարցը' : 'Ստուգել'}</button>
        <button class="ghost" data-say="${quiz.answer.es}">Լսել 🔊</button>
      </div>
    </div>
  `;
}

function renderFlash() {
  const words = currentLesson().words;
  const word = words[state.flashIndex % words.length];
  $('#gameArea').innerHTML = `
    <div class="game-panel flash-wrap">
      <p class="eyebrow">Սեղմիր քարտը՝ շրջելու համար</p>
      <button class="flash-card ${state.flipped ? 'flipped' : ''}" id="flipCard">
        <span>${state.flipped ? word.es : word.hy}</span>
        <small>${state.flipped ? word.hint : 'հայերեն → español'}</small>
      </button>
      <div class="actions">
        <button class="ghost" id="prevFlash">Նախորդ</button>
        <button class="primary" id="knowFlash">Գիտեմ</button>
        <button class="ghost" id="nextFlash">Հաջորդ</button>
      </div>
    </div>
  `;
}

function startMatch() {
  const words = shuffle(currentLesson().words).slice(0, 6);
  state.match = { words, cards: shuffle([...words.map((word) => ({ type: 'hy', value: word.hy, key: word.es })), ...words.map((word) => ({ type: 'es', value: word.es, key: word.es }))]), open: [], done: [] };
}

function renderMatch() {
  if (!state.match) startMatch();
  const match = state.match;
  $('#gameArea').innerHTML = `
    <div class="game-panel">
      <p class="eyebrow">Գտիր հայերեն-իսպաներեն զույգերը</p>
      <div class="match-grid">
        ${match.cards.map((card, index) => `<button class="match-card ${match.done.includes(card.key) ? 'done' : ''} ${match.open.includes(index) ? 'open' : ''}" data-card="${index}">${card.value}<small>${card.type === 'hy' ? 'հայ.' : 'esp.'}</small></button>`).join('')}
      </div>
      <div class="actions"><button class="ghost" id="restartMatch">Նոր զույգեր</button></div>
    </div>
  `;
}

function newTypeItem() {
  state.typeItem = shuffle(currentLesson().words)[0];
}

function renderTyping() {
  if (!state.typeItem) newTypeItem();
  $('#gameArea').innerHTML = `
    <div class="game-panel">
      <p class="eyebrow">Գրիր իսպաներեն թարգմանությունը</p>
      <h2>${state.typeItem.hy}</h2>
      <label class="input-label">Քո պատասխանը</label>
      <input id="typeAnswer" class="text-input" autocomplete="off" placeholder="օր. Hola" />
      <div class="actions">
        <button class="primary" id="checkTyping">Ստուգել</button>
        <button class="ghost" id="hintTyping">Հուշում՝ ${state.typeItem.hint}</button>
      </div>
    </div>
  `;
  $('#typeAnswer').focus();
}

function renderListen() {
  const word = shuffle(currentLesson().words)[0];
  state.quiz = { answer: word, options: shuffle([word, ...shuffle(allWords().filter((item) => item.es !== word.es)).slice(0, 3)]), selected: null, checked: false, ok: null };
  $('#gameArea').innerHTML = `
    <div class="game-panel">
      <p class="eyebrow">Լսիր և ընտրիր հայերեն իմաստը</p>
      <button class="listen-button" data-say="${word.es}">🔊 Լսել իսպաներեն բառը</button>
      <div class="options">
        ${state.quiz.options.map((option) => `<button class="listen-option" data-listen="${option.es}">${option.hy}</button>`).join('')}
      </div>
    </div>
  `;
}

function chooseLesson(id) {
  state.lessonId = id;
  state.quiz = null;
  state.match = null;
  state.typeItem = null;
  state.flashIndex = 0;
  state.flipped = false;
  addBadge('lesson');
  save();
  render();
}

function chooseGame(id) {
  state.game = id;
  state.quiz = null;
  state.match = null;
  state.typeItem = null;
  state.message = 'Խաղը պատրաստ է:';
  renderGameTabs();
  renderGame();
  renderStats();
}

document.addEventListener('click', (event) => {
  const lessonButton = event.target.closest('[data-lesson]');
  if (lessonButton) chooseLesson(lessonButton.dataset.lesson);

  const gameButton = event.target.closest('[data-game]');
  if (gameButton) chooseGame(gameButton.dataset.game);

  const sayButton = event.target.closest('[data-say]');
  if (sayButton) speak(sayButton.dataset.say);

  const answerButton = event.target.closest('[data-answer]');
  if (answerButton && state.quiz && !state.quiz.checked) {
    state.quiz.selected = answerButton.dataset.answer;
    renderQuiz();
  }

  if (event.target.id === 'checkQuiz' && state.quiz) {
    if (state.quiz.checked) {
      state.quiz = null;
      renderQuiz();
      return;
    }
    state.quiz.checked = true;
    state.quiz.ok = state.quiz.selected === state.quiz.answer.es;
    if (state.quiz.ok) {
      reward(2, state.quiz.answer);
      state.message = 'Ճիշտ է. շարունակիր նույն տեմպով:';
    } else {
      miss();
      state.message = `Սխալ է. ճիշտ պատասխանը՝ ${state.quiz.answer.es}`;
    }
    renderQuiz();
    renderStats();
  }

  if (event.target.id === 'flipCard') {
    state.flipped = !state.flipped;
    renderFlash();
  }
  if (event.target.id === 'prevFlash') {
    state.flashIndex = Math.max(0, state.flashIndex - 1);
    state.flipped = false;
    renderFlash();
  }
  if (event.target.id === 'nextFlash') {
    state.flashIndex += 1;
    state.flipped = false;
    renderFlash();
  }
  if (event.target.id === 'knowFlash') {
    const word = currentLesson().words[state.flashIndex % currentLesson().words.length];
    reward(1, word);
    state.flashIndex += 1;
    state.flipped = false;
    state.message = 'Բառը ավելացվեց սովորածների մեջ:';
    renderFlash();
    renderStats();
  }

  const cardButton = event.target.closest('[data-card]');
  if (cardButton && state.match) {
    const index = Number(cardButton.dataset.card);
    const match = state.match;
    const card = match.cards[index];
    if (match.done.includes(card.key) || match.open.includes(index) || match.open.length === 2) return;
    match.open.push(index);
    if (match.open.length === 2) {
      const [first, second] = match.open.map((i) => match.cards[i]);
      if (first.key === second.key && first.type !== second.type) {
        match.done.push(first.key);
        reward(1, currentLesson().words.find((word) => word.es === first.key));
        match.open = [];
        state.message = 'Զույգը ճիշտ է:';
      } else {
        miss();
        state.message = 'Փորձիր ուրիշ զույգ:';
        setTimeout(() => {
          if (state.match) {
            state.match.open = [];
            renderMatch();
          }
        }, 700);
      }
    }
    renderMatch();
    renderStats();
  }
  if (event.target.id === 'restartMatch') {
    startMatch();
    renderMatch();
  }

  if (event.target.id === 'checkTyping') {
    const value = $('#typeAnswer').value;
    if (normalize(value) === normalize(state.typeItem.es)) {
      reward(3, state.typeItem);
      addBadge('typing');
      state.message = 'Գերազանց գրեցիր:';
      newTypeItem();
      renderTyping();
    } else {
      miss();
      state.message = `Փորձիր նորից. հուշում՝ ${state.typeItem.hint}`;
    }
    renderStats();
  }
  if (event.target.id === 'hintTyping') {
    speak(state.typeItem.es);
  }

  const listenOption = event.target.closest('[data-listen]');
  if (listenOption && state.quiz) {
    if (listenOption.dataset.listen === state.quiz.answer.es) {
      reward(2, state.quiz.answer);
      state.message = 'Լսելով ճիշտ ճանաչեցիր:';
    } else {
      miss();
      state.message = `Սխալ է. լսված բառը՝ ${state.quiz.answer.es}`;
    }
    renderStats();
    renderListen();
  }
});

$('#reset').addEventListener('click', () => {
  localStorage.clear();
  state.score = 0;
  state.streak = 0;
  state.learned = [];
  state.badges = [];
  state.message = 'Առաջընթացը մաքրված է:';
  renderStats();
});

render();
