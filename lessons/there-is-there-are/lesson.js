'use strict';

const affirmative = ['There is', 'There are'];
const negative = ['There isn’t', 'There aren’t'];
const questions = ['Is there', 'Are there'];
const answers = ['Yes, there is.', 'No, there isn’t.', 'Yes, there are.', 'No, there aren’t.'];
const mixedForms = [...affirmative, ...negative];

const exercises = {
  positive: [affirmative, [
    ['… a desk.', 'There is'], ['… some flowers.', 'There are'],
    ['… two mirrors.', 'There are'], ['… a ball.', 'There is'],
    ['… a lamp.', 'There is'], ['… two windows.', 'There are'],
    ['… some toys.', 'There are'], ['… a cupboard.', 'There is']
  ]],
  negative: [negative, [
    ['… a guitar.', 'There isn’t'], ['… any books.', 'There aren’t'],
    ['… a phone.', 'There isn’t'], ['… any children.', 'There aren’t'],
    ['… a bag.', 'There isn’t'], ['… any shoes.', 'There aren’t']
  ]],
  memory: [['True', 'False'], [
    ['There’s a dog.', 'False', 'There isn’t a dog.'],
    ['There are six chairs.', 'True'],
    ['There isn’t a computer.', 'False', 'There’s a computer.'],
    ['There aren’t any flowers.', 'False', 'There are some flowers.']
  ]],
  bagQuestion: [null, [
    ['… a phone?', 'Is there'], ['… a banana?', 'Is there'],
    ['… any pencils?', 'Are there'], ['… a ruler?', 'Is there'],
    ['… any apples?', 'Are there'], ['… any books?', 'Are there']
  ]],
  bagAnswer: [answers, [
    ['Is there a phone?', answers[1]], ['Is there a banana?', answers[0]],
    ['Are there any pencils?', answers[2]], ['Is there a ruler?', answers[1]],
    ['Are there any apples?', answers[3]], ['Are there any books?', answers[2]]
  ]],
  reverse: [null, [
    ['No, there isn’t a computer in my bedroom. (a computer / your bedroom)', 'Is there a computer in your bedroom?'],
    ['Yes, there are shoes in the cupboard. (any shoes / the cupboard)', ['Are there any shoes in the cupboard?', 'Are there shoes in the cupboard?']],
    ['No, there aren’t any flowers on the table. (any flowers / the table)', ['Are there any flowers on the table?', 'Are there flowers on the table?']],
    ['Yes, there’s a sofa in her room. (a sofa / her room)', 'Is there a sofa in her room?'],
    ['No, there isn’t an apple in that bag. (an apple / that bag)', 'Is there an apple in that bag?'],
    ['Yes, there’s a new teacher in their class. (a new teacher / their class)', 'Is there a new teacher in their class?']
  ]],
  listening: [['✓ Есть', '✗ Нет'], [
    ['a bed', '✓ Есть'], ['a wardrobe', '✓ Есть'], ['chairs', '✗ Нет'],
    ['a desk', '✗ Нет'], ['a small table', '✓ Есть'], ['clocks', '✓ Есть'],
    ['a mirror', '✓ Есть'], ['pictures', '✓ Есть'], ['a cupboard', '✓ Есть'],
    ['books', '✓ Есть'], ['toys', '✓ Есть'], ['a computer', '✗ Нет'],
    ['a television', '✗ Нет']
  ]],
  mixed: [null, [
    ['In Ann’s room, … a wardrobe.', 'There is'],
    ['… any chairs.', 'There aren’t'], ['… a desk.', 'There isn’t'],
    ['But … a small table.', 'There is'], ['… two clocks.', 'There are'],
    ['On the wall, … a mirror.', 'There is'], ['… some pictures, too.', 'There are'],
    ['… a cupboard.', 'There is'], ['… some books and toys in it.', 'There are'],
    ['But … a computer.', 'There isn’t'], ['And … a television.', 'There isn’t']
  ]],
  houseChoice: [['Левый', 'Средний', 'Правый'], [['Какой дом описан?', 'Левый']]],
  dialogue: [[...questions, ...answers, ...mixedForms], [
    ['A: … two bathrooms?', 'Are there'],
    ['B: … We’ve got one bathroom.', 'No, there aren’t.'],
    ['A: What is there downstairs? B: … three rooms.', 'There are'],
    ['B: … a living room.', 'There is'], ['B: … a small dining room, too.', 'There is'],
    ['B: … a kitchen.', 'There is'], ['A: … a garden?', 'Is there'],
    ['B: … It’s small, but there are some flowers.', 'Yes, there is.'],
    ['B: … any trees.', 'There aren’t']
  ]],
  contrast: [[['It’s', 'There’s'], ['They’re', 'There are'], ['It isn’t', 'There isn’t'],
    ['They’re', 'There are'], ['They aren’t', 'There aren’t'],
    ['It’s', 'There’s'], ['It’s', 'There’s'], ['They’re', 'There are']], [
    ['… a pen on the desk.', 'There’s'],
    ['… twelve years old.', 'They’re'],
    ['… a clock in this room.', 'There isn’t'],
    ['… thirty people in my class.', 'There are'],
    ['… any tigers in Africa.', 'There aren’t'],
    ['… raining today.', 'It’s'], ['… a phone on the desk.', 'There’s'],
    ['Anna and Max are from Canada. … Canadian.', 'They’re']
  ], true],
  edit: [null, [
    ['Are trees in your garden?', ['Are there any trees in your garden?', 'Are there trees in your garden?']],
    ['They are five apples on the table.', 'There are five apples on the table.'],
    ['Isn’t a table in the kitchen. (отрицание)', 'There isn’t a table in the kitchen.'],
    ['There some pens on the desk.', 'There are some pens on the desk.'],
    ['There’s a spider on the sofa? (вопрос)', 'Is there a spider on the sofa?'],
    ['Are there two guitars? — No, there isn’t. (исправь только ответ)', 'No, there aren’t.'],
    ['There’s children in the park.', ['There are children in the park.', 'There are some children in the park.']],
    ['Is there a phone in the bag? — No, it isn’t. (исправь только ответ)', 'No, there isn’t.']
  ]]
};

