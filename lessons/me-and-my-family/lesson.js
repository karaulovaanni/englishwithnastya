'use strict'
const stages = [
  ['Речевая разминка', 'Warm-up', '0–3'],
  ['Daily Activities', 'Revision', '3–7'],
  ['Новые слова', 'Vocabulary', '7–12'],
  ['Практика слов', 'Vocabulary Practice', '12–17'],
  ['Пауза', 'Brain Break', '17–19'],
  ['Грамматика', 'Grammar', '19–23'],
  ['Практика грамматики', 'Grammar Practice', '23–29'],
  ['Пауза', 'Brain Break', '29–31'],
  ['Чтение и альбом', 'Reading', '31–35'],
  ['My English Book', 'Speaking', '35–38'],
  ['Итоги', 'Reflection', '38–40'],
  ['Домашняя работа', 'Homework', '5–10']
]
const family = {mother:'мама',father:'папа',sister:'сестра',brother:'брат',family:'семья'}
const possessives = {mother:'моя мама',father:'мой папа',sister:'моя сестра',brother:'мой брат',family:'моя семья'}
const words = Object.keys(family)
const daily = [
  ['wake','wake up'],['brush','brush my teeth'],['breakfast','have breakfast'],
  ['homework','do my homework'],['bed','go to bed']
]
const story = [
  ['emma','Hello! I am Emma. I am eleven.'],
  ['mother','Anna is my mother. She is 35.'],
  ['father','Ben is my father. He is 37.'],
  ['brother','Tom is my brother. He is seven.'],
  ['sister','Kate is my sister. She is thirteen.']
]
const steps = []
const audioTexts = new Set()
const state = new Map()
const $ = selector => document.querySelector(selector)
const task = $('#task')
const en = text => '<span lang="en">'+text+'</span>'
const title = text => '<h2 tabindex="-1">'+text+'</h2>'
const line = text => '<p class="english" lang="en">'+text+'</p>'
const help = (text, label='Подсказка') => '<details><summary>'+label+'</summary>'+text+'</details>'
const feedback = () => '<p class="status" role="status"></p>'
const audio = text => {
  audioTexts.add(text)
  return '<button type="button" data-audio="'+text.replaceAll('&','&amp;').replaceAll('"','&quot;')+'">Послушать</button>'
}
const photo = (key,alt='') => '<img src="art/'+key+'.webp" alt="'+alt+'">'
const rule = help(en('I <mark class="am">am</mark> · he <mark>is</mark> · she <mark>is</mark>'),'Правило')
const reading = () => help('<div class="story" lang="en">'+story.map(([,text])=>'<p>'+text+'</p>').join('')+'</div>','Открыть текст')
let stage=0
let active=0
let player
const add = (label, picture, content, setup) => steps.push({stage,label,picture,content,setup})
function report(text,good=false){
  const message = task.querySelector('[role=status]')
  message.textContent = text
  message.classList.toggle('good',good)
}
function choices(label,picture,heading,question,options,correct,support='',success='Верно!',extra=''){
  add(label,picture,()=>title(heading)+line(question)+extra+'<div class="options">'+options.map(item=>'<button data-option>'+en(item)+'</button>').join('')+'</div>'+feedback()+support,()=>{
    const buttons=[...task.querySelectorAll('[data-option]')]
    function select(value){
      buttons.forEach(button=>{
        const selected=button.textContent===value
        button.classList.toggle('selected',selected)
        button.setAttribute('aria-pressed',String(selected))
      })
      const good = value===correct
      report(good?success:'Попробуй ещё раз.',good)
    }
    buttons.forEach(button=>button.onclick=()=>{state.set(active,button.textContent);select(button.textContent)})
    if(state.has(active))select(state.get(active))
  })
}
function makeSentence(label,picture,sentence,tokens,support=rule){
  add(label,picture,()=>title('Собери предложение')+'<p>Нажимай на слова по порядку.</p><div class="tiles answer" aria-label="Твоё предложение"></div><div class="tiles bank" aria-label="Слова"></div><button data-reset>Заново</button>'+feedback()+support,()=>{
    const selected=state.get(active)??[]
    function tile(index,inAnswer){
      const button=document.createElement('button')
      button.textContent=tokens[index]
      button.lang='en'
      button.disabled=!inAnswer&&selected.includes(index)
      button.onclick=()=>{
        if(inAnswer)selected.splice(selected.indexOf(index),1)
        else selected.push(index)
        state.set(active,selected)
        update()
        const available=task.querySelector(inAnswer?'.bank button:not(:disabled)':'.answer button:last-child')
        available?.focus()
      }
      return button
    }
    function update(){
      task.querySelector('.answer').replaceChildren(...selected.map(index=>tile(index,true)))
      task.querySelector('.bank').replaceChildren(...tokens.map((_,index)=>tile(index,false)))
      const attempt=selected.map(index=>tokens[index]).join(' ')
      const correct=normalize(attempt)===normalize(sentence)
      report(selected.length<tokens.length?'':correct?'Верно! '+sentence:'Нажми на слово в строке, чтобы вернуть его.',correct)
    }
    task.querySelector('[data-reset]').onclick=()=>{selected.length=0;update()}
    update()
  })
}
function say(label,picture,heading,text,support=''){
  add(label,picture,()=>title(heading)+line(text)+audio(text)+support)
}
function recall(label,picture,prompt,answer){
  add(label,picture,()=>title(prompt)+help(line(answer)+audio(answer),'Показать ответ'))
}

