const stages = [['Look and say','0–4 мин'],['Кто на картинке?','4–11 мин'],['Один или несколько?','11–17 мин'],['Brain Break','17–19 мин'],['Build a sentence','19–28 мин'],['Картинка меняется','28–32 мин'],['Reading','32–36 мин'],['Picture Story','36–40 мин']];
const screens=stages.map(()=>[]);
const add=(stage,title,body)=>screens[stage].push({title,body});
const en=s=>'<span lang="en">'+s+'</span>';
const model=s=>'<p class="model" lang="en">'+s.replace(/\b(is|are|am)\b/g,'<mark class="verb">$1</mark>')+'</p>';
const tip=(s,label='Проверить фразу')=>'<details><summary>'+label+'</summary>'+model(s)+'</details>';
const b=(label,action,value='')=>'<button type="button" data-'+action+'="'+value+'">'+label+'</button>';
const split=(left,right)=>'<div class="spread"><div>'+left+'</div><div>'+right+'</div></div>';
const tile=(n,alt='')=>'<div class="tile" role="img" aria-label="'+alt+'" style="background-position:'+((n%4)/3*100)+'% '+(Math.floor(n/4)*50)+'%"></div>';
const scene=(n,alt)=>'<div class="scene" role="img" aria-label="'+alt+'" style="background-position:'+n*50+'% center"></div>';
const feedback='<p class="feedback" aria-live="polite"></p>';
const quiz=(answers,key)=>'<div class="choices">'+answers.map(a=>b(en(a),'check',String(a===key))).join('')+'</div>'+feedback;
const review=[
 ['kind','добрый'],['funny','забавный'],['clever','умный'],['happy','счастливый'],['sad','грустный'],['tired','уставший'],
 ['scared','испуганный'],['tall','высокий'],['short','невысокий'],['young','молодой'],['old','пожилой'],['beautiful','красивый']
];
const warm=[
 ['Девочка устала.','She is tired.',0],['Щенок испугался.','It is scared.',1],['Ребята улыбаются.','They are happy.',2]
];
warm.forEach(([alt,phrase,n],i)=>add(0,'Look and say',()=>split(
 '<p>Посмотри на картинку и скажи одну фразу.</p>'+tip(phrase)+(i===0?'<details><summary>Слова для повторения</summary><div class="recall">'+review.map(([word,ru])=>'<div><strong>'+en(word)+'</strong><small>'+ru+'</small></div>').join('')+'</div></details>':''),
 tile(n,alt)
)));
add(0,'Look and name',()=>split('<p>Это Эмма. Скажи целиком: «Эмма устала».</p>'+tip('Emma is tired.'),tile(0,'Уставшая Эмма')));
const naming=[
 ['She is kind.','Anna is kind.',3,'Анна помогает мальчику'],['He is funny.','Tom is funny.',4,'Том смешит друга'],
 ['It is scared.','The puppy is scared.',1,'Щенок испугался'],['It is blue.','The ball is blue.',11,'Один синий мяч'],
 ['They are happy.','The children are happy.',2,'Ребята улыбаются']
];
naming.forEach(([old,fresh,n,alt])=>add(1,'Назови, кто или что',()=>split(
 '<p>Прочитай знакомую фразу. Затем назови героя или предмет.</p>'+model(old)+tip(fresh,'Показать фразу с именем или названием'),
 tile(n,alt)
)));
const changes=[
 ['The puppy is tired.','The puppies are tired.','Один уставший щенок','Два уставших щенка',0],
 ['The ball is blue.','The balls are blue.','Один синий мяч','Два синих мяча',1],
 ['Anna is happy.','Anna and Tom are happy.','Анна улыбается','Анна и Том улыбаются',2]
];
const pairArt=(kind,many,alt)=>'<div class="pair-art pair-'+kind+'">'+Array.from({length:many&&kind<2?2:1},()=>kind===2
 ? (many?tile(2,alt):tile(6,alt))
 : kind===1?tile(11,alt):'<div class="puppy" role="img" aria-label="'+alt+'"></div>').join('')+'</div>';