function normalize(text) {
  return text.toLowerCase().replace(/[’‘]/g, "'")
    .replace(/\bthere's\b/g, 'there is').replace(/\bisn't\b/g, 'is not')
    .replace(/\baren't\b/g, 'are not').replace(/[.,?!]/g, '').trim().replace(/\s+/g, ' ');
}

function element(tag, value = '', className = '') {
  const node = document.createElement(tag);
  node.textContent = value;
  node.className = className;
  return node;
}

for (const [id, [options, items, individualOptions]] of Object.entries(exercises)) {
  const form = element('form');
  document.getElementById(id).append(form);
  const fields = items.map(([prompt, solution, explanation], index) => {
    const row = element('div', '', 'row');
    const label = element('label', prompt);
    const field = element(options ? 'select' : 'input');
    const feedback = element('small', '', 'feedback');
    field.id = id + '-' + index;
    label.htmlFor = field.id;
    feedback.id = field.id + '-feedback';
    feedback.setAttribute('aria-live', 'polite');
    field.setAttribute('aria-describedby', feedback.id);

    if (options) {
      field.add(new Option('Выбери вариант', ''));
      for (const option of individualOptions ? options[index] : options) {
        field.add(new Option(option, option));
      }
    } else {
      field.type = 'text';
      field.autocomplete = 'off';
      field.lang = 'en';
    }
    row.append(label, field, feedback);
    form.append(row);
    return {field, feedback, accepted: [].concat(solution), explanation};
  });

  const actions = element('div', '', 'actions');
  const check = element('button', 'Проверить', 'primary');
  check.type = 'submit';
  const reset = element('button', 'Сбросить');
  reset.type = 'reset';
  const summary = element('p', '', 'summary');
  summary.setAttribute('role', 'status');
  actions.append(check, reset);
  form.append(actions, summary);

  form.addEventListener('submit', event => {
    event.preventDefault();
    let correct = 0;
    for (const {field, feedback, accepted, explanation} of fields) {
      const match = accepted.some(value => normalize(value) === normalize(field.value));
      if (match) correct += 1;
      feedback.textContent = !field.value.trim() ? 'Заполни ответ.' :
        match ? (explanation || 'Верно') : 'Правильный вариант: ' + accepted[0];
      feedback.className = 'feedback ' + (match ? 'ok' : 'bad');
    }
    summary.textContent = 'Верно: ' + correct + ' из ' + fields.length;
  });
  form.addEventListener('reset', () => {
    for (const {feedback} of fields) feedback.textContent = '';
    summary.textContent = '';
  });
}

const scripts = {
  ann: "In my room, there’s a bed and there’s a wardrobe for my clothes. There aren’t any chairs and there isn’t a desk, but there’s a small table. There are two clocks, one on the table and one on the wall. On the wall, there’s also a mirror and there are some pictures. There’s a cupboard and there are some books and toys in it. But there isn’t a computer and there isn’t a television.",
  house: "Downstairs, there are three rooms. On the left, there’s a kitchen. In the middle, there’s a small dining room. On the right, there’s a living room. In the living room, there’s a pink sofa."
};
for (const node of document.querySelectorAll('[data-script]')) {
  node.textContent = scripts[node.dataset.script];
}
for (const button of document.querySelectorAll('button[data-audio]')) {
  button.addEventListener('click', () => {
    const status = button.closest('.card').querySelector('.audio-status');
    if (!('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window)) {
      status.textContent = 'Озвучка недоступна. Открой текст аудио.';
      return;
    }
    window.speechSynthesis.cancel();
    for (const node of document.querySelectorAll('.audio-status')) node.textContent = '';
    if (button.dataset.audio === 'stop') return;

    const utterance = new SpeechSynthesisUtterance(scripts[button.dataset.audio]);
    utterance.lang = 'en-GB';
    utterance.rate = 0.84;
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(item => item.lang === 'en-GB') ||
      voices.find(item => /^en[-_]/i.test(item.lang));
    if (voice) utterance.voice = voice;
    utterance.onstart = () => { status.textContent = 'Идёт озвучка…'; };
    utterance.onend = () => { status.textContent = ''; };
    utterance.onerror = event => {
      if (!['canceled', 'interrupted'].includes(event.error)) {
        status.textContent = 'Не удалось воспроизвести. Открой текст аудио.';
      }
    };
    window.speechSynthesis.speak(utterance);
  });
}

const writing = document.getElementById('writing');
const writingStatus = document.getElementById('writing-status');
try {
  writing.value = localStorage.getItem('there-lesson-writing') || '';
} catch {}
writing.addEventListener('input', () => {
  try {
    localStorage.setItem('there-lesson-writing', writing.value);
    writingStatus.textContent = 'Черновик сохранён в этом браузере.';
  } catch {
    writingStatus.textContent = 'В этом браузере черновик не сохраняется.';
  }
});

const pictureModal = document.querySelector('.picture-modal');
if (pictureModal && typeof pictureModal.showModal === 'function') {
  const fullPicture = pictureModal.querySelector('img');
  let pictureTrigger;
  for (const link of document.querySelectorAll('.image-link')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      pictureTrigger = link;
      fullPicture.src = link.href;
      fullPicture.alt = link.querySelector('img').alt;
      pictureModal.showModal();
    });
  }
  pictureModal.addEventListener('click', event => {
    if (event.target === pictureModal) pictureModal.close();
  });
  pictureModal.addEventListener('close', () => pictureTrigger?.focus());
}