const warmup = [
  ['Hello! How are you today?','Как ты сегодня?',['I am fine.','I am happy.','I am tired.']],
  ['What is your name?','Как тебя зовут?',['My name is …']],
  ['How old are you?','Сколько тебе лет?',['I am … years old.']],
  ['What is your favourite colour?','Какой твой любимый цвет?',['My favourite colour is …']]
]
warmup.forEach(([question,translation,examples])=>say('Task 1 · Let’s talk!','emma','Ответь на вопрос',question,help('<p>'+translation+'</p>'+examples.map(text=>'<p>'+en(text)+'</p>').join(''),'Показать опору')))
stage=1
daily.forEach(([key,phrase])=>recall('Task 2 · Remember the phrases',key,'Вспомни выражение',phrase))
;[
  ['brush','I have breakfast.',false,'I brush my teeth.'],
  ['homework','I do my homework.',true,'I do my homework.'],
  ['bed','I wake up.',false,'I go to bed.'],
  ['breakfast','I have breakfast.',true,'I have breakfast.']
].forEach(([key,text,correct,fix])=>{
  choices('Task 3 · Find the mistake',key,'Подходит ли фраза к картинке?',text,['True','False'],correct?'True':'False',help(line(fix)+audio(fix)),correct?'Верно!':'Верно! Теперь скажи, что на картинке.',audio(text))
})

stage=2
add('Task 4 · Meet the family','family',()=>title(en('Who can you see?'))+'<p>Кого ты видишь? Назови знакомые слова.</p>'+audio('Who can you see?'))
words.forEach(word=>say('Task 4 · Learn the words',word,family[word],word))
words.forEach(word=>add('Task 4 · My family',word,()=>title(possessives[word])+line('<mark>my</mark> '+word)+audio('my '+word)))
add('Task 4 · Pronunciation','',()=>title('Произнеси звук /ð/')+'<p>Кончик языка слегка между зубами. Произнеси звук с голосом.</p>'+['mother','father','brother'].map(word=>'<p>'+en(word)+' '+audio(word)+'</p>').join(''))
add('Task 4 · Резерв','album',()=>title('Ещё слова про семью')+help(Object.entries({grandmother:'бабушка',grandfather:'дедушка',aunt:'тётя',uncle:'дядя'}).map(([word,translation])=>'<p>'+en(word)+' — '+translation+' '+audio(word)+'</p>').join(''),'Открыть резервные слова'))

