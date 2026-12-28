"use strict";
const asset=name=>window.LESSON_ASSETS[name];
const words=['lamp','pillow','chair','plant','clock','mirror','bed','blanket','Christmas tree','star','present','bauble'];
const translations=['лампа','подушка','стул','растение','часы','зеркало','кровать','одеяло','ёлка','звезда','подарок','ёлочный шар'];
const stages=[['Winter warm-up',3,0],["Let's remember",4,1],['Build a question',6,3],['Минутка отдыха',1,5],["Let's answer",6,6],['Build an answer',6,7],['Минутка отдыха',1,9],['Ask and answer',5,10],['Christmas Room Detective',8,11],['Final surprise',4,13]];
const titles=['Christmas room','Is there? / Are there?','Выбери начало вопроса','Build a question','Задай вопрос сама','Минутка отдыха','Short answers','Build an answer','Ответь сама','Минутка отдыха','Ask and answer','Проверяем комнату','Теперь ты детектив!','Open the present','Happy New Year!'];
const $=s=>document.querySelector(s), activity=$('#activity'); $('.hero img').src=asset('room.webp');
const newState=()=>({i:0,sel:{},tokens:{},reveal:{},shown:{},done:{},remaining:60,asked:{},teacher:{},opened:false,room:0,rooms:{},petName:null,describe:false});
let page=0, states=Array.from({length:15},newState), timer=null;
const st=()=>states[page], esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function stage(){let n=0;stages.forEach((s,i)=>{if(page>=s[2])n=i});return n}
function time(){return stages[stage()][1]}
function head(desc,title=titles[page]){return '<div class="head"><div><h2>'+esc(title)+'</h2><p>'+esc(desc)+'</p></div><span class="time">'+time()+' мин · '+esc(stages[stage()][0])+'</span></div>'}
function btn(action,label,arg='',cls='secondary',disabled=false){return '<button class="'+cls+'" data-action="'+action+'" data-val="'+esc(arg)+'"'+(disabled?' disabled':'')+'>'+label+'</button>'}
function sprite(w){let i=words.indexOf(w);return '<span class="sprite" role="img" aria-label="'+esc(w)+'" style="background-image:url('+asset('item-'+i+'.webp')+')"></span>'}
function objects(w,n=1,abs=false){return '<div class="objects '+(n===1?'single ':'')+(abs?'absence':'')+'">'+Array.from({length:n},()=>sprite(w)).join('')+'</div>'}
function picture(w,n=1,abs=false){return '<div class="picture '+(abs?'absent':'')+'">'+objects(w,n,abs)+'</div>'}
function question(w,m){return m?'Are there any '+(w+'s')+'?':'Is there a '+w+'?'}
function answer(m,y){return m?(y?'Yes, there are.':"No, there aren't."):(y?'Yes, there is.':"No, there isn't.")}
function nav(n){return '<div class="step-nav">'+btn('item','Предыдущее',-1,'soft',st().i===0)+'<span>Карточка '+(st().i+1)+' из '+n+'</span>'+btn('item','Следующее',1,'soft',st().i>=n-1)+'</div>'}
function feedback(c){let a=st().sel[st().i];return '<div class="feedback '+(a===undefined?'':a===c?'good':'try')+'" aria-live="polite">'+(a===undefined?'':a===c?'Well done!':'Попробуй ещё раз. Ты справишься!')+'</div>'}
function choice(opts,c){return '<div class="choices">'+opts.map((x,i)=>btn('choice',esc(x),i,'choice '+(st().sel[st().i]===i?(i===c?'good':'try'):''))).join('')+'</div>'+feedback(c)}
function reveal(text,label='Показать образец'){return '<div class="button-row">'+btn('reveal',st().reveal[st().i]?'Скрыть образец':label,'','soft')+'</div>'+(st().reveal[st().i]?'<div class="reveal-box">'+esc(text)+'</div>':'')}
function vocab(w){return btn('audio',sprite(w)+'<strong>'+esc(w)+'</strong><span class="ru">'+translations[words.indexOf(w)]+'</span>',w,'wordcard')}
const recall=[['lamp',0],['pillow',1],['chair',1],['star',0],['clock',0],['present',1],['mirror',0],['plant',1]];
const qPuzzles=[['lamp',0],['star',0],['pillow',1],['present',1],['Christmas tree',0],['plant',1],['mirror',0],['blanket',1],['clock',0],['chair',1]];
const qOral=[['clock',0],['chair',1],['blanket',0],['present',1],['mirror',0],['pillow',1]];
const aPuzzles=[['lamp',0,true],['star',0,false],['Christmas tree',0,true],['present',1,true],['plant',1,false],['chair',1,false],['mirror',0,false],['clock',0,true],['blanket',1,true],['pillow',1,false]];
const aOral=[['mirror',0,false],['pillow',1,true],['lamp',0,true],['present',1,false],['clock',0,false],['chair',1,true]];
const pairs=[['Christmas tree',0,true],['present',1,true],['clock',0,false],['plant',1,false],['chair',1,true],['mirror',0,true],['pillow',1,false],['lamp',0,false]];
const rooms=[
 {name:'Christmas room',image:'room.webp',q:[['Christmas tree',0,true],['present',1,true],['clock',0,false],['lamp',0,true],['mirror',0,false],['star',0,true],['bed',0,false],['blanket',0,true]], ask:[['lamp',0,true],['present',1,true],['mirror',0,false],['star',0,true],['clock',0,false],['Christmas tree',0,true]], examples:['There is a Christmas tree.','There are presents.','There is a lamp.']},
 {name:'Winter bedroom',image:'bedroom.webp',q:[['bed',0,true],['pillow',1,true],['Christmas tree',0,false],['lamp',0,true],['clock',0,true],['mirror',0,true],['present',1,true],['chair',1,false],['blanket',0,true]],ask:[['pillow',1,true],['plant',1,true],['Christmas tree',0,false],['clock',0,true],['mirror',0,true],['present',1,true]],examples:['There is a bed.','There are two pillows.','There is a clock.']},
 {name:'Holiday living room',image:'living.webp',q:[['Christmas tree',0,true],['chair',1,true],['bed',0,false],['present',1,true],['clock',0,true],['mirror',0,true],['pillow',1,false],['plant',0,true],['lamp',0,true],['blanket',0,true]],ask:[['chair',1,true],['present',1,true],['bed',0,false],['lamp',0,true],['clock',0,true],['mirror',0,true]],examples:['There is a Christmas tree.','There are two chairs.','There are presents.']}
];
const finalQs=[['star',0,true],['plant',1,false],['present',1,true]];
function model(w,m){return '<div class="model-card"><div class="model-label">'+(m?'Несколько предметов':'Один предмет')+'</div>'+objects(w,m?2:1)+'<div class="model-text">'+(m?'<strong>Are there</strong> any '+w+'s?':'<strong>Is there</strong> a '+w+'?')+'</div><div class="model-translation">'+(m?'Есть ли подарки?':'Есть ли лампа?')+'</div></div>'}
function shuffleParts(parts,i){const orders=[[2,0,1],[1,2,0],[2,1,0],[1,0,2],[2,0,1],[1,2,0]];return orders[i%orders.length].map(j=>parts[j])}
function puzzle(parts,phrase){let bank=shuffleParts(parts,st().i),t=st().tokens[st().i]||[],correct=t.map(i=>bank[i]).join(' ')===parts.join(' ');if(correct)st().done[st().i]=true;else delete st().done[st().i];return '<p class="small">Нажимай на карточки в нужном порядке.</p><div class="tray">'+(t.length?t.map((k,i)=>btn('untoken',esc(bank[k]),i,'token')).join(''):'<span class="small">Здесь будет фраза</span>')+'</div><div class="puzzle-bank">'+bank.map((x,i)=>btn('token',esc(x),i,'token '+(t.includes(i)?'used':''),t.includes(i))).join('')+'</div><div class="button-row">'+btn('clear','Очистить','','soft')+'</div><div class="feedback '+(t.length===parts.length?(correct?'good':'try'):'')+'">'+(t.length===parts.length?(correct?'Well done! '+esc(phrase):'Проверь порядок слов.'):'')+'</div>'}
function qPuzzle(w,m){return puzzle([m?'Are':'Is','there',m?'any '+w+'s?':'a '+w+'?'],question(w,m))}
function aPuzzle(w,m,y){return puzzle([y?'Yes,':'No,','there',m?(y?'are.':"aren't."):(y?'is.':"isn't.")],answer(m,y))}
function answerModel(w,m){return '<div class="answer-group"><div class="prompt">'+esc(question(w,m))+'</div><div class="answer-grid">'+[true,false].map(y=>'<div class="answer-card '+(y?'':'no')+'"><div class="status">'+(y?'Есть':'Нет')+'</div>'+objects(w,m?2:1,!y)+'<div class="phrase">'+esc(answer(m,y))+'</div></div>').join('')+'</div></div><div class="sample">'+(m?'Are there...? — Yes, there are. / No, there aren’t.':'Is there...? — Yes, there is. / No, there isn’t.')+'</div>'}
function fmt(n){return '0'+Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
function rest(){return '<div class="rest-panel"><img class="rest-art" src="'+asset('room.webp')+'" alt="Ёлка, зимнее окно и огоньки"><div class="center"><div id="clock" class="clock">'+fmt(st().remaining)+'</div><p class="rest-text">'+(page===5?'Посмотри вдаль. Поморгай. Расслабь руки и плечи.':'Потянись вверх. Сделай два спокойных вдоха. Отдохни от экрана.')+'</p><div class="button-row">'+btn('timer',timer?'Пауза':'Старт','','primary')+btn('restreset','Сброс','','secondary')+'</div><p class="small">'+(st().remaining===0?'Отлично! Можно продолжать.':'Переходи дальше, когда будешь готова.')+'</p></div></div>'}
function roomState(){let s=st();return s.rooms[s.room]||(s.rooms[s.room]={i:0,sel:{},reveal:{},teacher:{}})}
function roomTabs(){return '<div class="room-tabs">'+rooms.map((r,j)=>btn('room',esc(r.name),j,st().room===j?'room-tab selected':'room-tab')).join('')+'</div>'}
function roomNav(n){return '<div class="step-nav">'+btn('roomitem','Предыдущий',-1,'soft',st().i===0)+'<span>Вопрос '+(st().i+1)+' из '+n+'</span>'+btn('roomitem','Следующий',1,'soft',st().i>=n-1)+'</div>'}
function reward(){let s=states[13],name=s.petName;return '<div class="reward"><img class="surprise-art" src="'+asset('surprise.webp')+'" alt="Маленький белый лисёнок в новогодней коробке"><div class="reward-content"><h2>Happy New Year!</h2><p class="reward-intro">В подарке тебя ждёт маленький зимний друг. Выбери ему имя!</p><div class="pet-names">'+['Snowy','Cookie','Star'].map(x=>btn('petname',x,x,'choice '+(name===x?'good':''))).join('')+'</div>'+(name?'<div class="reward-message"><strong>Hi! I’m '+esc(name)+'!</strong><p>Great job! You are a star!</p>'+btn('audio','Послушать поздравление','Hi! I am '+name+'! Happy New Year! Great job! You are a star!','primary')+'</div>':'<p class="reward-wish">Great job! You are a star!</p>')+'</div></div>'}
function renderContent(){let s=st(),i=s.i,d,w,m,y;switch(page){
case 0:return head('Рассмотри комнату. Назови знакомые предметы и послушай три праздничных слова.')+'<div class="stage-split"><img class="scene-img" src="'+asset('room.webp')+'" alt="Уютная зимняя комната с ёлкой"><div><div class="intro-words">'+['Christmas tree','star','present'].map(vocab).join('')+'</div><p class="small">Нажми на картинку, чтобы послушать слово.</p><div class="sample">Look! It’s Christmas time!</div></div></div>';
case 1:return head('Вспомним, как спросить, есть ли предмет. Сначала один предмет, затем несколько.')+'<div class="model-grid">'+model('lamp',0)+model('present',1)+'</div><p class="small">Прочитай оба вопроса вслух вместе с преподавателем.</p>';
case 2:[w,m]=recall[i];return head('Выбери начало вопроса. Прочитай вопрос целиком.')+picture(w,m?2:1)+'<div class="prompt">… '+esc(m?'any '+w+'s?':'a '+w+'?')+'</div>'+choice(['Is there','Are there'],m)+nav(recall.length);
case 3:[w,m]=qPuzzles[i];return head('Собери вопрос из трёх частей. Начни с одного предмета.')+picture(w,m?2:1)+qPuzzle(w,m)+nav(qPuzzles.length);
case 4:[w,m]=qOral[i];return head('Посмотри на картинку. Задай вопрос без карточек. Если трудно — открой образец.')+picture(w,m?2:1)+reveal(question(w,m))+nav(qOral.length);
case 5:case 9:return head('Отдохнём одну минуту. Таймер можно поставить на паузу.')+rest();
case 6:d=[['lamp',0],['present',1]][i];return head(i===0?'Сначала учимся отвечать на вопрос об одном предмете.':'Теперь учимся отвечать на вопрос о нескольких предметах.')+answerModel(...d)+nav(2);
case 7:[w,m,y]=aPuzzles[i];return head('Собери ответ по порядку. '+(m?'Несколько предметов.':'Один предмет.'))+'<div class="prompt">'+esc(question(w,m))+'</div>'+picture(w,m?2:1,!y)+aPuzzle(w,m,y)+nav(aPuzzles.length);
case 8:[w,m,y]=aOral[i];return head('Посмотри на картинку и ответь вслух. Можно открыть образец.')+'<div class="prompt">'+esc(question(w,m))+'</div>'+picture(w,m?2:1,!y)+reveal(answer(m,y))+nav(aOral.length);
case 10:[w,m,y]=pairs[i];return head('Сначала задай вопрос по картинке. Затем открой карточку и ответь.')+(!s.shown[i]?picture(w,m?2:1)+'<div class="sample">'+esc(m?'Are there any …?':'Is there a …?')+'</div><div class="button-row">'+btn('show','Открыть карточку ответа','','primary')+'</div>': '<div class="prompt">'+esc(question(w,m))+'</div>'+picture(w,m?2:1,!y)+choice([answer(m,true),answer(m,false)],y?0:1))+(s.shown[i]?'<div class="button-row">'+btn('hide','Снова задать вопрос','','soft')+'</div>':'')+nav(pairs.length);
case 11:{let r=rooms[s.room],d=r.q[i];[w,m,y]=d;return head('Выбери комнату, рассмотри картинку и ответь на вопрос.')+roomTabs()+'<div class="detective-layout"><div><div class="detective-scene"><img src="'+asset(r.image)+'" alt="'+esc(r.name)+'"></div><div class="button-row">'+btn('zoom','Увеличить картинку','','soft')+'</div></div><div><div class="prompt">'+esc(question(w,m))+'</div>'+choice([answer(m,true),answer(m,false)],y?0:1)+'</div></div>'+roomNav(r.q.length)}
case 12:{let r=rooms[s.room],d=r.ask[i];[w,m,y]=d;return head('Теперь задавай вопросы учителю. Выбирай комнату и предмет, который нужно проверить.')+roomTabs()+'<div class="room-grid"><div><img class="scene-img" src="'+asset(r.image)+'" alt="'+esc(r.name)+'"></div><div class="ask-prompt">'+picture(w,m?2:1)+'<p class="sample">'+esc(translations[words.indexOf(w)])+'</p>'+reveal(question(w,m))+'<div class="button-row">'+btn('teacher','Проверить ответ','','primary')+'</div>'+(s.teacher[i]?'<div class="reveal-box">'+esc(answer(m,y))+'</div>':'')+'</div></div>'+roomNav(r.ask.length)+'<div class="divider"></div><div class="button-row">'+btn('describe',s.describe?'Скрыть':'Дополнительно: опиши комнату','','soft')+'</div>'+(s.describe?'<div class="describe"><p>Скажи, что есть в комнате. Используй There is / There are.</p>'+r.examples.map(x=>'<p class="sample">'+esc(x)+'</p>').join('')+'</div>':'')}
case 13:{if(s.opened)return head('Ты открыла подарок!')+reward();[w,m,y]=finalQs[i];let n=Object.keys(s.done).filter(k=>s.done[k]).length;return head('Ответь на три вопроса, чтобы открыть подарок.')+'<div class="gift">'+sprite('present')+'</div><div class="pill-row" aria-label="Готово '+n+' из 3">'+finalQs.map((_,j)=>'<div class="pill '+(s.done[j]?'complete':'')+'"></div>').join('')+'</div><div class="count">'+n+' из 3 ответов</div><div class="prompt">'+esc(question(w,m))+'</div>'+picture(w,m?2:1,!y)+choice([answer(m,true),answer(m,false)],y?0:1)+nav(3)+(n===3?'<div class="button-row">'+btn('open','Открыть подарок','','primary')+'</div>':'')}
case 14:return states[13].opened?reward():'<div class="finish"><h2>Happy New Year!</h2><p>Great job! You are a star!</p></div>';
}}
const lengths={2:recall.length,3:qPuzzles.length,4:qOral.length,6:2,7:aPuzzles.length,8:aOral.length,10:pairs.length,13:3};
function render(){document.querySelector('.hero').classList.toggle('compact',page!==0);let n=stage(),passed=stages.slice(0,n).reduce((a,b)=>a+b[1],0);$('#nav').innerHTML=stages.map((s,i)=>'<button class="nav-item '+(i===n?'active ':'')+(s[1]===1?'rest':'')+'" data-page="'+s[2]+'"><span>'+esc(s[0])+'</span><span class="nav-time">'+s[1]+' мин</span></button>').join('');$('#current').textContent=page===14?'Урок завершён':stages[n][0];$('#progress-label').textContent=page===14?'44 / 44 мин':'Этап '+(n+1)+' из '+stages.length;$('#bar').style.width=(page===14?100:passed/44*100)+'%';activity.className='activity';activity.innerHTML=renderContent();$('#prev').disabled=page===0;$('#next').disabled=page===14;$('#next').textContent=page===13?'Завершить':'Дальше';$('#position').textContent=(page+1)+' / 15'}
function stop(){if(timer){clearInterval(timer);timer=null}}
function goto(n){stop();page=Math.max(0,Math.min(14,n));render();if(window.innerWidth<=720)activity.scrollIntoView({block:'start'});}
activity.addEventListener('click',e=>{let b=e.target.closest('button[data-action]');if(!b)return;let a=b.dataset.action,v=b.dataset.val,s=st(),i=s.i;switch(a){
case 'audio':if('speechSynthesis' in window){speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(v);u.lang='en-GB';u.rate=.8;speechSynthesis.speak(u);}return;
case 'choice':s.sel[i]=+v;if(page===13)s.done[i]=(+v===(finalQs[i][2]?0:1));break;
case 'item':s.i=Math.max(0,Math.min((lengths[page]||1)-1,i+Number(v)));break;
case 'reveal':s.reveal[i]=!s.reveal[i];break;
case 'token':{let t=s.tokens[i]||(s.tokens[i]=[]);if(!t.includes(+v))t.push(+v);break;}
case 'untoken':s.tokens[i].splice(+v,1);break;
case 'clear':s.tokens[i]=[];break;
case 'timer':if(timer){stop()}else{if(s.remaining===0)s.remaining=60;timer=setInterval(()=>{s.remaining--;let el=$('#clock');if(el)el.textContent=fmt(s.remaining);if(s.remaining<=0){stop();render()}},1000)}break;
case 'restreset':stop();s.remaining=60;break;
case 'show':s.shown[i]=true;break;
case 'hide':s.shown[i]=false;break;
case 'teacher':s.teacher[i]=!s.teacher[i];break;
case 'zoom':{$('#zoomImage').src=asset(rooms[s.room].image);$('#zoomImage').alt=rooms[s.room].name;$('#zoomDialog').showModal();return;}
case 'room':{let old=roomState();old.i=s.i;old.sel=s.sel;old.reveal=s.reveal;old.teacher=s.teacher;s.room=+v;let next=roomState();s.i=next.i;s.sel=next.sel;s.reveal=next.reveal;s.teacher=next.teacher;break;}
case 'roomitem':s.i=Math.max(0,Math.min((page===11?rooms[s.room].q.length:rooms[s.room].ask.length)-1,i+Number(v)));break;
case 'describe':s.describe=!s.describe;break;
case 'petname':states[13].petName=v;break;
case 'open':if(finalQs.every((_,j)=>s.done[j]))s.opened=true;break;
}render()});
$('#nav').addEventListener('click',e=>{let b=e.target.closest('[data-page]');if(b)goto(+b.dataset.page)});
$('#prev').onclick=()=>goto(page-1);$('#next').onclick=()=>goto(page+1);
$('#closeZoom').onclick=()=>$('#zoomDialog').close();$('#reset').onclick=()=>$('#resetDialog').showModal();$('#cancel').onclick=()=>$('#resetDialog').close();$('#confirm').onclick=()=>{stop();states=Array.from({length:15},newState);$('#resetDialog').close();goto(0)};render();