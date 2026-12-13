const story = [
 'Hello! I am Emma. I am eleven.',
 'Anna is my mother. She is beautiful.',
 'Ben is my father. He is tall.',
 'Tom is my brother. He is clever.',
 'Mary is my grandmother. Sam is my grandfather. They are old. They are kind.',
 'Tom and I are happy. We are young!'
];
const readingChecks = [
 ['Emma is eleven.','Yes'], ['Anna is beautiful.','Yes'], ['Ben is short.','No','He is tall.'],
 ['Tom is old.','No','He is clever.'], ['Mary and Sam are kind.','Yes'], ['Tom and Emma are young.','Yes']
];
const patterns = ['I am','You are','He is','She is','It is','We are','They are'];
const moods = ['happy','sad','tired','scared'];
const looks = ['tall','short','young','old','beautiful'];
const stages = [['Homework','0–3 мин'],['Reading','3–12 мин'],['Brain Break','12–14 мин'],['Feelings','14–20 мин'],
 ['You are & It is','20–26 мин'],['Brain Break','26–28 мин'],['Sentence Practice','28–37 мин'],['Speaking','37–40 мин']];
const screen = document.querySelector('#screen');
const nav = document.querySelector('#nav');
const back = document.querySelector('#back');
const next = document.querySelector('#next');
const button = (label, data, value='') => '<button type="button" data-'+data+'="'+value+'">'+label+'</button>';
const english = text => '<span lang="en">'+text+'</span>';
const model = text => '<p class="model" lang="en">'+text+'</p>';
const tip = (text,label='Показать фразу') => '<details><summary>'+label+'</summary>'+model(text)+'</details>';
const say = (text,label='Послушать') => button(label,'say',text);
const photo = (name,alt) => '<img class="picture" src="'+name+'.webp" alt="'+alt+'">';
const emotion = (key,alt,source='speaking') => '<div class="emotion '+key+' '+source+'" role="img" aria-label="'+alt+'"></div>';
const split = (left,right) => '<div class="spread"><div>'+left+'</div><div>'+right+'</div></div>';
const feedback = '<p class="feedback" aria-live="polite"></p>';
const panel = (title, body) => ({title,body});
const q = (options,correct) => '<div class="choices">'+options.map(o=>button(english(o),'match',o===correct?'yes':'no')).join('')+'</div>'+feedback;
const sections = Array.from({length:stages.length},()=>[]);
const add = (stage,title,body) => sections[stage].push(panel(title,body));
[
 ['Мы happy.','We are happy.'],['Они kind.','They are kind.'],
 ['Мы добрые.','We are kind.'],['Они высокие.','They are tall.']
].forEach(([line,answer])=>{
 add(0,'Homework Check',()=>'<p>Прочитай фразу целиком по-английски.</p>'+model(line)+tip(answer));
});
const readText = () => '<div class="story" lang="en">'+story.map(line=>'<p>'+line+'</p>').join('')+'</div><div class="box"><strong>Word help</strong><br><span lang="en">and</span> — и<br><span lang="en">Tom and I</span> — Том и я, то есть мы</div>';
const readingAnswers = new Map();
add(1,'My Family Photo',()=>split(readText(),photo('story','Семейная фотография Эммы'))+
 '<h3 lang="en">Yes or No?</h3><p>Прочитай утверждения. Выбери Yes, если верно, или No, если неверно. Если сомневаешься, посмотри в текст выше.</p>'+
 '<ol class="reading-checks">'+readingChecks.map(([line,answer],i)=>{
  const selected=readingAnswers.get(i);
  return '<li><div class="reading-row"><span lang="en" id="reading-'+i+'">'+line+'</span>'+
   '<div class="choices" role="group" aria-labelledby="reading-'+i+'">'+['Yes','No'].map(option=>
    '<button type="button" lang="en" data-reading="'+i+'" data-answer="'+option+'" aria-pressed="'+(selected===option)+'">'+option+'</button>'
   ).join('')+'</div></div><p class="feedback" aria-live="polite" data-wrong="'+(selected!==undefined&&selected!==answer)+'">'+
   (selected===undefined?'':selected===answer?'Верно!':'Посмотри в текст и попробуй ещё раз.')+'</p></li>';
 }).join('')+'</ol>');