add(2,'Правило · Один или несколько?',()=>
 '<p>Когда мы называем человека, животное или предмет, смотрим, один он или их несколько. От этого зависит форма <strong lang="en">to be</strong>.</p>'+
 '<div class="rule-grid"><div class="box"><p><strong>Один — '+en('is')+'</strong></p>'+pairArt(1,false,'Один синий мяч')+model('The ball is blue.')+'</div>'+
 '<div class="box"><p><strong>Несколько — '+en('are')+'</strong></p>'+pairArt(1,true,'Два синих мяча')+model('The balls are blue.')+'</div></div>'+
 '<p>Был один мяч, стало два. Слово '+en('blue')+' остаётся, а '+en('is')+' меняется на '+en('are')+'.</p>'
);
changes.forEach(([first,second,one,many,n])=>add(2,'Один или несколько?',()=>split(
 '<p>Прочитай, что сказано об одном. Скажи про нескольких.</p>'+model(first)+tip(second)+
 '<details><summary>Вспомнить правило</summary><div class="box">Один человек, животное или предмет — <strong>is</strong>.<br>Несколько — <strong>are</strong>.<br>'+en('I am … · You are …')+'</div></details>',
 '<div class="count-row">'+pairArt(n,false,one)+pairArt(n,true,many)+'</div>'
)));
add(3,'Brain Break',()=>'<p class="model">Две минуты отдыха</p>');
const buildCards=[
 [3,'Анна помогает Тому', 'Anna is','kind',['funny','kind','sad']],
 [4,'Том смешит друга','Tom is','funny',['funny','tired','clever']],
 [5,'Эмма решила трудную загадку','Emma is','clever',['sad','clever','old']],
 [6,'Анна на семейной фотографии','Anna is','beautiful',['beautiful','funny','tired']],
 [7,'Высокий мальчик и невысокая девочка','The boy is','tall',['short','kind','tall']],
 [7,'Высокий мальчик и невысокая девочка','The girl is','short',['young','short','happy']],
 [8,'Мэри и Сэм на фотографии','Mary and Sam are','old',['scared','old','young']],
 [9,'Двое детей на фотографии','The children are','young',['old','beautiful','young']],
 [10,'Грустная девочка','The girl is','sad',['happy','funny','sad']]
];
const arrange=(start)=>[start.replace(/ is$/,' are').replace(/^(Mary and Sam|The children) are$/,'$1 is'),start];
buildCards.forEach(([n,alt,start,word,options],i)=>add(4,'Build a sentence',()=>split(
 '<p>'+alt+'. Скажи целую фразу'+(i===4?' о мальчике':i===5?' о девочке':'')+'.</p>'+
 (i===0?'<div class="box" lang="en">The boy is + tall → The boy is tall.</div>':'')+
 '<div class="builder" data-start="'+start+'" data-word="'+word+'">'+
 (i>1?'<details><summary>Открыть конструктор</summary>':'')+
 '<div class="choices">'+(i%2?arrange(start).reverse():arrange(start)).map(s=>b(en(s),'start',s)).join('')+'</div>'+
 '<div class="choices">'+options.map(w=>b(en(w),'word',w)).join('')+'</div>'+
 '<p class="model builder-output" lang="en" aria-live="polite">…</p>'+feedback+(i>1?'</details>':'')+'</div>'+tip(start+' '+word+'.'),
 tile(n,alt)
)));
changes.forEach(([first,second,one,many,n])=>add(5,'Картинка меняется',()=>split(
 '<p>Опиши первую картинку. Затем покажи вторую и скажи новую фразу.</p>'+tip(first,'Проверить первую фразу')+
 b('Показать вторую картинку','change')+'<div class="second" hidden>'+tip(second,'Проверить вторую фразу')+
 (n===2?'<p>А теперь скажи только про Тома.</p>'+tip('Tom is happy.'):'')+'</div>',
 '<div class="change-first">'+pairArt(n,false,one)+'</div><div class="change-second" hidden>'+pairArt(n,true,many)+'</div>'
)));
const story=[
 'Emma and Tom are in the park.','Emma is happy. Tom is tired.','Max, the puppy, is under a tree.',
 'A blue ball is next to Max.','Max is asleep!'
];
const yesNo=[['Emma and Tom are in the park.','Yes'],['Tom is happy.','No'],['Max is under a tree.','Yes']];
add(6,'Where Is Max?',()=>split(
 '<div lang="en" class="story">'+story.map(s=>'<p>'+s+'</p>').join('')+'</div>'+
 '<details><summary>Слова-подсказки</summary><div class="box">'+en('under a tree')+' — под деревом<br>'+en('next to')+' — рядом с<br>'+en('asleep')+' — спит</div></details>',
 '<div class="reading-puppy puppy" role="img" aria-label="Макс спит под деревом рядом с синим мячом"></div>'
)+'<h3 lang="en">Yes or No?</h3>'+yesNo.map(([line,key],i)=>'<div class="line"><strong lang="en">'+(i+1)+'. '+line+'</strong>'+quiz(['Yes','No'],key)+
 (i===1?'<div data-correction hidden><p>Найди в тексте нужную фразу.</p>'+tip('Tom is tired.')+'</div>':'')+'</div>').join('')+
 '<details><summary>Найди в тексте</summary><p>Где говорится про одного Тома? Прочитай фразу с <strong>is</strong>.</p><p>Где говорится про Эмму и Тома вместе? Прочитай фразу с <strong>are</strong>.</p></details>');