stage=3
const listenOrder=['father','sister','family','brother','mother']
add('Task 5 · Listen and find','',()=>title('Послушай и покажи картинку')+'<p>Преподаватель называет слово. Затем поменяйтесь ролями.</p><div class="choice-grid">'+listenOrder.map((word,index)=>'<button data-picture="'+word+'">'+photo(word)+'<span>'+(index+1)+'</span></button>').join('')+'</div>'+feedback()+help(listenOrder.map((word,index)=>'<p>'+en(word)+' '+audio(word)+' <span>Картинка '+(index+1)+'</span></p>').join(''),'Слова и озвучка для преподавателя'),()=>{
  task.querySelectorAll('[data-picture]').forEach(button=>button.onclick=()=>{
    task.querySelectorAll('[data-picture]').forEach(item=>item.classList.toggle('selected',item===button))
    report('Картинка '+button.textContent.trim())
  })
})
add('Task 6 · Match the words','',()=>title('Соедини слово и перевод')+'<p>Нажми на английское слово, затем на его перевод.</p><div class="pair"><div class="stack">'+words.map(word=>'<button data-word="'+word+'" lang="en">'+word+'</button>').join('')+'</div><div class="stack">'+['family','sister','father','mother','brother'].map(word=>'<button data-translation="'+word+'">'+family[word]+'</button>').join('')+'</div></div>'+feedback()+'<button data-reset>Заново</button>'+help(words.map(word=>'<p>'+en(word)+' — '+family[word]+'</p>').join('')),()=>{
  const matches=state.get(active)??new Set()
  state.set(active,matches)
  const english=[...task.querySelectorAll('[data-word]')]
  const russian=[...task.querySelectorAll('[data-translation]')]
  let selected
  function update(){
    english.forEach(button=>{button.disabled=matches.has(button.dataset.word);button.classList.toggle('selected',button.dataset.word===selected||button.disabled)})
    russian.forEach(button=>{button.disabled=matches.has(button.dataset.translation);button.classList.toggle('selected',button.disabled)})
    report('Соединено: '+matches.size+' / 5',matches.size===5)
  }
  english.forEach(button=>button.onclick=()=>{selected=button.dataset.word;update()})
  russian.forEach(button=>button.onclick=()=>{
    if(!selected){report('Сначала выбери английское слово.');return}
    if(selected!==button.dataset.translation){report('Эта пара пока не совпала. Попробуй ещё.');return}
    matches.add(selected)
    selected=undefined
    update()
  })
  task.querySelector('[data-reset]').onclick=()=>{matches.clear();selected=undefined;update()}
  update()
})
;[['m_ther','o'],['f_ther','a'],['s_ster','i'],['br_ther','o'],['f_mily','a']].forEach(([text,letter],index)=>{
  const word=words[index]
  choices('Task 7 · Complete the word',word,'Вставь букву',text,['a','o','i'],letter,help(line(word)+audio(word)),'Верно! '+word)
})
;[
  ['My mum is my …',['sister','mother','father'],'mother','mum — мама'],
  ['My dad is my …',['brother','father','mother'],'father','dad — папа'],
  ["My mother's mother is my …",['sister','grandmother','father'],'grandmother','мама моей мамы']
].forEach(([text,options,answer,hint],index)=>choices('Task 8 · Guess who','album','Закончи предложение',text,options,answer,help('<p>'+hint+'</p>')+(index===2?'<p>Резерв после слова '+en('grandmother')+'.</p>':'')))

stage=4
add('Первая пауза','',()=>title('Отдохнём от экрана')+'<p>Можно попить воды, размяться или просто отвести взгляд от экрана.</p><p>Когда будешь готова, нажми «Дальше».</p>')