add(1,'Look and speak',()=>split('<p>Посмотри на Мэри и Сэма. Какие они?</p>'+tip('They are kind.','Показать пример')+
 '<p>Представь, что ты Эмма и рядом с тобой Том. Скажи, что вы счастливы.</p>'+tip('We are happy.'),photo('story','Семья Эммы')));
add(2,'Brain Break',()=>'<p class="model">Две минуты отдыха</p>');
const words = [
 ['sad','грустный','She is sad.','Грустная девочка'],
 ['tired','уставший','He is tired.','Уставший мальчик'],
 ['scared','испуганный','They are scared.','Двое испуганных детей']
];
words.forEach(([word,translation,sentence,alt])=>add(3,'New Words · Feelings',()=>split(
 '<p>Посмотри, послушай и повтори фразу целиком.</p>'+model(word)+'<p>'+translation+'</p>'+model(sentence)+say(sentence),
 emotion(word,alt,'practice')
)));
[1,2,0].forEach(correct=>add(3,'Listen and point',()=>'<p>Послушай фразу, выбери картинку и повтори.</p>'+say(words[correct][2],'Послушать фразу')+
 '<div class="tiles choices">'+words.map(([word],i)=>button(emotion(word,'Картинка '+String.fromCharCode(65+i),'practice')+String.fromCharCode(65+i),'match',i===correct?'yes':'no')).join('')+'</div>'+feedback));
const chooseFeeling = [
 ['sad','She is','Грустная девочка','practice'],
 ['tired','He is','Уставший мальчик','practice'],
 ['scared','She is','Мальчик и девочка смотрят на молнию','practice','Скажи про девочку.']
];
const sayFeeling = [
 ['girl-tall','She is','Девочка с рюкзаком зевает','puppies','tired'],
 ['sad','She is','Девочка смотрит вниз','speaking','sad'],
 ['scared','He is','Мальчик и девочка смотрят на молнию','practice','scared','Скажи про мальчика.']
];
const feelingOptions = ['sad','tired','scared'];
chooseFeeling.forEach(([word,start,alt,source,cue],i)=>add(3,'Look and choose',()=>split(
 '<p>Посмотри на картинку и выбери слово. Потом произнеси фразу целиком.</p>'+
 (cue?'<p>'+cue+'</p>':'')+model(start+' …')+
 q([...feelingOptions.slice(i),...feelingOptions.slice(0,i)],word)+
 '<div data-feeling-model hidden>'+model(start+' '+word+'.')+'</div>',emotion(word,alt,source)
)));
sayFeeling.forEach(([image,start,alt,source,word,cue])=>add(3,'Look and say',()=>split(
 '<p>Посмотри на картинку. Вспомни слово и произнеси фразу целиком.</p>'+
 (cue?'<p>'+cue+'</p>':'')+model(start+' …')+
 '<details><summary>Показать слова</summary>'+q(feelingOptions,word)+'</details>'+
 tip(start+' '+word+'.','Проверить фразу'),emotion(image,alt,source)
)));
add(4,'You are · Ты',()=>split('<p><strong>You are</strong> — я говорю прямо с тобой.</p><p>Один говорит о себе, второй обращается к нему.</p>'+
 model('I am tired.')+model('You are tired.')+'<p>Поменяйтесь ролями. Повторите с <strong>sad</strong>, затем со <strong>scared</strong>.</p>'+
 tip('I am sad. → You are sad.<br>I am scared. → You are scared.','Показать образцы'),emotion('sad','Собеседница смотрит на тебя')));