const pictures=[
 ['Эмма сидит у скамейки','Кто на картинке? Как она себя чувствует?','Emma is …','Emma is sad.'],
 ['Щенок и два мяча под деревом','Где Макс? Что рядом с ним?','Max is … · The balls are …','Max is under a tree. The balls are next to Max.'],
 ['Эмма и Том улыбаются','Кто на картинке? Как они себя чувствуют?','Emma and Tom are …','Emma and Tom are happy.']
];
pictures.forEach(([alt,cue,hint,answer],i)=>add(7,'Where Are the Balls?',()=>split(
 '<p>'+cue+'</p>'+tip(hint,'Показать начало фразы')+tip(answer,'Показать пример'),scene(i,alt)
)));
add(7,'Tell the story',()=>'<p>Посмотри на три картинки по порядку. Расскажи историю целиком. Скажи по одной фразе к каждому кадру.</p>'+
 '<div class="triptych">'+pictures.map(([alt],i)=>scene(i,alt)).join('')+'</div>'+
 tip('Emma is … · Max is … · Emma and Tom are …','Показать начала фраз'));
const screen=document.querySelector('#screen');
const nav=document.querySelector('#nav');
const back=document.querySelector('#back');
const next=document.querySelector('#next');
let stage=0,item=0;
const visited=stages.map(()=>0);
function render(focus=true){
 const [label,time]=stages[stage];
 const page=screens[stage][item];
 nav.innerHTML=stages.map(([title],i)=>'<button data-stage="'+i+'"'+(i===stage?' aria-current="step"':'')+'>'+title+'</button>').join('');
 screen.dataset.tone=stage;
 screen.innerHTML='<p class="meta">'+label+' · '+time+(screens[stage].length>1?' · '+(item+1)+' из '+screens[stage].length:'')+
 '</p><h2 id="heading" tabindex="-1">'+page.title+'</h2>'+page.body();
 back.disabled=stage===0&&item===0;
 next.hidden=stage===stages.length-1&&item===screens[stage].length-1;
 if(focus){
  document.querySelector('#heading').focus({preventScroll:true});
  screen.scrollIntoView({block:'start'});
 }
}
function go(delta){
 const pos=item+delta;
 if(pos<0){stage--;item=screens[stage].length-1;}
 else if(pos>=screens[stage].length){stage++;item=0;}
 else item=pos;
 visited[stage]=item;
 render();
}
back.onclick=()=>go(-1);
next.onclick=()=>go(1);
nav.addEventListener('click',event=>{
 const tab=event.target.closest('[data-stage]');
 if(tab){stage=Number(tab.dataset.stage);item=visited[stage];render();}
});
function respond(output,correct){
 output.textContent=correct?'Верно! Скажи фразу целиком.':'Попробуй ещё раз.';
 output.dataset.wrong=String(!correct);
}
function press(current,list){
 list.forEach(option=>option.setAttribute('aria-pressed',String(option===current)));
}
screen.addEventListener('click',event=>{
 const control=event.target.closest('button');
 if(!control)return;
 const data=control.dataset;
 if(data.check!==undefined){
  const row=control.closest('.line');
  const correct=data.check==='true';
  respond(row.querySelector('.feedback'),correct);
  press(control,row.querySelectorAll('[data-check]'));
  const correction=row.querySelector('[data-correction]');
  if(correction)correction.hidden=!correct;
 }
 if(data.change!==undefined){
  const second=screen.querySelector('.change-second');
  const showing=second.hidden;
  second.hidden=!showing;
  screen.querySelector('.change-first').hidden=showing;
  screen.querySelector('.second').hidden=!showing;
  control.textContent=showing?'Вернуться к первой картинке':'Показать вторую картинку';
 }
 if(data.start!==undefined||data.word!==undefined){
  const builder=control.closest('.builder');
  const field=data.start!==undefined?'start':'word';
  builder.dataset['picked'+field]=data[field];
  press(control,builder.querySelectorAll('button[data-'+field+']'));
  const start=builder.dataset.pickedstart;
  const word=builder.dataset.pickedword;
  builder.querySelector('.builder-output').textContent=(start??'…')+' '+(word??'…')+(start&&word?'.':'');
  if(start&&word)respond(builder.querySelector('.feedback'),start===builder.dataset.start&&word===builder.dataset.word);
 }
});
render(false);