stage=5
const grammarRows = [
  ['I','я','am','I am eleven.',''],
  ['he','он','is','He is my brother.','My father → he · My brother → he'],
  ['she','она','is','She is my sister.','My mother → she · My sister → she']
]
add('Personal pronouns & Verb to be','',()=>title('I am · he is · she is')
  +'<table class="grammar-table" aria-label="Местоимения и формы глагола to be"><thead><tr><th scope="col">Местоимение</th><th scope="col">Перевод</th><th scope="col">Форма</th><th scope="col">Пример</th></tr></thead><tbody>'
  +grammarRows.map(([pronoun,translation,verb,example])=>{
    const form='<mark'+(verb==='am'?' class="am"':'')+'>'+verb+'</mark>'
    const highlighted=example.replace(' '+verb+' ',' '+form+' ')
    return '<tr><th scope="row">'+en(pronoun)+'</th><td>'+translation+'</td><td>'+en(form)+'</td><td>'+en(highlighted)+' '+audio(example)+'</td></tr>'
  }).join('')
  +'</tbody></table><p>В английском в этих предложениях нужен глагол.</p>'
  +help(grammarRows.filter(row=>row[4]).map(row=>'<p>'+en(row[4])+'</p>').join(''),'Как заменить слова местоимением'))

stage=6
;[
 ['emma','Я','I'],['mother','My mother','She'],['brother','My brother','He'],['sister','My sister','She'],['father','My father','He'],['emma','Emma','She'],['brother','Tom','He']
].forEach(([pic,text,answer])=>choices('Task 9 · Choose the pronoun',pic,'Выбери местоимение',text,['I','He','She'],answer,help(en('I')+' — я · '+en('he')+' — он · '+en('she')+' — она')))
;[
 ['emma','I ___ eleven.','am'],['mother','She ___ my mother.','is'],['brother','He ___ my brother.','is'],['emma','I ___ happy.','am'],
 ['sister','She ___ my sister.','is'],['father','He ___ my father.','is'],['mother','My mother ___ kind.','is'],['brother','Tom ___ seven.','is']
].forEach(([pic,text,answer])=>choices('Task 10 · Choose am or is',pic,'Вставь am или is',text,['am','is'],answer,rule,'Верно! '+text.replace('___',answer),text.includes('kind')?'<p>'+en('kind')+' — добрая '+audio('kind')+'</p>':''))
;[
 ['mother','She is my mother.',['mother','is','She','my']],
 ['emma','I am eleven.',['eleven','I','am']],
 ['brother','He is my brother.',['my','He','brother','is']],
 ['sister','She is my sister.',['sister','my','is','She']],
 ['emma','I am happy.',['happy','am','I']]
].forEach(([pic,text,tokens])=>makeSentence('Task 11 · Make a sentence',pic,text,tokens))
;[
 ['I is happy.','I am happy.'],['She am my mother.','She is my mother.'],
 ['He is my father.','He is my father.'],['I am eleven.','I am eleven.'],
 ['He am my brother.','He is my brother.'],['She is my sister.','She is my sister.']
].forEach(([text,fix])=>choices('Task 12 · Be a teacher! · Резерв','', 'Проверь предложение',text,['Correct','Mistake'],text===fix?'Correct':'Mistake',rule+help(line(fix)+audio(fix),'Показать правильную фразу'),text===fix?'Верно!':'Верно! Теперь исправь предложение вслух.'))

stage=7
add('Вторая пауза','',()=>title('Небольшая пауза')+'<p>Посмотри вдаль. Когда будешь готова, вернёмся к семейному альбому.</p>')

