const stages = [
 ['Homework Check','0–4 мин'], ['Revision','4–8 мин'], ['New Vocabulary — Appearance','8–13 мин'],
 ['Vocabulary Practice','13–18 мин'], ['Brain Break','18–20 мин'], ['Sentence Patterns','20–24 мин'],
 ['Sentence Patterns Practice','24–30 мин'], ['Brain Break','30–32 мин'],
 ['Reading — My Family Photo','32–36 мин'], ['Speaking — Describe the Photos','36–39 мин'], ['Reflection','39–40 мин']
];
const patterns = [
 ['I','Я','I am','happy','🙋‍♀️','mum'], ['he','Он','He is','tall','👦','ben'],
 ['she','Она','She is','kind','👧','beautiful'], ['we','Мы','We are','happy','👭','selfie'],
 ['they','Они','They are','kind','👫','they']
];
const vocabulary = [
 ['tall','высокий','He is tall.','Он высокий.'], ['short','невысокий','He is short.','Он невысокий.'],
 ['young','молодой','She is young.','Она молодая.'], ['old','пожилой','He is old.','Он пожилой.'],
 ['beautiful','красивый','She is beautiful.','Она красивая.']
];
const revision = [['бабушка','grandmother'],['забавный','funny'],['дедушка','grandfather'],['добрый','kind'],['семья','family'],['умный','clever'],['сестра','sister'],['брат','brother']];
const descriptions = [
 ['Она красивая.',2,'beautiful'], ['Он высокий.',1,'tall'], ['Мы счастливые.',3,'happy'],
 ['Они добрые.',4,'kind'], ['Я умная.',0,'clever'], ['Она молодая.',2,'young'],
 ['Они забавные.',4,'funny'], ['Он невысокий.',1,'short']
];
const story = [
 'Hello! I am Emma. I am eleven.',
 'Anna is my mother. She is beautiful.',
 'Ben is my father. He is tall.',
 'Tom is my brother. He is clever.',
 'Mary is my grandmother. Sam is my grandfather. They are old. They are kind.',
 'Tom and I are happy. We are young!'
];
const yesNo = [
 ['Emma is eleven.','Yes'], ['Anna is beautiful.','Yes'], ['Ben is short.','No'],
 ['Tom is old.','No'], ['Mary and Sam are kind.','Yes'], ['Tom and Emma are young.','Yes']
];
const lesson = document.querySelector('#lesson');
const nav = document.querySelector('nav');
const back = document.querySelector('#back');
const next = document.querySelector('#next');
const button = (label, attrs = '') => '<button type="button" '+attrs+'>'+label+'</button>';
const assetKeys = {beautiful:'mum'};
const picture = (key, alt) => '<img class="photo" src="'+(assetKeys[key]??key)+'.webp" alt="'+alt+'">';
const task = (title, body, cls = '') => '<article class="'+cls+'"><h3 lang="en">'+title+'</h3>'+body+'</article>';
const audio = (word, label = 'Послушать') => button(label,'data-say="'+word+'"');
const feedback = '<p class="feedback" aria-live="polite"></p>';
const reveal = (label, answer) => '<details><summary>'+label+'</summary><p lang="en">'+answer+'</p></details>';
const cards = items => '<div class="grid">'+items.map(([ru,en])=>'<div class="card"><strong>'+ru+'</strong>'+reveal('Remember',en)+'</div>').join('')+'</div>';
const gallery = items => '<div class="grid">'+items.map(([key,alt,words,answer])=>'<div class="card">'+picture(key,alt)+'<p lang="en">'+words+'</p>'+reveal('Образец',answer)+'</div>').join('')+'</div>';
const choices = (options, correct) => '<div class="choices">'+options.map(opt=>button(opt,'data-correct="'+(opt===correct)+'"')).join('')+'</div>'+feedback;
const phrase = (n, word) => patterns[n][2]+' '+word+'.';
const appearance = () => '<div class="grid">'+vocabulary.map(([word,ru,en,translation])=>'<div class="card">'+picture(word,ru)+'<h3 lang="en">'+word+'</h3><p>'+ru+'</p><p lang="en"><strong>'+en+'</strong><br><span lang="ru">'+translation+'</span></p>'+audio(word)+'</div>').join('')+'</div>';
const listening = ['short','old','tall','young'];
let listenIndex = 0;
function listenTask(){
 return '<p>Послушай слово и выбери подходящую картинку.</p>'+audio(listening[listenIndex])+' '+button('Другое слово','data-listen')+
 '<div class="grid choices">'+['tall','short','young','old'].map((key,i)=>button(picture(key,'')+String.fromCharCode(65+i),'data-correct="'+(key===listening[listenIndex])+'"')).join('')+'</div>'+feedback+
 '<p>Теперь поменяйтесь ролями. Ученица называет слово, преподаватель показывает картинку.</p>';
}
function matching(){
 const russian = [3,4,0,2,1];
 return '<p>Соедини слова с переводом.</p><div class="pair"><div>'+vocabulary.map(([en],i)=>button(en,'data-match-en="'+i+'" aria-pressed="false"')).join('')+
 '</div><div>'+russian.map(i=>button(vocabulary[i][1],'data-match-ru="'+i+'"')).join('')+'</div></div><p data-count>Соединено: 0 / 5</p>'+feedback+button('Заново','data-reset-match');
}
function vocabPractice(){
 const spell = [['t_ll','aoe','a'],['sh_rt','ioa','o'],['y_ung','aeo','o'],['_ld','oia','o'],['beaut_ful','eai','i']];
 const finish = [['tall','Высокий мужчина','He'],['young','Молодая девушка','She'],['old','Пожилой мужчина','He'],['short','Невысокая женщина','She','shortwoman']];
 return task('Task 3. Listen and choose','<div id="listen-task">'+listenTask()+'</div>')+
 task('Task 4. Match the words','<div id="matching">'+matching()+'</div>')+
 task('Task 5. Complete the word','<p>Вставь пропущенную букву.</p><div class="grid">'+spell.map(([word,opts,answer])=>'<div class="card" data-quiz data-spell="'+word+'"><strong lang="en">'+word+'</strong>'+choices([...opts],answer)+'</div>').join('')+'</div>')+
 task('Task 6. Look and finish','<p>Закончи предложение подходящим словом.</p><div class="grid">'+finish.map(([key,alt,who,image])=>'<div class="card" data-quiz>'+picture(image??key,alt)+'<p lang="en" data-finish="'+who+'">'+who+' is ________.</p>'+choices(vocabulary.map(row=>row[0]),key)+'</div>').join('')+'</div>');
}
function patternTable(){
 return '<table><thead><tr><th>Кто?</th><th>Фраза</th><th>Пример</th></tr></thead><tbody>'+
 patterns.map(([,ru,en,word,icon])=>'<tr><td>'+icon+' '+ru+'</td><td lang="en"><strong>'+en+'</strong></td><td lang="en">'+en+' '+word+'.</td></tr>').join('')+'</tbody></table>'+
 '<div class="grid"><article>'+picture('we','Девочки фотографируются вместе')+'<h3>We are</h3><p><strong>Мы</strong> · Я и кто-то ещё</p><p lang="en">We are happy.<br>We are young.</p></article>'+
 '<article>'+picture('they','Бабушка и дедушка')+'<h3>They are</h3><p><strong>Они</strong> · Другие люди</p><p lang="en">They are kind.<br>They are old.</p></article></div>';
}
let person = 0, adjective = 'clever', chooseIndex = 0, makeIndex = 0, maker = {person:null, word:null};
const teacherPrompts = '«Скажи, что мы счастливые», «Скажи, что они добрые», «Теперь измени предложение и скажи, что она добрая».';
const adjectives = ['happy','kind','funny','clever','tall','short','young','old','beautiful'];
function magic(){
 const model = patterns[person];
 const ru = model[1];
 const key = model[5];
 return '<div class="spread"><div><h4>Choose the person</h4><div class="choices">'+patterns.map(([pronoun],i)=>button(pronoun,'data-person="'+i+'" aria-pressed="'+(i===person)+'"')).join('')+
 '</div><p class="model" lang="en" aria-live="polite">'+phrase(person,adjective)+'</p><p>'+ru+'</p><h4>Change the word</h4><div class="choices">'+adjectives.map(word=>button(word,'data-adjective="'+word+'" aria-pressed="'+(word===adjective)+'"')).join('')+
 '</div><p lang="en">Read the sentence aloud.</p></div><div class="scene">'+picture(person===0?'megirl':key,ru)+(person===0||person===3?'<span class="me">ME</span>':'')+'</div></div>';
}
const chooseTask = () => {
 const [,n,word] = descriptions[chooseIndex];
 return '<p>Выбери готовое начало предложения.</p><p>Sentence '+(chooseIndex+1)+' / 8</p><p>'+patterns[n][4]+' '+patterns[n][1]+'</p><p class="model" lang="en" data-complete="'+word+'">________ '+word+'.</p>'+
 choices(patterns.map(row=>row[2]),patterns[n][2])+button('Back','data-choose="-1" '+(chooseIndex===0?'disabled':''))+' '+button('Next','data-choose="1" '+(chooseIndex===7?'disabled':''));
};
const makePrompts = [2,0,1,3,4,5,6].map(i=>descriptions[i]);
function makeTask(){
 const [ru,n,word] = makePrompts[makeIndex];
 const ready = maker.person!==null && maker.word!==null;
 const right = maker.person===n && maker.word===word;
 return '<p>Sentence '+(makeIndex+1)+' / 7</p><p><strong>'+ru+'</strong></p><p class="model" lang="en" aria-live="polite">'+(maker.person===null?'…':patterns[maker.person][2])+' '+(maker.word??'…')+(ready?'.':'')+'</p>'+
 '<h4>Choose the phrase</h4><div class="choices">'+patterns.map((row,i)=>button(row[2],'data-make-person="'+i+'" aria-pressed="'+(maker.person===i)+'"')).join('')+
 '</div><h4>Choose the word</h4><div class="choices">'+['kind','happy','tall','beautiful','clever','young','funny'].map(w=>button(w,'data-make-word="'+w+'" aria-pressed="'+(maker.word===w)+'"')).join('')+
 '</div><p class="feedback" aria-live="polite" data-wrong="'+!right+'">'+(ready?(right?'Верно! Скажи фразу целиком.':'Сверь фразу с подсказкой и попробуй ещё раз.'):'')+'</p>'+button('Reset','data-make-reset')+' '+button('Next','data-make-next '+(makeIndex===6?'disabled':''));
}
function grammar(){
 return task('Task 7. Magic Sentences','<div id="magic">'+magic()+'</div>'+'<details><summary>Подсказки для преподавателя</summary><p>'+teacherPrompts+'</p></details>','magic')+
 task('Task 8. Choose the correct phrase','<div id="choose-task" data-quiz>'+chooseTask()+'</div>')+
 task('Task 9. Make a sentence','<div id="make-task">'+makeTask()+'</div>')+
 task('Task 10. Translate','<p>Переведи без вариантов ответа.</p>'+[3,2,5,1,4,6].map(i=>{const [ru,n,word]=descriptions[i];return '<div class="line"><strong>'+ru+'</strong>'+reveal('Ответ',phrase(n,word))+'</div>'}).join(''));
}
function reading(){
 const album = [['Anna','beautiful'],['Ben','tall'],['Tom','clever'],['Mary and Sam','old · kind'],['Tom and Emma','young · happy']];
 return task('Task 11. Read the story','<div class="spread"><div><h3 lang="en">My Family Photo</h3><div lang="en" class="story">'+story.map(line=>'<p>'+line+'</p>').join('')+'</div><p><strong>Word help</strong> · <strong>and</strong> — и</p><p><strong>Tom and I</strong> — Том и я, то есть мы.</p></div>'+picture('story','Семейная фотография')+'</div>')+
 task('Task 12. Yes or No?','<p>Прочитай утверждения и выбери ответ.</p>'+yesNo.map(([s,a],i)=>'<div class="line" data-quiz><strong lang="en">'+(i+1)+'. '+s+'</strong>'+choices(['Yes','No'],a)+'</div>').join(''))+
 task('Task 13. Complete the photo album','<p>Найди описание в тексте.</p><table><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody>'+
 album.map(([name,answer])=>'<tr><td lang="en">'+name+'</td><td><select aria-label="Description for '+name+'" data-description="'+answer+'"><option value="">Choose</option>'+[album[2],album[4],album[0],album[3],album[1]].map(row=>'<option>'+row[1]+'</option>').join('')+'</select>'+feedback+'</td></tr>').join('')+'</tbody></table>');
}
const content = [
 ()=>'<p>Проверяем рабочий лист со второго занятия.</p><ul><li lang="en">grandmother, grandfather, kind, funny, clever</li><li lang="en">I am, He is, She is</li><li>Понимание текста и ответы Yes / No</li></ul><p>Подробно разбираем ошибки, если они повторяются.</p>',
 ()=>task('Task 1. Remember the words','<p>Вспомни английское слово. Нажми на карточку, чтобы проверить себя.</p>'+cards(revision))+
 task('Task 2. Look and speak','<p>Посмотри на картинку и составь два предложения, используя слова-помощники.</p>'+gallery([
 ['revision-grandma','Бабушка','grandmother · kind','She is my grandmother. She is kind.'],
 ['revision-grandpa','Дедушка','grandfather · funny','He is my grandfather. He is funny.'],
 ['revision-sister','Сестра','sister · clever','She is my sister. She is clever.'],
 ['revision-brother','Брат','brother · happy','He is my brother. He is happy.']
 ])+'<p><strong>Example</strong> · <span lang="en">She is my grandmother. She is kind.</span></p>'),
 appearance,vocabPractice,()=>'<p class="model">2 минуты отдыха</p>',patternTable,grammar,()=>'<p class="model">2 минуты отдыха</p>',reading,
 ()=>task('Task 14. Look and describe','<p>Посмотри на каждое фото и скажи две фразы. На последнем фото представь, что ты в кадре.</p>'+gallery([
 ['beautiful','Молодая женщина','young · beautiful','She is young. She is beautiful.'],
 ['speak-dad','Высокий мужчина','tall · happy','He is tall. He is happy.'],
 ['speak-grand','Бабушка и дедушка','old · kind','They are old. They are kind.'],
 ['selfie','Дети делают селфи','young · happy','We are young. We are happy.']
 ])),
 ()=>task('Task 15. What do you remember?',cards([0,2,4,1,3].map(i=>[vocabulary[i][1],vocabulary[i][0]]))+'<p>Вспомни две фразы по-английски.</p><p class="model">Мы счастливые.</p><p class="model">Они добрые.</p>')
];
let stage = 0;
lesson.innerHTML = content.map((render,i) => '<section id="step-'+i+'" class="panel" hidden><p class="tag">'+stages[i][1]+'</p><h2 tabindex="-1" lang="en">'+stages[i][0]+'</h2>'+render()+'</section>').join('');
function showStage(index, focus = true){
 stage = index;
 [...lesson.children].forEach((section,i)=>section.hidden=i!==index);

 nav.innerHTML = stages.map(([label],i)=>button(label,'data-stage="'+i+'"'+(i===stage?' aria-current="step"':''))).join('');
 back.hidden = stage===0;
 next.hidden = stage===stages.length-1;
 if(focus){
  const heading = lesson.children[stage].querySelector('h2');
  heading.focus({preventScroll:true});
  heading.scrollIntoView({block:'start'});
 }
}
nav.addEventListener('click',event=>{
 const tab=event.target.closest('[data-stage]');
 if(tab) showStage(Number(tab.dataset.stage));
});
back.onclick=()=>showStage(stage-1);
next.onclick=()=>showStage(stage+1);
const renderIn = (id, renderer, focusSelector) => {
 const node=document.getElementById(id);
 node.innerHTML=renderer();
 if(focusSelector) node.querySelector(focusSelector)?.focus();
};
function mark(node, correct, message){
 const output=node.querySelector('.feedback');
 output.dataset.wrong=String(!correct);
 output.textContent=message??(correct?'Верно!':'Попробуй ещё раз.');
}
let selectedMatch = null;
lesson.addEventListener('click',event=>{
 const control=event.target.closest('button');
 if(!control) return;
 const data=control.dataset;
 if(data.say && 'speechSynthesis' in window){
  speechSynthesis.cancel();
  const sound=new SpeechSynthesisUtterance(data.say);
  sound.lang='en-GB';
  sound.rate=.83;
  speechSynthesis.speak(sound);
 }
 if(data.listen!==undefined){
  listenIndex=(listenIndex+1)%listening.length;
  renderIn('listen-task',listenTask,'[data-say]');
 }
 if(data.correct!==undefined){
  const quiz=control.closest('[data-quiz], #listen-task');
  const correct=data.correct==='true';
  mark(quiz,correct);
  if(correct){
   const prompt=quiz.querySelector('[data-finish], [data-complete]');
   if(prompt) prompt.textContent=prompt.dataset.finish
    ? prompt.dataset.finish+' is '+control.textContent+'.'
    : control.textContent+' '+prompt.dataset.complete+'.';
   if(quiz.dataset.spell) quiz.querySelector('strong').textContent=quiz.dataset.spell.replace('_',control.textContent);
   quiz.querySelectorAll('[data-correct]').forEach(option=>option.disabled=true);
  }
 }
 if(data.matchEn!==undefined){
  selectedMatch=data.matchEn;
  document.querySelectorAll('[data-match-en]').forEach(option=>option.setAttribute('aria-pressed',String(option===control)));
 }
 if(data.matchRu!==undefined){
  const match=document.getElementById('matching');
  if(selectedMatch===null){mark(match,false,'Сначала выбери английское слово.');return;}
  const correct=selectedMatch===data.matchRu;
  mark(match,correct);
  if(correct){
   const english=match.querySelector('[data-match-en="'+selectedMatch+'"]');
   english.disabled=true;
   english.setAttribute('aria-pressed','false');
   control.disabled=true;
   selectedMatch=null;
   match.querySelector('[data-count]').textContent='Соединено: '+match.querySelectorAll('[data-match-en]:disabled').length+' / 5';
  }
 }
 if(data.resetMatch!==undefined){
  selectedMatch=null;
  renderIn('matching',matching,'[data-match-en]');
 }
 if(data.person!==undefined || data.adjective!==undefined){
  if(data.person!==undefined) person=Number(data.person);
  if(data.adjective!==undefined) adjective=data.adjective;
  renderIn('magic',magic,data.person!==undefined?'[data-person][aria-pressed=true]':'[data-adjective][aria-pressed=true]');
 }
 if(data.choose!==undefined){
  chooseIndex+=Number(data.choose);
  renderIn('choose-task',chooseTask,'[data-correct]');
 }
 if(data.makePerson!==undefined || data.makeWord!==undefined || data.makeReset!==undefined || data.makeNext!==undefined){
  if(data.makePerson!==undefined) maker.person=Number(data.makePerson);
  if(data.makeWord!==undefined) maker.word=data.makeWord;
  if(data.makeNext!==undefined) makeIndex++;
  if(data.makeReset!==undefined || data.makeNext!==undefined) maker={person:null,word:null};
  const focus=data.makeWord!==undefined?'[data-make-word][aria-pressed=true]':data.makePerson!==undefined?'[data-make-person][aria-pressed=true]':'[data-make-person]';
  renderIn('make-task',makeTask,focus);
 }
});
lesson.addEventListener('change',event=>{
 const field=event.target.closest('[data-description]');
 if(field && field.value) mark(field.parentElement,field.value===field.dataset.description);
 if(field && !field.value) field.parentElement.querySelector('.feedback').textContent='';
});
document.querySelector('#timing').innerHTML = stages.map(([label,time])=>'<li>'+time+' · <span lang="en">'+label+'</span></li>').join('');
showStage(0,false);