[
 ['puppy-tired','Щенок устал после прогулки. Повтори.','It is tired.','Щенок отдыхает после прогулки'],
 ['scared','Щенок испугался грома. Закончи фразу.','It is scared.','Щенок под столом во время грозы'],
 ['puppy-happy','Щенок радуется. Скажи целую фразу.','It is happy.','Щенок радуется']
].forEach(([key,cue,answer,alt],i)=>add(4,'It is · Щенок',()=>split(
 '<p>'+cue+'</p>'+(i===0?model(answer):i===1?model('It is …'):'')+(i===0?say(answer):tip(answer)),emotion(key,alt,key.startsWith('puppy')?'puppies':'speaking')
)));
add(5,'Brain Break',()=>'<p class="model">Две минуты отдыха</p>');
const substitutions = [
 ['Anna','is beautiful.','She is'], ['My brother','is short.','He is'], ['Mary and Sam','are old.','They are'],
 ['The puppy','is scared.','It is'], ['Tom and Emma','are young.','They are','Ты смотришь на них на фото.'],
 ['Tom and I','are young.','We are','Представь, что ты Эмма и тоже есть на фото.']
];
substitutions.forEach(([subject,end,correct,cue],i)=>add(6,'Say it again',()=>split(
 '<p>Замени выделенные слова местоимением и произнеси всё предложение.</p>'+
 (i===0?'<p class="box" lang="en"><strong>Ben</strong> is tall. → He is tall.</p>':'')+(cue?'<p>'+cue+'</p>':'')+
 model('<mark>'+subject+'</mark> '+end)+'<details><summary>Показать готовые начала</summary>'+q(['He is','She is','They are','It is','We are'],correct)+'</details>'+
 tip(correct+' '+end.slice(end.indexOf(' ')+1),'Проверить фразу'),
 i===3?emotion('scared','Испуганный щенок'):photo(i===1?'short':i===2?'speak-grand':i>=4?'selfie':'story','Фото к предложению')
)));
let selectedPattern=0, selectedWord='happy';
const personLabels=['Я','Ты','Он','Она','Щенок','Мы','Они'];
const patternPictures=[
 ()=>emotion('sad','Один человек изображает тебя','practice'),()=>emotion('sad','Собеседница'),
 ()=>photo('speak-dad','Мужчина'),()=>emotion('sad','Девочка','practice'),()=>emotion('scared','Щенок'),
 ()=>photo('selfie','Ты вместе с другим ребёнком'),()=>emotion('tired','Двое детей')
];
function builder(){
 return split('<p>Выбери готовое начало и добавь слово. Прочитай фразу вслух.</p>'+
 '<div class="choices">'+patterns.map((p,i)=>'<button data-pattern="'+i+'" aria-pressed="'+(i===selectedPattern)+'">'+english(p)+'</button>').join('')+'</div>'+
 '<p class="model" id="built" lang="en" aria-live="polite">'+patterns[selectedPattern]+' '+selectedWord+'.</p>'+
 '<strong>Настроение</strong><div class="choices">'+wordButtons(moods)+'</div><strong>Внешность</strong><div class="choices">'+wordButtons(looks)+'</div>',
 '<div class="scene" id="builder-picture">'+builderPicture()+'</div><p id="person-label">'+personLabels[selectedPattern]+'</p>');
}
function wordButtons(words){
 return words.map(w=>'<button data-word="'+w+'" aria-pressed="'+(w===selectedWord)+'">'+english(w)+'</button>').join('');
}
function builderPicture(){
 const me=selectedPattern===0||selectedPattern===5;
 return patternPictures[selectedPattern]()+ (me?'<span class="marker">ME</span>':'');
}
add(6,'Magic Sentences',()=>'<div id="builder">'+builder()+'</div>');
[
 ['Поменяй одно слово','Прочитай He is tall. Теперь скажи, что он невысокий.','He is short.',()=>photo('short','Мальчики разного роста')],
 ['Поменяй одно слово','Прочитай It is tired. Теперь скажи, что щенок испугался.','It is scared.',()=>emotion('scared','Испуганный щенок')],
 ['Скажи две фразы','Высокая девочка устала после прогулки. Скажи, какая она и как себя чувствует.','She is tall. She is tired.',()=>emotion('girl-tall','Высокая уставшая девочка','puppies')],
 ['Скажи две фразы','Мэри и Сэм улыбаются. Скажи, какие они и как себя чувствуют.','They are old. They are happy.',()=>photo('speak-grand','Мэри и Сэм улыбаются')]
].forEach(([label,cue,answer,picture])=>add(6,'Magic Sentences · Practice',()=>split(
 '<p class="meta">'+label+'</p><p>'+cue+'</p>'+tip(answer,'Проверить себя')+'<details><summary>Открыть конструктор</summary><div id="builder">'+builder()+'</div></details>',picture()
)));
[
 ['sad','Представь, что на картинке я. Посмотри на меня и скажи мне по-английски: «Ты грустная».','You are sad.','Грустная собеседница'],
 ['scared','Посмотри на щенка. Как он себя чувствует? Скажи целую фразу по-английски.','It is scared.','Щенок испугался грома'],
 ['tired','Посмотри на ребят. Как они себя чувствуют? Скажи одну фразу про них обоих.','They are tired.','Двое уставших детей']
].forEach(([key,cue,answer,alt])=>add(7,'Speaking',()=>split('<p>'+cue+'</p>'+tip(answer,'Проверить фразу'),emotion(key,alt))));
let stage=0,item=0;
const visited=stages.map(()=>0);
function render(focus=true){
 const [label,time]=stages[stage];
 const page=sections[stage][item];
 nav.innerHTML=stages.map(([title],i)=>'<button data-stage="'+i+'" '+(i===stage?'aria-current="step"':'')+' aria-label="'+title+' · '+stages[i][1]+'">'+title+'</button>').join('');
 screen.dataset.tone=stage===7?6:stage;
 screen.innerHTML='<p class="meta">'+label+' · '+time+(sections[stage].length>1?' · '+(item+1)+' из '+sections[stage].length:'')+'</p>'+
 '<h2 id="heading" tabindex="-1" lang="en">'+page.title+'</h2>'+page.body();
 back.disabled=stage===0&&item===0;
 next.hidden=stage===7&&item===sections[stage].length-1;
 if(focus){
  const heading=document.querySelector('#heading');
  heading.focus({preventScroll:true});
  screen.scrollIntoView({block:'start',behavior:'instant'});
 }
}
function go(change){
 const position=item+change;
 if(position<0){stage--;item=sections[stage].length-1;}
 else if(position>=sections[stage].length){stage++;item=0;}
 else item=position;
 visited[stage]=item;
 render();
}
back.onclick=()=>go(-1);
next.onclick=()=>go(1);
nav.addEventListener('click',event=>{
 const tab=event.target.closest('[data-stage]');
 if(tab){stage=Number(tab.dataset.stage);item=visited[stage];render();}
});
screen.addEventListener('click',event=>{
 const control=event.target.closest('button');
 if(!control)return;
 const data=control.dataset;
 if(data.say){
  if(window.speechSynthesis){
   speechSynthesis.cancel();
   const phrase=new SpeechSynthesisUtterance(data.say);
   phrase.lang='en-GB';
   phrase.rate=.84;
   speechSynthesis.speak(phrase);
  } else {
   const note=document.createElement('p');
   note.textContent='Озвучка недоступна на этом устройстве. Попроси прочитать фразу.';
   note.className='small';
   control.after(note);
   control.disabled=true;
  }
 }
 if(data.reading!==undefined){
  const index=Number(data.reading);
  const picked=data.answer;
  const correct=picked===readingChecks[index][1];
  readingAnswers.set(index,picked);
  const row=control.closest('li');
  row.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button===control)));
  const response=row.querySelector('.feedback');
  response.textContent=correct?'Верно!':'Посмотри в текст и попробуй ещё раз.';
  response.dataset.wrong=String(!correct);
 }
 if(data.match){
  const correct=data.match==='yes';
  const choices=control.closest('.choices');
  const response=choices.nextElementSibling;
  response.textContent=correct?'Верно!':'Попробуй ещё раз.';
  response.dataset.wrong=String(!correct);
  choices.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===control)));
  const feelingModel=choices.parentElement.querySelector('[data-feeling-model]');
  if(feelingModel)feelingModel.hidden=!correct;
 }
 if(data.pattern!==undefined||data.word!==undefined){
  if(data.pattern!==undefined) selectedPattern=Number(data.pattern);
  if(data.word!==undefined) selectedWord=data.word;
  const container=control.closest('#builder');
  container.querySelectorAll('[data-pattern]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.pattern)===selectedPattern)));
  container.querySelectorAll('[data-word]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.word===selectedWord)));
  container.querySelector('#built').textContent=patterns[selectedPattern]+' '+selectedWord+'.';
  container.querySelector('#person-label').textContent=personLabels[selectedPattern];
  container.querySelector('#builder-picture').innerHTML=builderPicture();
 }
});
render(false);