stage=8
const numbers={7:'seven',11:'eleven',13:'thirteen',35:'thirty-five',37:'thirty-seven'}
add('Task 13 · Read the story','family',()=>title(en('My Family'))+'<p>Прочитай про семью Эммы.</p>'+help(Object.entries(numbers).map(([digit,text])=>'<p>'+digit+' — '+en(text)+' '+audio(text)+'</p>').join(''),'Числа в тексте')+'<div class="story">'+story.map(([,text])=>'<p>'+en(text)+'</p>').join('')+'</div>')
;[
 ['Emma is eleven.',true,'Emma is eleven.'],['Anna is thirteen.',false,'Anna is 35.'],
 ['Ben is 37.',true,'Ben is 37.'],['Tom is eleven.',false,'Tom is seven.'],
 ['Kate is thirteen.',true,'Kate is thirteen.'],['Emma is seven.',false,'Emma is eleven.']
].forEach(([text,correct,fix])=>choices('Task 14 · True or False?','album','Сверь с текстом',text,['True','False'],correct?'True':'False',reading()+(!correct?help(line(fix)+audio(fix),'Проверить исправление'):''),correct?'Верно! Так сказано в тексте.':'Верно! Теперь скажи правильную фразу.',audio(text)))
;[
 ['Anna','mother','35'],['Ben','father','37'],['Tom','brother','7'],['Kate','sister','13']
].forEach(([name,role,age])=>add('Task 15 · Complete the family album',role,()=>title(en(name))+'<p>Найди в тексте, кто это и сколько лет.</p><form class="stack"><label>Кто в семье?<select name="role" required><option value="">Выбери</option>'+words.slice(0,4).map(word=>'<option lang="en">'+word+'</option>').join('')+'</select></label><label>Возраст<select name="age" required><option value="">Выбери</option>'+Object.keys(numbers).map(value=>'<option>'+value+'</option>').join('')+'</select></label><div><button>Проверить</button></div></form>'+feedback()+reading(),()=>{
  const form=task.querySelector('form')
  const roleField=form.elements.namedItem('role')
  const ageField=form.elements.namedItem('age')
  const saved=state.get(active)
  if(saved){roleField.value=saved[0];ageField.value=saved[1]}
  form.onchange=()=>{state.set(active,[roleField.value,ageField.value]);report('')}
  form.onsubmit=event=>{
    event.preventDefault()
    const good=roleField.value===role&&ageField.value===age
    report(good?'Верно! Карточка заполнена.':'Сверь роль и возраст с текстом.',good)
  }
}))
stage=9
const bookModels=[
  ['emma','О себе','Hello!<br>I am ___.<br>I am ___ years old.','Hello! I am Emma. I am eleven years old.'],
  ['mother','О маме','___ is my mother.<br>She is ___.','Anna is my mother. She is 35.'],
  ['father','О папе','___ is my father.<br>He is ___.','Ben is my father. He is 37.'],
  ['sister','О сестре или брате','___ is my sister / brother.<br>She / He is ___.','Kate is my sister. She is thirteen.']
]
bookModels.forEach(([pic,heading,model,example])=>add('Task 16 · My English Book · Page 01',pic,()=>title(heading)+line(model)+help(line(example)+audio(example),'Посмотреть пример')+(pic==='sister'?help(line('Tom is my brother. He is seven.')+audio('Tom is my brother. He is seven.'),'Пример про брата'):'')))
const bookKey='english-with-nastya-family-page-01'
add('Task 16 · Create your family album','album',()=>title(en('My English Book'))+'<p>Страница 01 · My Family. Можно придумать семью.</p><form class="stack"><label>Твоё имя<input name="name" maxlength="40"></label><label>Твой возраст<input name="age" inputmode="numeric" maxlength="6"></label>'+[1,2].map(i=>'<div class="pair"><label>Член семьи '+i+'<select name="role'+i+'"><option value="">Выбери</option>'+words.slice(0,4).map(word=>'<option lang="en">'+word+'</option>').join('')+'</select></label><label>Имя<input name="name'+i+'" maxlength="40"></label></div><label>Возраст члена семьи '+i+'<input name="age'+i+'" inputmode="numeric" maxlength="6"></label>').join('')+'<div><button>Сохранить рассказ</button></div></form><div class="book" lang="en" aria-label="My story"></div>'+feedback(),()=>{
  const form=task.querySelector('form')
  const output=task.querySelector('.book')
  let saved={}
  try{saved=JSON.parse(localStorage.getItem(bookKey)||'{}')}catch{}
  const draft={role1:'mother',role2:'brother',...(state.get(active)??saved)}
  function update(){
    const entries=['Hello!','I am '+(draft.name||'___')+'.','I am '+(draft.age||'___')+' years old.']
    for(const i of [1,2]){
      const role=draft['role'+i]
      if(!role)continue
      const pronoun=['mother','sister'].includes(role)?'She':'He'
      entries.push((draft['name'+i]||'___')+' is my '+role+'.',pronoun+' is '+(draft['age'+i]||'___')+'.')
    }
    output.replaceChildren(...entries.map(text=>{
      const paragraph=document.createElement('p')
      paragraph.textContent=text
      return paragraph
    }))
  }
  for(const field of form.elements)if(field.name)field.value=draft[field.name]??''
  form.oninput=event=>{draft[event.target.name]=event.target.value;state.set(active,draft);report('');update()}
  form.onsubmit=event=>{
    event.preventDefault()
    try{localStorage.setItem(bookKey,JSON.stringify(draft));report('Рассказ сохранён в этом браузере. Прочитай его вслух.',true)}
    catch{report('Рассказ готов. Его можно прочитать с экрана.',true)}
  }
  update()
})

