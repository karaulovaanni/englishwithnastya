"use strict";
const W=[
{en:"bed",ru:"кровать"},{en:"desk",ru:"письменный стол"},{en:"chair",ru:"стул"},{en:"wardrobe",ru:"шкаф для одежды"},{en:"bookcase",ru:"книжный шкаф"},
{en:"lamp",ru:"лампа"},{en:"mirror",ru:"зеркало"},{en:"window",ru:"окно"},{en:"door",ru:"дверь"},{en:"carpet",ru:"ковёр"}];
const old=[0,1,2,3,4], fresh=[5,6,7,8,9];
const ORDER=[0,1,2,3,4,5,6,14,7,8,9,15,10,11,12,13];
const GROUPS=[{name:"Повторение",icon:"🧩",time:4,start:0,end:1},{name:"Новые слова",icon:"🌷",time:6,start:2,end:5},{name:"One or many?",icon:"👀",time:3,start:6,end:6},{name:"Минутка отдыха",icon:"🌿",time:1,start:14,end:14,rest:true},{name:"Грамматика",icon:"💡",time:5,start:7,end:7},{name:"Практика",icon:"✏️",time:5,start:8,end:9},{name:"Минутка отдыха",icon:"☁️",time:1,start:15,end:15,rest:true},{name:"Описание комнаты",icon:"🏡",time:6,start:10,end:11},{name:"Dream Room",icon:"🎨",time:7,start:12,end:12},{name:"Reading",icon:"📖",time:4,start:13,end:13}];
const TITLES=[
["Name the objects","Назови предмет. Нажми на картинку, чтобы проверить себя."],
["Make a sentence","Посмотри на картинку и скажи целое предложение."],
["Listen and repeat","Посмотри на картинку, нажми и повтори слово."],
["Find the object","Найди предмет, который назван по-английски."],
["What's missing?","Запомни пять предметов. Один из них исчезнет."],
["Make a sentence","Назови предмет и составь фразу по образцу."],
["One or many?","Посмотри, сколько предметов на картинке, и выбери предложение."],
["There isn't / There aren't","Посмотри, как сказать, что предмета или предметов нет."],
["Make it negative","Представь, что предметы исчезли. Выбери отрицательное предложение."],
["Choose the correct phrase","Выбери предложение, которое подходит к картинке."],
["Look at the room","Посмотри на комнату и выбери верное предложение."],
["Describe the room","Составь три предложения о комнате. Используй подсказки."],
["My Dream Room","Выбери мебель для своей комнаты. Добавляй и убирай предметы."],
["Ben's Cool Room","Прочитай текст, а затем выбери Yes или No."],["Time for a break!","Минутка отдыха — можно не смотреть на экран."],["A little break","Отдохни перед описанием комнаты."]];
const $=s=>document.querySelector(s);
const activity=$("#activity");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const nums=["zero","one","two","three","four"];
function init(){return {page:0,muted:false,tasks:Array.from({length:16},()=>({i:0,answers:{},revealed:{},seen:{},hidden:false,remaining:60,running:false,endsAt:0})),room:W.map(()=>0),showSentences:false,finished:false}}
let state=init(), breakInterval=null;
function task(){return state.tasks[state.page]}
function word(i,n=1){return W[i].en+(n===1?"":"s")}
function pos(i,n){return n===1?"There is a "+word(i)+".":"There are "+nums[n]+" "+word(i,n)+"."}
function neg(i,n){return n===1?"There isn't a "+word(i)+".":"There aren't any "+word(i,2)+"."}
function sprite(i,extra="",style=""){return '<span class="sprite '+extra+'" style="background-position:'+((i%5)*25)+'% '+(i<5?0:100)+'%;'+style+'" role="img" aria-label="'+esc(W[i].en)+'"></span>'}
function countArt(i,n=1){return '<div class="count-art '+(n===1?"one":"many")+'">'+Array.from({length:n},()=>sprite(i)).join("")+'</div>'}
function speak(str){if(state.muted||!("speechSynthesis" in window))return;try{speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(str);u.lang="en-GB";u.rate=.8;speechSynthesis.speak(u)}catch(_){}}
function button(action,label,cls="secondary",data=""){return '<button type="button" class="'+cls+'" data-action="'+action+'" '+data+'>'+label+'</button>'}
function header(title,desc,tag=""){return '<div class="task-head"><div><h2>'+esc(title)+'</h2><p>'+esc(desc)+'</p></div>'+(tag?'<span class="tag">'+esc(tag)+'</span>':"")+'</div>'}
function itemNav(total){const i=task().i;return '<div class="itemnav">'+button("item-prev","Назад","secondary",i===0?"disabled":"")+'<span>'+Math.min(i+1,total)+' из '+total+'</span>'+button("item-next",i===total-1?"Готово":"Следующий","soft")+'</div>'}
function feedback(){const a=task().answers[task().i];return '<div class="feedback '+(a?(a.ok?"ok":"try"):"")+'" role="status">'+(a?(a.ok?((state.page===3||state.page===4)?"Отлично! Назови слово ещё раз.":"Отлично! Прочитай фразу целиком."):"Попробуй ещё раз. У тебя получится!"):"Выбери ответ.")+'</div>'}
function choices(items,correct,opts={}){const a=task().answers[task().i];return '<div class="choices '+(opts.two?"two":"")+'">'+items.map((label,j)=>button("answer",opts.html?label:esc(label),"choice "+(a&&a.idx===j?(a.ok?"correct":"incorrect"):""),'data-value="'+j+'" data-correct="'+correct+'"')).join("")+'</div>'+feedback()}
function showCards(ids,mode){return '<div class="cardgrid">'+ids.map(i=>{let revealed=task().seen[i]||mode==="learn";return '<button class="word-card '+(task().seen[i]?"revealed":"")+'" data-action="word" data-id="'+i+'">'+sprite(i)+'<span class="word">'+(revealed?W[i].en:"?")+'</span><span class="translation">'+(revealed?esc(W[i].ru):"Назови предмет")+'</span><span class="mini-label">'+(revealed?"🔊 Послушать":"Проверить")+'</span></button>'}).join("")+'</div>'}
function reveal(text){return '<div class="reveal">'+(task().revealed[task().i]?esc(text):"")+'</div><div class="center">'+button("reveal",task().revealed[task().i]?"Скрыть ответ":"Показать пример","soft")+'</div>'}
const REV=[ [0,1],[2,2],[1,1],[4,3],[3,1] ];
const MANY=[[5,2],[6,1],[7,3],[8,1],[9,2]];
const NEG=[[6,1],[9,1],[2,2],[1,1],[7,2]];
const PHRASES=[{id:0,n:1,abs:true,options:["There isn't a bed.","There aren't any beds."],correct:0},{id:2,n:2,abs:true,options:["There isn't a chair.","There aren't any chairs."],correct:1},{id:4,n:1,abs:false,options:["There is a bookcase.","There isn't a bookcase."],correct:0},{id:6,n:1,abs:true,options:["There is a mirror.","There isn't a mirror."],correct:1}];
const FIXED={0:1,2:2,5:1,6:1};
const ROOMQ=[{id:0,n:1,right:0},{id:5,n:1,right:0},{id:2,n:2,right:0},{id:1,n:1,right:1},{id:9,n:1,right:1}];
const READING=[["The room is small.",0],["There is a blue bed.",0],["There are three windows.",1],["There isn't a desk.",0],["There are two chairs.",1],["The cat is funny.",0]];
function scene(obj,label="Room",fixed=false){
 const positions={bed:[[17,67,30]],desk:[[52,65,24]],chair:[[55,79,18],[76,78,18],[87,78,16]],wardrobe:[[88,43,24]],bookcase:[[70,37,20]],lamp:[[37,69,13],[25,32,12],[80,34,11]],mirror:[[54,33,19]],window:[[22,28,20],[45,27,19],[70,26,18]],door:[[92,46,19]],carpet:[[49,88,36],[23,88,26],[77,88,26]]};
 const fp={bed:[[23,65,32]],chair:[[62,69,20],[83,73,20]],lamp:[[43,70,13]],mirror:[[62,29,19]]};
 let out="",num=0;
 W.forEach((v,i)=>{const n=obj[i]||0;num+=n;for(let j=0;j<n;j++){let p=(fixed?fp[v.en]:positions[v.en])||positions[v.en];let z=p[j]||[Math.min(89, p[0][0]+j*12),Math.min(87,p[0][1]+j*9),p[0][2]*.79];out+=sprite(i,"room-piece "+v.en,"left:"+z[0]+"%;top:"+z[1]+"%;width:"+z[2]+"%;")}})
 return '<div class="scene" role="img" aria-label="'+esc(label+": "+W.filter((v,i)=>obj[i]).map((v)=>obj[W.indexOf(v)]+" "+word(W.indexOf(v),obj[W.indexOf(v)])).join(", "))+'">'+(num?out:'<div class="empty">Добавь мебель</div>')+'</div>';
}
function grammarCard(i,n,abs){return '<div class="grammar-card '+(abs?"no":"yes")+'"><span class="state">'+(abs?"✗ Нет":"✓ Есть")+'</span><div class="'+(abs?"negative-image":"")+'">'+countArt(i,n)+'</div><strong>'+esc(abs?neg(i,n):pos(i,n))+'</strong><small>'+(abs?(n===1?"Нет лампы.":"Нет стульев."):(n===1?"Есть лампа.":"Есть два стула."))+'</small></div>'}
function roomPrompts(){return '<div class="speak-prompts"><span class="prompt">There is a ...</span><span class="prompt">There are two ...</span><span class="prompt">There isn’t a ...</span><span class="prompt">There aren’t any ...</span></div>'}
function render(){
 let p=state.page, t=task(); $(".hero").classList.toggle("compact",p!==0); let gi=GROUPS.findIndex(g=>p>=g.start&&p<=g.end), g=GROUPS[gi];
 const orderIndex=ORDER.indexOf(p);
 $("#nav").innerHTML=GROUPS.map((a,i)=>'<button class="nav-group '+(i===gi?"active":"")+(a.rest?" rest-link":"")+'" data-action="jump" data-id="'+a.start+'" '+(i===gi?'aria-current="step"':'')+'><span class="nav-icon">'+a.icon+'</span><span class="nav-text">'+a.name+'</span><span class="nav-time">'+a.time+' мин</span></button>').join("");
 $("#step-label").textContent=g.name;$("#step-count").textContent=(gi+1)+" / "+GROUPS.length;$("#progress").style.width=((orderIndex+1)/ORDER.length*100)+"%";$(".track").setAttribute("aria-valuemax",String(ORDER.length));$(".track").setAttribute("aria-valuenow",orderIndex+1);$("#task-count").textContent="Экран "+(orderIndex+1)+" из "+ORDER.length;$("#prev").disabled=orderIndex===0;$("#next").textContent=p===13?"Завершить":g.rest?"Продолжить урок":"Дальше";
 let out=header(...TITLES[p],"Время раздела · "+g.time+" мин");
 if(state.finished){activity.innerHTML='<div class="completion"><div class="star">🌟</div><h2>Well done!</h2><p>Ты умеешь описывать комнату: говорить, что в ней есть и чего нет.</p>'+button("jump","Вернуться к уроку","primary",'data-id="0"')+'</div>';return}
 switch(p){
 case 0: out+=showCards(old,"review")+'<p class="support-note">Сначала назови слово, затем нажми на карточку.</p>';break;
 case 1:{let [i,n]=REV[t.i];out+='<div class="single-item"><div class="picture-card large">'+countArt(i,n)+'</div><div class="sample">'+(n===1?"There is a ...":"There are "+nums[n]+" ...")+'</div>'+reveal(pos(i,n))+itemNav(REV.length)+'</div>';break}
 case 2:out+=showCards(fresh,"learn")+'<p class="support-note">Повтори каждое слово 2–3 раза.</p>';break;
 case 3:{let i=fresh[t.i];let order=[fresh[(t.i+2)%5],fresh[(t.i+4)%5],fresh[(t.i+1)%5],fresh[t.i],fresh[(t.i+3)%5]]; const shift=t.i%3;order=order.slice(shift).concat(order.slice(0,shift));let correct=order.indexOf(i);out+='<div class="question soundword">'+W[i].en+' '+button("speak","🔊","word-audio",'data-text="'+W[i].en+'"')+'</div><div class="cardgrid">'+order.map((v,j)=>{let a=t.answers[t.i];return button("answer",sprite(v),'word-card '+(a&&a.idx===j?(a.ok?'revealed':'incorrect'):""),'aria-label="Картинка '+(j+1)+'" data-value="'+j+'" data-correct="'+correct+'"')}).join("")+'</div>'+feedback()+itemNav(5);break}
 case 4:{let i=fresh[(t.i*2+1)%5];out+='<div class="missing-grid">'+fresh.map(v=>'<div class="missing-card '+(t.hidden&&v===i?"empty-cell":"")+'">'+(t.hidden&&v===i?"?":sprite(v))+'</div>').join("")+'</div>';if(!t.hidden){out+='<div class="center">'+button("hide-object","Готова!","primary")+'</div>'}else{out+='<div class="question">Какой предмет исчез?</div>'+choices(fresh.map(v=>W[v].en),fresh.indexOf(i),{two:true})+itemNav(3)}break}
 case 5:{let i=fresh[t.i];out+='<div class="single-item"><div class="picture-card large">'+countArt(i,1)+'</div><div class="sample">There is a ...</div>'+reveal(pos(i,1))+itemNav(5)+'</div>';break}
 case 6:{let [i,n]=MANY[t.i];let right=t.i%2;let sentences=right?[pos(i,n===1?2:1),pos(i,n)]:[pos(i,n),pos(i,n===1?2:1)];out+='<div class="model"><div class="model-row"><span>Один</span><strong>a chair</strong></div><div class="model-row"><span>Несколько</span><strong>two chair<span style="font-size:inherit;color:#6248bf;font-weight:900">s</span></strong></div></div><div class="picture-card">'+countArt(i,n)+'</div>'+choices(sentences,right)+itemNav(5);break}
 case 7: out+='<div class="grammar-grid">'+grammarCard(5,1,false)+grammarCard(5,1,true)+grammarCard(2,2,false)+grammarCard(2,2,true)+'</div><div class="model"><div class="model-row"><span>Один предмет</span><strong>There is a ... / There isn’t a ...</strong></div><div class="model-row"><span>Несколько предметов</span><strong>There are two ... / There aren’t any ...</strong></div></div><p class="remember">Запоминаем целую фразу: <b>There aren’t any + предметы</b>.</p>';break;
 case 8:{let [i,n]=NEG[t.i];let right=t.i%2;let wrong=neg(i,n===1?2:1);let opts=right?[wrong,neg(i,n)]:[neg(i,n),wrong];out+='<div class="sample">'+esc(pos(i,n))+'</div><div class="picture-card"><div class="negative-image">'+countArt(i,n)+'</div><span class="hint">Представь, что предмет'+(n>1?"ы исчезли":" исчез")+'.</span></div>'+choices(opts,right)+itemNav(NEG.length);break}
 case 9:{let r=PHRASES[t.i];out+='<div class="picture-card '+(r.abs?"negative":"")+'"><div class="'+(r.abs?"negative-image":"")+'">'+countArt(r.id,r.n)+'</div><span class="hint">'+(r.abs?(r.n===1?"Нет одного предмета.":"Нет нескольких предметов."):"Предмет есть.")+'</span></div>'+choices(r.options,r.correct)+itemNav(PHRASES.length);break}
 case 10:{let r=ROOMQ[t.i];let opts=[pos(r.id,r.n),neg(r.id,r.n)];let flip=t.i%2; if(flip)opts.reverse();out+='<div class="room-layout"><div class="scene-wrap"><div class="scene-title">Look at the room</div>'+scene(FIXED,"Комната",true)+'</div><div><div class="question">Выбери фразу</div>'+choices(opts,flip?1-r.right:r.right)+'</div></div>'+itemNav(ROOMQ.length);break}
 case 11:out+=scene(FIXED,"Комната",true)+roomPrompts()+'<div class="center">'+button("toggle-examples",t.revealed[0]?"Скрыть примеры":"Показать примеры","soft")+'</div>'+(t.revealed[0]?'<div class="sentence-list" style="margin-top:13px"><span>There is a bed.</span><span>There are two chairs.</span><span>There isn’t a desk.</span></div>':"");break;
 case 12:{let room=Object.fromEntries(state.room.map((n,i)=>[i,n]));out+='<div class="builder-layout">'+scene(room,"Твоя комната")+'<div class="builder-grid">'+W.map((v,i)=>'<div class="furniture-control">'+sprite(i)+'<span class="name">'+v.en+'</span><div class="count-controls">'+button("room-minus","−","", 'data-id="'+i+'" aria-label="Убрать '+v.en+'" '+(!state.room[i]?"disabled":""))+'<span>'+state.room[i]+'</span>'+button("room-plus","+","",'data-id="'+i+'" aria-label="Добавить '+v.en+'" '+(state.room[i]>=3?"disabled":""))+'</div></div>').join("")+'</div></div><h3 class="split-title">Describe your room</h3>'+roomPrompts()+'<div class="center">'+button("room-examples",state.showSentences?"Скрыть примеры":"Показать примеры","soft")+'</div>';if(state.showSentences){let positive=state.room.map((n,i)=>n?pos(i,n):null).filter(Boolean).slice(0,3);let absent=state.room.map((n,i)=>n===0?i:null).filter(n=>n!==null);let examples=[...positive,...absent.slice(0,2).map((i,j)=>neg(i,j+1))];out+='<div class="sentence-list" style="margin-top:13px">'+examples.map(x=>'<span>'+esc(x)+'</span>').join("")+'</div>'}break}
 case 13:{let r=READING[t.i];out+='<div class="read-grid"><img class="ben-art" src="assets/ben.webp" alt="Бен и рыжий кот в комнате с голубой кроватью, жёлтой лампой, двумя окнами и зелёным ковром"><div class="reading"><p>Hi! I am Ben.</p><p>My room is small but beautiful.</p><p><b>There is</b> a blue bed and a yellow lamp.</p><p><b>There are</b> two windows.</p><p><b>There is</b> a green carpet.</p><p><b>There isn’t</b> a desk.</p><p><b>There aren’t any</b> chairs.</p><p><b>There is</b> a cat in my room.</p><p>My cat is funny!</p></div></div><div class="read-question"><div class="subq">Read and choose Yes or No</div><div class="question">'+esc(r[0])+'</div>'+choices(["Yes","No"],r[1],{two:true})+itemNav(READING.length)+'</div>';break}
 case 14: case 15:{
 const first=p===14;
 out+='<div class="rest-panel"><div class="rest-illustration">'+sprite(first?7:5)+'</div><div class="rest-inner"><div class="rest-clock" id="restClock" role="timer" aria-label="Оставшееся время">'+formatTime(t.remaining)+'</div><p class="rest-text">'+(first?'Положи руки свободно. Отведи взгляд от экрана. Можно спокойно потянуться сидя или стоя.':'Расслабь плечи. Посмотри вдаль или закрой глаза, если удобно. Сделай пару спокойных вдохов.')+'</p><div class="rest-actions">'+button("rest-toggle",t.running?"Пауза":(t.remaining===0?"Повторить минутку":"Начать минутку"),"primary")+button("rest-reset","Сбросить","secondary")+'</div><div class="rest-status" id="restStatus" role="status">'+(t.remaining===0?"Минутка закончилась. Продолжим, когда будешь готова.":"Когда будешь готова, продолжим урок.")+'</div></div></div>';break}
 }
 activity.innerHTML=out;
 $("#sound").textContent=state.muted?"🔇":"🔊";$("#sound").setAttribute("aria-pressed",String(state.muted));
}
function formatTime(seconds){return Math.floor(seconds/60)+":"+String(seconds%60).padStart(2,"0")}
function pauseRest(keepRemaining=true){
 const t=task();
 if((state.page===14||state.page===15)&&t.running){if(keepRemaining)t.remaining=Math.max(0,Math.ceil((t.endsAt-Date.now())/1000));t.running=false;}
 if(breakInterval!==null){clearInterval(breakInterval);breakInterval=null;}
}
function runRest(){
 const t=task();if(t.remaining===0)t.remaining=60;t.running=true;t.endsAt=Date.now()+t.remaining*1000;
 if(breakInterval!==null)clearInterval(breakInterval);
 breakInterval=setInterval(()=>{t.remaining=Math.max(0,Math.ceil((t.endsAt-Date.now())/1000));const clock=$("#restClock");if(clock)clock.textContent=formatTime(t.remaining);if(t.remaining===0){pauseRest(false);localRender()}},200);
}
function advance(delta){const index=ORDER.indexOf(state.page);go(ORDER[Math.max(0,Math.min(ORDER.length-1,index+delta))])}
function go(p){pauseRest();state.finished=false;state.page=ORDER.includes(p)?p:0;render();if(window.innerWidth<=720){activity.scrollIntoView({block:"start"});}else{window.scrollTo({top:0,behavior:"instant"})}}
function localRender(){const y=window.scrollY;render();window.scrollTo(0,y)}
function itemMove(delta){const t=task();const totals={1:5,3:5,4:3,5:5,6:5,8:5,9:4,10:5,13:6};const max=(totals[state.page]||1)-1;if(delta>0&&t.i===max){if(state.page===13){finish();return}advance(1);return}t.i=Math.max(0,Math.min(max,t.i+delta));if(state.page===4)t.hidden=Boolean(t.answers[t.i]);localRender()}
function finish(){state.finished=true;render();activity.scrollIntoView({block:"center"})}
document.addEventListener("click",e=>{const b=e.target.closest("[data-action]");if(!b||b.disabled)return;let a=b.dataset.action,t=task(),i=Number(b.dataset.id);
 switch(a){case "jump":go(i);return;case "item-prev":itemMove(-1);return;case "item-next":itemMove(1);return;case "word":t.seen[i]=true;speak(W[i].en);break;case "speak":speak(b.dataset.text);return;case "answer":{let idx=Number(b.dataset.value),correct=Number(b.dataset.correct);t.answers[t.i]={idx,ok:idx===correct};if(idx===correct&&state.page===3)speak(W[fresh[t.i]].en);break}
 case "hide-object":t.hidden=true;break;case "reveal":t.revealed[t.i]=!t.revealed[t.i];break;case "toggle-examples":t.revealed[0]=!t.revealed[0];break;case "room-minus":state.room[i]=Math.max(0,state.room[i]-1);break;case "room-plus":state.room[i]=Math.min(3,state.room[i]+1);break;case "room-examples":state.showSentences=!state.showSentences;break;case "rest-toggle":if(t.running){pauseRest()}else{runRest()}break;case "rest-reset":pauseRest(false);t.remaining=60;break;default:return}
 localRender()
});
$("#home").addEventListener("click",e=>{e.preventDefault();go(0)});
$("#prev").addEventListener("click",()=>advance(-1));
$("#next").addEventListener("click",()=>state.page===13?finish():advance(1));
$("#sound").addEventListener("click",()=>{state.muted=!state.muted;if(state.muted&&"speechSynthesis" in window)speechSynthesis.cancel();render()});
$("#reset").addEventListener("click",()=>$("#resetDialog").showModal());$("#cancelReset").addEventListener("click",()=>$("#resetDialog").close());$("#confirmReset").addEventListener("click",()=>{pauseRest();state=init();$("#resetDialog").close();go(0)});
document.querySelectorAll("[data-object]").forEach(el=>{const i=W.findIndex(w=>w.en===el.dataset.object);el.classList.add("sprite");el.style.backgroundPosition=((i%5)*25)+"% "+(i<5?0:100)+"%"});
render();
