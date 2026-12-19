(function(){
"use strict";
var C=window.BoarCore,lang=localStorage.getItem("wildboarbd-lang")||"en",tab="guide";
var T={
sub:{en:"The বন্য শূকর of Sundarbans, sal forest and crop edges — guide, lookalikes & signs, places, ID helper, sighting log & quiz. Fully offline.",bn:"সুন্দরবন, শাল বন আর ফসলের কিনারের বন্য শূকর — গাইড, দেখতে-একরকম প্রাণী ও চিহ্ন, জায়গা, শনাক্ত সহায়ক, দেখার খাতা ও কুইজ। সম্পূর্ণ অফলাইন।"},
tabs:{guide:{en:"Guide",bn:"গাইড"},compare:{en:"Lookalikes & signs",bn:"দেখতে একরকম ও চিহ্ন"},places:{en:"Places & threats",bn:"জায়গা ও হুমকি"},identify:{en:"ID helper",bn:"শনাক্ত সহায়ক"},log:{en:"Sighting log",bn:"দেখার খাতা"},quiz:{en:"Quiz",bn:"কুইজ"}},
search:{en:"Search English / বাংলা / scientific…",bn:"খুঁজুন English / বাংলা / বৈজ্ঞানিক…"},
all:{en:"All",bn:"সব"},place:{en:"Places",bn:"জায়গা"},threat:{en:"Threats",bn:"হুমকি"},
animal:{en:"Animal",bn:"প্রাণী"},sign:{en:"Field sign",bn:"মাঠের চিহ্ন"},
kg:{en:"typical kg",bn:"সাধারণ কেজি"},when:{en:"When / where",bn:"কখন / কোথায়"},
empty:{en:"Nothing matches. Try another word — English, বাংলা or a scientific name.",bn:"কিছু মিলল না। অন্য শব্দ চেষ্টা করুন — English, বাংলা বা বৈজ্ঞানিক নাম।"},
idNote:{en:"A ranking helper, not a certain ID. Never corner a wild boar, never approach piglets, and always leave the animal an escape route. Read signs from a safe distance.",bn:"এটি ক্রম সাজানোর সহায়ক, নিশ্চিত শনাক্তকরণ নয়। বন্য শূকরকে কখনো কোণঠাসা করবেন না, ছানাদের কাছে যাবেন না, সবসময় পালানোর পথ ছেড়ে দিন। নিরাপদ দূরত্ব থেকে চিহ্ন পড়ুন।"},
rank:{en:"Best matches",bn:"সবচেয়ে মিল"},
estTitle:{en:"Sundarbans density estimator",bn:"সুন্দরবনের ঘনত্ব দিয়ে হিসাব"},
estIntro:{en:"Rough estimate only, from the Jahangirnagar University Sundarbans survey (2021–2023): mean 15.75 boar/km² of forest, with the range scaled from its 42,326–52,704 population range around 47,515. Density varies by forest type (goran was 33.01/km²) and this does not apply to other forests — it is not a census.",bn:"শুধু মোটামুটি হিসাব, জাহাঙ্গীরনগর বিশ্ববিদ্যালয়ের সুন্দরবন জরিপ (২০২১–২০২৩) থেকে: প্রতি বর্গকিমি বনে গড় ১৫.৭৫টি শূকর, পরিসরটি তার ৪৭,৫১৫-কে ঘিরে ৪২,৩২৬–৫২,৭০৪ জনসংখ্যা-পরিসর থেকে নেওয়া। বনের ধরন অনুযায়ী ঘনত্ব বদলায় (গরানে ছিল ৩৩.০১/বর্গকিমি) এবং এটি অন্য বনে প্রযোজ্য নয় — এটি কোনো গণনা নয়।"},
area:{en:"Forest area (km²)",bn:"বনের এলাকা (বর্গকিমি)"},
estOut:{en:"boar (rough range",bn:"টি শূকর (মোটামুটি পরিসর"},
estBad:{en:"Enter a forest area above 0 km².",bn:"০ বর্গকিমির বেশি বনের এলাকা দিন।"},
logIntro:{en:"Your private log — stored only in this browser, ships empty. General place only (district / forest area), never an exact spot; and log from a safe distance — never approach piglets or corner a boar for a record.",bn:"আপনার ব্যক্তিগত খাতা — শুধু এই ব্রাউজারেই থাকে, খালি অবস্থায় আসে। শুধু সাধারণ জায়গা (জেলা / বনাঞ্চল), সঠিক অবস্থান কখনো নয়; আর নিরাপদ দূরত্ব থেকে লিখুন — নথির জন্য ছানাদের কাছে যাবেন না বা শূকরকে কোণঠাসা করবেন না।"},
date:{en:"Date",bn:"তারিখ"},placeL:{en:"Place (general area)",bn:"জায়গা (সাধারণ এলাকা)"},count:{en:"How many (1–100)",bn:"কয়টি (১–১০০)"},note:{en:"Note (optional)",bn:"নোট (ঐচ্ছিক)"},add:{en:"Add sighting",bn:"দেখা যোগ করুন"},del:{en:"Delete",bn:"মুছুন"},
total:{en:"sightings · animals counted",bn:"বার দেখা · মোট প্রাণী গোনা"},
emptyLog:{en:"No sightings yet. Your first sounder at a forest edge — watched from far — will go here.",bn:"এখনো কোনো দেখা নেই। বনের কিনারে প্রথম সাউন্ডার দল — দূর থেকে দেখা — এখানে আসবে।"},
err:{en:"Please fix: ",bn:"ঠিক করুন: "},
exportB:{en:"Export JSON",bn:"JSON রপ্তানি"},importB:{en:"Import JSON",bn:"JSON আমদানি"},eraseB:{en:"Erase all",bn:"সব মুছুন"},
eraseQ:{en:"Type DELETE to erase the whole log:",bn:"পুরো খাতা মুছতে DELETE লিখুন:"},
importErr:{en:"Import rejected: not a valid wild-boar-bd log.",bn:"আমদানি বাতিল: বৈধ wild-boar-bd খাতা নয়।"},
quizGo:{en:"Check answers",bn:"উত্তর যাচাই"},best:{en:"Best score",bn:"সেরা স্কোর"},score:{en:"You scored",bn:"আপনার স্কোর"}
};
function t(o){return o[lang]||o.en;}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function num(n){return C.fmt(n,lang);}
var main=document.getElementById("main"),tabsEl=document.getElementById("tabs");
function renderTabs(){tabsEl.innerHTML=Object.keys(T.tabs).map(function(k){return '<button type="button" data-tab="'+k+'" class="'+(tab===k?"on":"")+'">'+esc(t(T.tabs[k]))+"</button>";}).join("");
tabsEl.querySelectorAll("button").forEach(function(b){b.onclick=function(){tab=b.dataset.tab;render();};});
document.getElementById("sub").textContent=t(T.sub);
document.getElementById("lang").textContent=lang==="en"?"বাংলা":"English";
document.documentElement.lang=lang==="bn"?"bn":"en";}
function card(html){return '<article class="card">'+html+"</article>";}
function viewGuide(){main.innerHTML='<section class="grid">'+C.FACTS.map(function(f){return card('<div class="icon">'+f.icon+'</div><h2>'+esc(t(f.t))+'</h2><p>'+esc(t(f.b))+'</p><p class="src">'+esc(f.s)+"</p>");}).join("")+"</section>";}
function viewCompare(){main.innerHTML='<input id="q" type="search" placeholder="'+esc(t(T.search))+'" aria-label="search"><section class="grid" id="list"></section>';
var q=document.getElementById("q"),list=document.getElementById("list");
function draw(){var items=C.searchItems(C.COMPARE,q.value,lang);
list.innerHTML=items.length?items.map(function(c){
var bar=c.kg?'<div class="bar"><span style="width:'+Math.round(c.kg[1])+'%"></span></div><p class="src">'+num(c.kg[0])+"–"+num(c.kg[1])+" "+esc(t(T.kg))+"</p>":"";
return card('<p class="tag">'+esc(t(T[c.kind]))+"</p><h2>"+esc(t(c.name))+'</h2><p class="sci">'+esc(c.sci)+"</p><p>"+esc(t(c.marks))+"</p><p><b>"+esc(t(T.when))+":</b> "+esc(t(c.when))+"</p>"+bar);}).join(""):card("<p>"+esc(t(T.empty))+"</p>");}
q.oninput=draw;draw();}
function viewPlaces(){var kind="all";
main.innerHTML='<input id="q" type="search" placeholder="'+esc(t(T.search))+'"><div class="chips" id="chips"></div><section class="grid" id="list"></section>';
var q=document.getElementById("q"),list=document.getElementById("list"),chips=document.getElementById("chips");
function drawChips(){chips.innerHTML=["all","place","threat"].map(function(k){return '<button type="button" data-k="'+k+'" class="'+(kind===k?"on":"")+'">'+esc(t(T[k]))+"</button>";}).join("");
chips.querySelectorAll("button").forEach(function(b){b.onclick=function(){kind=b.dataset.k;drawChips();draw();};});}
function draw(){var items=C.searchItems(C.PLACES.filter(function(p){return kind==="all"||p.kind===kind;}),q.value,lang);
list.innerHTML=items.length?items.map(function(p){return card('<p class="tag">'+esc(t(T[p.kind]))+"</p><h2>"+esc(t(p.name))+"</h2><p>"+esc(t(p.note))+"</p>");}).join(""):card("<p>"+esc(t(T.empty))+"</p>");}
q.oninput=draw;drawChips();draw();}
function viewIdentify(){var answers={};
main.innerHTML=card("<p>"+esc(t(T.idNote))+"</p>")+C.CLUES.map(function(cl){return card("<h2>"+esc(t(cl.q))+'</h2><div class="chips" data-clue="'+cl.id+'">'+cl.opts.map(function(o){return '<button type="button" data-v="'+o.v+'">'+esc(t(o))+"</button>";}).join("")+"</div>");}).join("")+
card("<h2>"+esc(t(T.rank))+'</h2><ol id="rank"></ol>')+
card("<h2>"+esc(t(T.estTitle))+"</h2><p>"+esc(t(T.estIntro))+'</p><label>'+esc(t(T.area))+'<input id="area" type="number" min="0" step="any" value="100"></label><p id="estOut" class="big"></p>');
function drawRank(){var r=C.idRank(answers);document.getElementById("rank").innerHTML=r.map(function(x){var c=C.COMPARE.filter(function(y){return y.id===x.id;})[0];return "<li>"+esc(t(c.name))+" — "+num(x.score)+"</li>";}).join("");}
main.querySelectorAll("[data-clue]").forEach(function(box){box.querySelectorAll("button").forEach(function(b){b.onclick=function(){answers[box.dataset.clue]=b.dataset.v;box.querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x===b);});drawRank();};});});
var area=document.getElementById("area");
function drawEst(){var e=C.estimateBoar(area.value);document.getElementById("estOut").textContent=e?("≈ "+num(e.mid)+" "+t(T.estOut)+" "+num(e.low)+"–"+num(e.high)+")"):t(T.estBad);}
area.oninput=drawEst;drawRank();drawEst();}
function loadLog(){try{var v=JSON.parse(localStorage.getItem("wildboarbd-log")||"[]");return Array.isArray(v)?v:[];}catch(e){return[];}}
function saveLog(v){localStorage.setItem("wildboarbd-log",JSON.stringify(v));}
function today(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function viewLog(){var log=loadLog();
main.innerHTML=card("<p>"+esc(t(T.logIntro))+'</p><form id="f"><label>'+esc(t(T.date))+'<input name="date" type="date" required></label><label>'+esc(t(T.placeL))+'<input name="place" type="text" maxlength="120"></label><label>'+esc(t(T.count))+'<input name="count" type="number" min="1" max="100" value="1"></label><label>'+esc(t(T.note))+'<input name="note" type="text" maxlength="300"></label><button class="primary" type="submit">'+esc(t(T.add))+'</button><p id="err" role="alert"></p></form>')+
card('<p id="tot"></p><div id="entries"></div><div class="row"><button id="exp" type="button">'+esc(t(T.exportB))+'</button><label class="filebtn">'+esc(t(T.importB))+'<input id="imp" type="file" accept="application/json" hidden></label><button id="erase" type="button">'+esc(t(T.eraseB))+"</button></div>");
function draw(){var animals=log.reduce(function(s,x){return s+Number(x.count||0);},0);
document.getElementById("tot").textContent=num(log.length)+" / "+num(animals)+" — "+t(T.total);
document.getElementById("entries").innerHTML=log.length?log.map(function(x,i){return '<div class="entry"><span>'+esc(x.date)+" · "+esc(x.place)+" · ×"+num(x.count)+(x.note?" · "+esc(x.note):"")+'</span><button type="button" data-del="'+i+'">'+esc(t(T.del))+"</button></div>";}).join(""):"<p>"+esc(t(T.emptyLog))+"</p>";
main.querySelectorAll("[data-del]").forEach(function(b){b.onclick=function(){log.splice(+b.dataset.del,1);saveLog(log);draw();};});}
document.getElementById("f").onsubmit=function(e){e.preventDefault();var fd=new FormData(e.target);
var x={date:fd.get("date"),place:String(fd.get("place")||"").trim(),count:Number(fd.get("count")),note:String(fd.get("note")||"").trim()};
var errs=C.validateSighting(x,today());
if(errs.length){document.getElementById("err").textContent=t(T.err)+errs.join(", ");return;}
log.push(x);log.sort(function(a,b){return a.date<b.date?1:-1;});saveLog(log);e.target.reset();document.getElementById("err").textContent="";draw();};
document.getElementById("exp").onclick=function(){var blob=new Blob([JSON.stringify(log,null,2)],{type:"application/json"});var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="wild-boar-bd-sightings.json";a.click();URL.revokeObjectURL(a.href);};
document.getElementById("imp").onchange=function(e){var file=e.target.files[0];if(!file)return;file.text().then(function(txt){var parsed;try{parsed=JSON.parse(txt);}catch(err){parsed=null;}
var valid=C.validateImport(parsed,today());
if(!valid){document.getElementById("err").textContent=t(T.importErr);return;}
log=valid;saveLog(log);draw();});};
document.getElementById("erase").onclick=function(){if(prompt(t(T.eraseQ))==="DELETE"){log=[];saveLog(log);draw();}};
draw();}
function viewQuiz(){var best=Number(localStorage.getItem("wildboarbd-best")||0);
main.innerHTML=card('<p>'+esc(t(T.best))+": "+num(best)+" / "+num(C.QUIZ.length)+'</p><form id="qf">'+C.QUIZ.map(function(q,i){return "<fieldset><legend>"+num(i+1)+". "+esc(t(q.q))+"</legend>"+q.opts.map(function(o,j){return '<label class="opt"><input type="radio" name="q'+i+'" value="'+j+'"> '+esc(t(o))+"</label>";}).join("")+'<p class="why" id="why'+i+'"></p></fieldset>';}).join("")+'<button class="primary" type="submit">'+esc(t(T.quizGo))+'</button><p id="out"></p></form>');
document.getElementById("qf").onsubmit=function(e){e.preventDefault();var picked=C.QUIZ.map(function(q,i){var el=document.querySelector('input[name="q'+i+'"]:checked');return el?Number(el.value):-1;});
var s=C.quizScore(picked);
C.QUIZ.forEach(function(q,i){document.getElementById("why"+i).textContent=(picked[i]===q.ans?"✓ ":"✗ ")+t(q.why);});
if(s>best){best=s;localStorage.setItem("wildboarbd-best",String(best));}
document.getElementById("out").textContent=t(T.score)+": "+num(s)+" / "+num(C.QUIZ.length);};
}
function render(){renderTabs();({guide:viewGuide,compare:viewCompare,places:viewPlaces,identify:viewIdentify,log:viewLog,quiz:viewQuiz})[tab]();}
document.getElementById("lang").onclick=function(){lang=lang==="en"?"bn":"en";localStorage.setItem("wildboarbd-lang",lang);render();};
render();
})();