stage=10
;['mother','sister','family','brother','father'].forEach(word=>recall('Task 17 · What do you remember?','','Вспомни слово: '+family[word],word))
;[['I ___ happy.','I am happy.'],['He ___ my brother.','He is my brother.'],['She ___ my mother.','She is my mother.']].forEach(([text,answer])=>add('Task 17 · What do you remember?','',()=>title('Закончи фразу вслух')+line(text)+help(line(answer)+audio(answer),'Проверить себя')))
add('Reflection','',()=>title('Как прошёл урок?')+'<div class="options">'+['Мне было легко','Было немного сложно','Я устала'].map(text=>'<button data-feeling>'+text+'</button>').join('')+'</div>'+feedback(),()=>{
  const buttons=[...task.querySelectorAll('[data-feeling]')]
  function select(value){
    buttons.forEach(button=>{
      button.classList.toggle('selected',button.textContent===value)
      button.setAttribute('aria-pressed',String(button.textContent===value))
    })
    if(value)report('Спасибо, что рассказала.',true)
  }
  buttons.forEach(button=>button.onclick=()=>{state.set(active,button.textContent);select(button.textContent)})
  select(state.get(active))
})

stage=11
function written(label,heading,items,glossary=''){
  add(label,'',()=>title(heading)+glossary+'<form class="stack">'+items.map(([prompt],i)=>'<label>'+prompt+'<input name="answer'+i+'" lang="en" autocomplete="off"></label>').join('')+'<div><button>Проверить</button></div></form>'+feedback()+help(items.map(([prompt,answer])=>'<p>'+prompt+' → '+en(answer)+'</p>').join('')),()=>{
    const form=task.querySelector('form')
    const inputs=[...form.querySelectorAll('input')]
    const saved=state.get(active)
    if(saved)inputs.forEach((input,i)=>input.value=saved[i])
    form.oninput=()=>{state.set(active,inputs.map(input=>input.value));report('')}
    form.onsubmit=event=>{
      event.preventDefault()
      const good=inputs.filter((input,i)=>normalize(input.value).toLowerCase()===normalize(items[i][1]).toLowerCase()).length
      report(good===items.length?'Все ответы верны.':'Совпало: '+good+' из '+items.length+'. Можно свериться с подсказкой.',good===items.length)
    }
  })
}
const normalize = text => text.trim().replace(/\.$/,'')
written('Homework · 1','Переведи на английский',words.map(word=>[family[word],word]))
written('Homework · 2','Вставь I, he или she',[['My mother','she'],['My brother','he'],['My sister','she'],['My father','he'],['Я','I']])
written('Homework · 3','Вставь am или is',[['I ___ happy.','am'],['She ___ my mother.','is'],['He ___ my brother.','is'],['I ___ eleven.','am'],['My sister ___ kind.','is'],['My father ___ funny.','is']],help('<p>'+en('kind')+' — добрая '+audio('kind')+'</p><p>'+en('funny')+' — весёлый '+audio('funny')+'</p>','Слова в примерах'))
;[
 ['She is my mother.',['mother','my','She','is']],
 ['I am happy.',['am','I','happy']],
 ['He is my brother.',['brother','He','my','is']]
].forEach(([text,tokens])=>makeSentence('Homework · 4','',text,tokens))
add('Homework · 5','album',()=>title('Расскажи о семье')+'<p>Можно ответить устно.</p>'+line('I am ___.<br>I am ___ years old.<br>___ is my ___.<br>He / She is ___.')+help(line('I am Emma. I am eleven years old. Anna is my mother. She is 35.')+audio('I am Emma. I am eleven years old. Anna is my mother. She is 35.'),'Посмотреть пример'))

