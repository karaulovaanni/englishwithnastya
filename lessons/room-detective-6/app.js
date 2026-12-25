const old=['bed','desk','chair','wardrobe','bookcase','lamp','mirror','window','door','carpet'];
const fresh=['pillow','blanket','clock','poster','plant'];
const ru=['кровать','письменный стол','стул','шкаф','книжный шкаф','лампа','зеркало','окно','дверь','ковёр','подушка','одеяло','часы','постер','растение'];
const words=[...old,...fresh];
const stages=[['Повторение',4,'↻',0],['Чтение',5,'▤',2],['Минутка отдыха',1,'☕',3],['Новые слова',6,'✦',4],['Вопросы: правило',3,'?',8],['Вопросы: практика',6,'?',9],['Минутка отдыха',1,'☕',12],['Ответы: правило',3,'✓',13],['Ответы: практика',4,'✓',14],['Room detective',5,'⌕',16],['Mystery room',4,'✧',18]];
const titles=['Назови предметы','Что есть в комнате?','Ben’s room','Минутка отдыха','Listen and repeat','Find the object','What is missing?','Make a sentence','Is there? / Are there?','Выбери начало вопроса','Собери вопрос','Задай вопрос','Минутка отдыха','Yes / No','Выбери короткий ответ','Ответь сама','Room detective','Теперь ты детектив!','Mystery room','Great job!'];
const $=s=>document.querySelector(s), A=$('#activity');
let page=0, timer=null, states=Array.from({length:20},()=>({i:0,choices:{},reveal:{},tokens:{},remaining:60,secret:Math.random()<.5?0:1,asked:[],guess:null}));
const st=()=>states[page], esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function sprite(w,extra=''){let idx=words.indexOf(w),n=idx>=10,j=n?idx-10:idx;return '<span role="img" aria-label="'+esc(w)+'" class="sprite '+(n?'new ':'')+extra+'" style="background-position:'+((j%5)*25)+'% '+(n?0:Math.floor(j/5)*100)+'%"></span>'}
function objects(ws,abs=false){return '<div class="objects '+(ws.length===1?'one ':'')+(abs?'absent':'')+'">'+ws.map(w=>sprite(w)).join('')+'</div>'}
function pic(ws,abs=false){return '<div class="picture">'+objects(ws,abs)+'</div>'}
function stage(){let x=0;stages.forEach((s,i)=>{if(page>=s[3])x=i});return x}
function head(desc){const n=stage();return '<div class="head"><div><h2>'+titles[page]+'</h2><p>'+desc+'</p></div><span class="time">'+stages[n][1]+' мин · '+stages[n][0]+'</span></div>'}
function btn(action,label,arg='',klass='secondary'){return '<button class="'+klass+'" data-action="'+action+'" data-val="'+esc(arg)+'">'+label+'</button>'}
function itemnav(n){return '<div class="item-nav">'+btn('item','←','-1','soft').replace('data-action=',(st().i===0?'disabled ':'')+'data-action=')+'<span>Задание '+(st().i+1)+' из '+n+'</span>'+btn('item','→','1','soft').replace('data-action=',(st().i===n-1?'disabled ':'')+'data-action=')+'</div>'}
function feedback(correct){let c=st().choices[st().i];return '<div aria-live="polite" class="feedback '+(c===undefined?'':c===correct?'good':'try')+'">'+(c===undefined?'':c===correct?'Well done!':'Попробуй ещё раз. У тебя получится!')+'</div>'}
function choices(options,correct){return '<div class="choices">'+options.map((x,i)=>btn('choice',esc(x),i,'choice '+(st().choices[st().i]===i?(i===correct?'good':'try'):''))).join('')+'</div>'+feedback(correct)}
function reveal(text){return '<div class="center">'+btn('reveal',st().reveal[st().i]?'Скрыть образец':'Показать образец','','soft')+'</div><div class="reveal-box">'+(st().reveal[st().i]?esc(text):'')+'</div>'}
function cards(ws,mode='audio',correct=''){return '<div class="grid">'+ws.map(w=>{let i=words.indexOf(w),sel=st().choices[st().i]===i;return btn(mode,sprite(w)+(mode==='audio'?'<span class="word">'+w+'</span><span class="ru">'+ru[i]+'</span><span class="sub">▶ Послушать</span>':''),mode==='audio'?w:i,'word-card '+(sel&&mode!=='audio'?(w===correct?'good':'try'):''))}).join('')+'</div>'}
const rev=[['bed',false,'There is a bed.'],['chair',false,'There are two chairs.','chair'],['mirror',true,"There isn’t a mirror."],['lamp',true,"There aren’t any lamps.",'lamp']];
const reading=['Hi! I am Ben.','My room is small but beautiful.','There is a blue bed and a yellow lamp.','There are two windows.','There is a green carpet.','There isn’t a desk.','There aren’t any chairs.','There is a cat in my room.','My cat is funny!'];
const reads=[['The room is small.',0],['There is a blue bed.',0],['There are three windows.',1],["There isn’t a desk.",0],['There are two chairs.',1],['The cat is funny.',0]];
const sentences=[['pillow',false,'There is a pillow.'],['plant',false,'There are two plants.','plant'],['clock',false,'There is a clock.'],['poster',true,"There isn’t a poster."],['blanket',true,"There aren’t any blankets.",'blanket']];
const qs=[['a clock','clock',0],['any plants','plant',1],['a pillow','pillow',0],['any posters','poster',1],['a blanket','blanket',0]];
const assemble=[['lamp','a lamp',0],['plant','any plants',1],['mirror','a mirror',0],['chair','any chairs',1],['poster','a poster',0]];
const speakQ=[['lamp',0,'Is there a lamp?'],['plant',1,'Are there any plants?'],['pillow',0,'Is there a pillow?']];
const ans=[['lamp',0,true],['mirror',0,false],['chair',1,true],['plant',1,false],['clock',0,true]];
const oral=[['blanket',0,true],['poster',0,false],['pillow',1,true]];
const roomData=[['bed',23,68,31],['pillow',20,51,13],['pillow',29,50,13],['blanket',24,70,19],['clock',53,25,15],['poster',78,28,21],['plant',89,74,16],['chair',58,73,18],['lamp',43,62,15]];
const roomA=[['bed',24,66,34],['pillow',12,78,13],['pillow',44,78,13],['lamp',51,67,16],['poster',71,27,22],['plant',87,78,16],['plant',72,77,13]];
const roomB=[['carpet',42,84,24],['bed',19,62,28],['clock',45,27,15],['desk',70,57,25],['chair',58,83,15],['chair',88,82,15]];
function scene(data){return '<div class="scene">'+data.map(([w,x,y,size])=>sprite(w).replace('style="','style="left:'+x+'%;top:'+y+'%;width:'+size+'%;')).join('')+'</div>'}
const question=(w,m)=>m?'Are there any '+(w==='chair'?'chairs':w+'s')+'?':'Is there a '+w+'?';
const answer=(m,y)=>m?(y?'Yes, there are.':"No, there aren’t."):(y?'Yes, there is.':"No, there isn’t.");
const detective=[['clock',0,true],['mirror',0,false],['pillow',1,true],['chair',1,true],['poster',0,true]];
const bank=[['lamp',0],['clock',0],['poster',0],['chair',1],['plant',1],['desk',0]];
function questionPic(d){return pic(d[0]===undefined?[]:d[1]?[d[0],d[0]]:[d[0]],d[2]===false)}
function model(w,m){return '<div class="model-card"><div class="model-label">'+(m?'Несколько предметов':'Один предмет')+'</div>'+objects(m?[w,w]:[w])+'<div class="positive">'+(m?'There are two chairs.':'There is a lamp.')+'</div><span>↓</span><div class="question-model">'+question(w,m)+'</div><div class="translate">'+(m?'Есть стулья?':'Есть лампа?')+'</div></div>'}
function answerModel(w,m){return '<div class="answer-group"><div class="prompt">'+question(w,m)+'</div><div class="answer-grid">'+[true,false].map(y=>'<div class="answer-card '+(y?'':'no')+'"><span class="state">'+(y?'✓ Есть':'Нет')+'</span>'+objects(m?[w,w]:[w],!y)+'<strong>'+answer(m,y)+'</strong></div>').join('')+'</div></div>'}
function assembleUI(d){let [w,phrase,m]=d, target=[m?'Are':'Is','there',phrase,'?'],bank=[phrase,'there','?',m?'Are':'Is'],tokens=st().tokens[st().i]||[],correct=tokens.map(i=>bank[i]).join(' ')===target.join(' ');return pic(m?[w,w]:[w])+'<div class="sentence-tray">'+(tokens.length?tokens.map((t,i)=>btn('untoken',esc(bank[t]),i,'token')).join(''):'<span class="tray-empty">Нажимай на части предложения по порядку.</span>')+'</div><div class="wordbank">'+bank.map((t,i)=>btn('token',esc(t),i,'token '+(tokens.includes(i)?'used':''))).join('')+'</div><div class="center">'+btn('clear','Очистить','','soft')+'</div><div class="feedback '+(tokens.length===4?(correct?'good':'try'):'')+'">'+(tokens.length===4?(correct?'Well done! '+question(w,m):'Проверь порядок слов.'):'')+'</div>'}
function restUI(){const second=page===12;return '<div class="rest-panel"><div class="rest-art">'+sprite(second?'plant':'clock')+'</div><div class="center"><div class="clock" id="clock">'+fmt(st().remaining)+'</div><p class="rest-text">'+(second?'Потянись вверх. Расслабь плечи. Сделай два спокойных вдоха.':'Отложи мышку. Посмотри вдаль, поморгай и расслабь руки.')+'</p><div class="button-row">'+btn('timer',timer?'Пауза':'Старт','','primary')+btn('restreset','Сброс','','secondary')+'</div><div class="rest-status" id="restStatus">'+(st().remaining===0?'Отлично! Можно продолжать.':'Переходи дальше, когда будешь готова.')+'</div></div></div>'}
function fmt(n){return '0'+Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
function content(){let i=st().i,d;switch(page){
case 0:return head('Вспомни слова. Назови предмет, затем проверь произношение.')+cards(old);
case 1:d=rev[i];return head('Посмотри на картинку и скажи предложение.')+pic(d[3]?[d[0],d[3]]:[d[0]],d[1])+reveal(d[2])+itemnav(rev.length);
case 2:d=reads[i];return head('Прочитай историю Бена. Затем выбери Yes или No.')+'<div class="reading-grid"><img class="reading-image" src="../whats-in-my-room/assets/ben.webp" alt="Бен и его комната"><div class="reading-text">'+reading.map(x=>'<p>'+esc(x)+'</p>').join('')+'</div></div><div class="read-check"><div class="prompt">'+esc(d[0])+'</div>'+choices(['Yes','No'],d[1])+itemnav(reads.length)+'</div>';
case 3:case 12:return head('Одна минута, чтобы отдохнуть.')+restUI();
case 4:return head('Послушай каждое слово и повтори его вслух.')+cards(fresh);
case 5:d=fresh[i];return head('Найди предмет. Можно послушать слово.')+'<div class="sample">'+d+' '+btn('audio','▶',d,'small-action')+'</div>'+cards(fresh,'choice',d)+feedback(words.indexOf(d))+itemnav(5);
case 6:d=fresh[i];return head('Какого предмета не хватает?')+'<div class="grid">'+fresh.map(w=>'<div class="missing-card '+(w===d?'blank':'')+'">'+(w===d?'?':sprite(w))+'</div>').join('')+'</div>'+choices([d,fresh[(i+2)%5],fresh[(i+4)%5]].sort(),[d,fresh[(i+2)%5],fresh[(i+4)%5]].sort().indexOf(d))+itemnav(5);
case 7:d=sentences[i];return head('Посмотри на картинку. Скажи, что есть или чего нет.')+pic(d[3]?[d[0],d[3]]:[d[0]],d[1])+'<div class="sample">There is / There are / There isn’t / There aren’t</div>'+reveal(d[2])+itemnav(5);
case 8:return head('Смотри, как из обычного предложения получится вопрос. Пока только вопросы!')+'<div class="model-grid">'+model('lamp',0)+model('chair',1)+'</div><div class="model-note">Is there a …? · Are there any …?</div>';
case 9:d=qs[i];return head('Выбери Is there или Are there. Прочитай весь вопрос.')+pic(d[2]?[d[1],d[1]]:[d[1]])+'<div class="prompt">… '+d[0]+'?</div>'+choices(['Is there','Are there'],d[2])+itemnav(qs.length);
case 10:d=assemble[i];return head('Собери вопрос из готовых частей.')+assembleUI(d)+itemnav(assemble.length);
case 11:d=speakQ[i];return head('Посмотри на картинку и задай вопрос по-английски.')+pic(d[1]?[d[0],d[0]]:[d[0]])+reveal(d[2])+itemnav(speakQ.length);
case 13:return head('Теперь научимся отвечать на знакомые вопросы.')+answerModel('lamp',0)+answerModel('chair',1);
case 14:d=ans[i];return head('Посмотри на картинку и выбери короткий ответ.')+questionPic(d)+'<div class="prompt">'+question(d[0],d[1])+'</div>'+choices([answer(d[1],true),answer(d[1],false)],d[2]?0:1)+itemnav(ans.length);
case 15:d=oral[i];return head('Ответь вслух. Проверь себя, если нужно.')+questionPic(d)+'<div class="prompt">'+question(d[0],d[1])+'</div>'+reveal(answer(d[1],d[2]))+itemnav(oral.length);
case 16:d=detective[i];return head('Рассмотри комнату. Ответь на вопросы детектива.')+'<div class="room-grid"><div>'+scene(roomData)+'</div><div><div class="prompt">'+question(d[0],d[1])+'</div>'+choices([answer(d[1],true),answer(d[1],false)],d[2]?0:1)+itemnav(detective.length)+'</div></div>';
case 17:d=[['lamp',0],['plant',1],['pillow',1]][i];return head('Поменяйтесь ролями: ты задаёшь учителю три вопроса.')+scene(roomData)+'<div class="prompt">Задай вопрос про '+ru[words.indexOf(d[0])]+(d[1]?' (несколько)':'')+'.</div>'+reveal(question(d[0],d[1]))+itemnav(3);
case 18:{let s=st(), rooms=[roomA,roomB], q=s.asked.at(-1),d=q===undefined?null:bank[q],isRight=s.guess===s.secret;return head('Одна комната загадана. Задавай вопросы и угадай, какая это комната.')+'<div class="room-compare">'+rooms.map((r,j)=>'<div class="room-panel"><h3>Room '+(j?'B':'A')+'</h3>'+scene(r)+'</div>').join('')+'</div><div class="prompt">Ask a question!</div><div class="ask-bank">'+bank.map((x,j)=>btn('ask',question(...x),j,s.asked.includes(j)?'soft':'secondary')).join('')+'</div><div class="answer-display">'+(d?answer(d[1],rooms[s.secret].some(x=>x[0]===d[0])):'')+'</div><div class="center"><div class="button-row">'+btn('guess','Room A',0,'primary')+btn('guess','Room B',1,'primary')+'</div><div class="feedback '+(s.guess===null?'':isRight?'good':'try')+'">'+(s.guess===null?'':isRight?'Great detective!':'Попробуй спросить ещё.')+'</div></div><div class="button-row">'+btn('again','Играть ещё','','soft')+btn('roles','Меняемся ролями','','soft')+'</div><div class="reveal-box">'+(s.roles?'Теперь загадай комнату сама. Учитель задаёт вопросы, а ты отвечаешь.':'')+'</div>'}
case 19:return '<div class="end"><div class="star-end">✦</div><h2>Great job!</h2><p>You are a great detective!</p>'+btn('reset','Начать заново','','secondary')+'</div>';
}}
function render(){const n=stage();$('#nav').innerHTML=stages.map((s,i)=>'<button class="nav-item '+(i===n?'active ':'')+(s[1]===1?'rest':'')+'" data-page="'+s[3]+'"><span class="nav-icon">'+s[2]+'</span><span class="nav-name">'+s[0]+'</span><span class="nav-min">'+s[1]+' мин</span></button>').join('');$('#currentStage').textContent=page===19?'Урок завершён':stages[n][0];$('#stageNum').textContent=page===19?'42 / 42 мин':'Этап '+(n+1)+' из '+stages.length;$('#progressBar').style.width=(page===19?100:n/11*100)+'%';A.innerHTML=content();$('#prev').disabled=page===0;$('#next').disabled=page===19;$('#next').textContent=page===18?'Завершить':'Дальше';$('#position').textContent=(page+1)+' / 20'}
function stop(){if(timer){clearInterval(timer);timer=null}}
function goto(n){stop();page=Math.max(0,Math.min(19,n));render();if(window.innerWidth<=720)A.scrollIntoView({block:'start'});}
const lens={1:4,2:6,5:5,6:5,7:5,9:5,10:5,11:3,14:5,15:3,16:5,17:3};
A.addEventListener('click',e=>{let b=e.target.closest('button[data-action]');if(!b)return;let a=b.dataset.action,v=b.dataset.val,s=st();switch(a){
case 'audio':if('speechSynthesis' in window){speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(v);u.lang='en-GB';u.rate=.8;speechSynthesis.speak(u);}return;
case 'choice':s.choices[s.i]=Number(v);break;
case 'item':s.i=Math.max(0,Math.min((lens[page]||1)-1,s.i+Number(v)));break;
case 'reveal':s.reveal[s.i]=!s.reveal[s.i];break;
case 'token':{let t=s.tokens[s.i]||(s.tokens[s.i]=[]);if(!t.includes(+v))t.push(+v);break;}
case 'untoken':s.tokens[s.i].splice(+v,1);break;
case 'clear':s.tokens[s.i]=[];break;
case 'timer':if(timer){stop()}else{if(s.remaining===0)s.remaining=60;timer=setInterval(()=>{s.remaining--;let el=$('#clock');if(el)el.textContent=fmt(s.remaining);if(s.remaining<=0){stop();render()}},1000)}break;
case 'restreset':stop();s.remaining=60;break;
case 'ask':s.asked.push(+v);break;
case 'guess':s.guess=+v;break;
case 'again':s.secret=1-s.secret;s.asked=[];s.guess=null;s.roles=false;break;
case 'roles':s.roles=!s.roles;break;
case 'reset':$('#resetDialog').showModal();return;
}render()});
$('#nav').addEventListener('click',e=>{let b=e.target.closest('[data-page]');if(b)goto(+b.dataset.page)});
$('#prev').onclick=()=>goto(page-1);$('#next').onclick=()=>goto(page+1);
$('#cancelReset').onclick=()=>$('#resetDialog').close();$('#confirmReset').onclick=()=>{location.reload()};
document.querySelectorAll('[data-hero]').forEach(x=>x.innerHTML=sprite(x.dataset.hero));render();