function audioId(text){
  let hash=2166136261
  for(const character of text)hash=Math.imul(hash^character.codePointAt(0),16777619)
  return (hash>>>0).toString(36)
}
function stopAudio(){
  player?.pause()
  window.speechSynthesis?.cancel()
}
function play(text,button){
  stopAudio()
  player=new Audio('audio/'+audioId(text)+'.mp3')
  player.play().catch(()=>{
    if(!button.isConnected)return
    if(!('speechSynthesis' in window)){button.textContent='Озвучка недоступна';return}
    const phrase=new SpeechSynthesisUtterance(text)
    phrase.lang='en-US'
    phrase.rate=.8
    phrase.onerror=event=>{if(!['canceled','interrupted'].includes(event.error))button.textContent='Озвучка недоступна'}
    window.speechSynthesis.speak(phrase)
  })
}
function openStep(index,focus=true){
  if(index<0||index>=steps.length)return
  stopAudio()
  active=index
  const step=steps[index]
  const group=steps.filter(item=>item.stage===step.stage&&item.label===step.label)
  $('#sectionLabel').textContent=stages[step.stage][1]
  $('#taskLabel').textContent=step.label
  $('#count').textContent=group.length>1?(group.indexOf(step)+1)+' / '+group.length:''
  $('#visual').innerHTML=step.picture?photo(step.picture):''
  task.innerHTML=step.content()
  task.querySelectorAll('[data-audio]').forEach(button=>button.onclick=()=>play(button.dataset.audio,button))
  step.setup?.()
  $('#navigation').querySelectorAll('button').forEach((button,i)=>{
    if(i===step.stage)button.setAttribute('aria-current','step')
    else button.removeAttribute('aria-current')
  })
  const jump=$('#jump')
  jump.replaceChildren(...steps.flatMap((item,i)=>{
    if(item.stage!==step.stage||steps.findIndex(first=>first.stage===item.stage&&first.label===item.label)!==i)return []
    const option=document.createElement('option')
    option.value=String(i)
    option.textContent=item.label
    option.selected=item.label===step.label
    return [option]
  }))
  $('#jumpLabel').hidden=jump.options.length<2
  $('#prev').disabled=index===0
  $('#next').hidden=index===steps.length-1
  if(focus)task.querySelector('h2').focus({preventScroll:true})
}

if(typeof module==='object'){
  for(const step of steps)step.content()
  module.exports={audioTexts:[...audioTexts],audioId,steps,stages}
}else{
  stages.forEach(([name,,time],i)=>{
    const button=document.createElement('button')
    button.innerHTML='<span>'+name+'</span><small>'+time+' мин</small>'
    button.onclick=()=>openStep(steps.findIndex(step=>step.stage===i))
    $('#navigation').append(button)
  })
  $('#jump').onchange=event=>openStep(Number(event.target.value))
  $('#prev').onclick=()=>openStep(active-1)
  $('#next').onclick=()=>openStep(active+1)
  openStep(0,false)
}
