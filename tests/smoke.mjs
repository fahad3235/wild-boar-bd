import {spawn} from "node:child_process";import fs from "node:fs";import os from "node:os";import path from "node:path";
const shell=fs.readdirSync(path.join(os.homedir(),".cache/ms-playwright")).find(d=>d.startsWith("chromium_headless_shell"));
const bin=path.join(os.homedir(),".cache/ms-playwright",shell,"chrome-linux","headless_shell");
const url="file://"+path.resolve("index.html");
let pass=0,fail=0;const check=(name,ok)=>{ok?pass++:fail++;console.log(ok?"ok":"FAIL",name);};
for(const width of [1280,390]){
 const port=9870+width%40;
 const chrome=spawn(bin,["--headless","--no-sandbox","--disable-gpu",`--remote-debugging-port=${port}`,"about:blank"],{stdio:"ignore"});
 try{
  let targets;for(let i=0;i<50;i++){try{targets=await(await fetch(`http://127.0.0.1:${port}/json`)).json();break;}catch{await new Promise(r=>setTimeout(r,200));}}
  const ws=new WebSocket(targets[0].webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  let id=0;const pending=new Map();const errors=[];const net=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}
   if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.text);
   if(m.method==="Network.requestWillBeSent"&&/^https?:/.test(m.params.request.url))net.push(m.params.request.url);};
  const send=(method,params={})=>new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}));});
  await send("Runtime.enable");await send("Network.enable");await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:width<500});
  await send("Page.navigate",{url});await new Promise(r=>setTimeout(r,800));
  const ev=async expr=>{const r=await send("Runtime.evaluate",{expression:expr,returnByValue:true});return r.result?.result?.value;};
  await ev(`localStorage.clear();location.reload()`);await new Promise(r=>setTimeout(r,600));
  check(`${width} title`,await ev(`document.title.includes("Wild Boar BD")`));
  check(`${width} 6 tabs`,await ev(`document.querySelectorAll("#tabs button").length===6`));
  check(`${width} 7 fact cards + density`,await ev(`document.querySelectorAll("#main .card").length===7&&document.body.textContent.includes("15.75")&&document.body.textContent.includes("45,110")`));
  check(`${width} no overflow`,await ev(`document.documentElement.scrollWidth<=${width}+1`));
  await ev(`document.querySelectorAll("#tabs button")[1].click()`);
  check(`${width} lookalikes/signs 6`,await ev(`document.querySelectorAll("#list .card").length===6&&document.body.textContent.includes("Sus scrofa")`));
  await ev(`document.getElementById("q").value="wallow";document.getElementById("q").dispatchEvent(new Event("input"))`);
  check(`${width} search wallow=1`,await ev(`document.querySelectorAll("#list .card").length===1`));
  await ev(`document.querySelectorAll("#tabs button")[2].click()`);
  check(`${width} 9 places`,await ev(`document.querySelectorAll("#list .card").length===9`));
  await ev(`document.getElementById("q").value="goran";document.getElementById("q").dispatchEvent(new Event("input"))`);
  check(`${width} place search goran=1`,await ev(`document.querySelectorAll("#list .card").length===1`));
  await ev(`document.querySelectorAll("#tabs button")[3].click();
    document.querySelector('[data-clue="coat"] [data-v="bristly"]').click();
    document.querySelector('[data-clue="tusks"] [data-v="tusks"]').click();
    document.querySelector('[data-clue="group"] [data-v="solitary"]').click()`);
  check(`${width} id boar first`,await ev(`document.querySelector("#rank li").textContent.includes("Wild boar")`));
  check(`${width} estimator 100km2=1575`,await ev(`document.getElementById("estOut").textContent.includes("1575")&&document.getElementById("estOut").textContent.includes("1403")`));
  await ev(`document.getElementById("area").value="0";document.getElementById("area").dispatchEvent(new Event("input"))`);
  check(`${width} estimator invalid`,await ev(`document.getElementById("estOut").textContent.includes("above 0")`));
  await ev(`document.querySelectorAll("#tabs button")[4].click();
    document.querySelector('input[name="date"]').value="2026-12-01";
    document.querySelector('#f button[type="submit"]').click()`);
  check(`${width} empty place rejected`,await ev(`document.getElementById("err").textContent.length>0`));
  await ev(`document.querySelector('input[name="place"]').value="Sundarbans general area";
    document.querySelector('input[name="count"]').value="12";
    document.querySelector('#f button[type="submit"]').click()`);
  check(`${width} log added`,await ev(`document.body.textContent.includes("Sundarbans general area")`));
  await ev(`document.querySelectorAll("#tabs button")[5].click()`);
  check(`${width} quiz options 32`,await ev(`document.querySelectorAll("input[type=radio]").length===32`));
  await ev(`BoarCore.QUIZ.forEach((q,i)=>document.querySelector('input[name="q'+i+'"][value="'+q.ans+'"]').click());
    document.querySelector('#qf button[type="submit"]').click()`);
  check(`${width} quiz 8/8`,await ev(`document.getElementById("out").textContent.includes("8 / 8")`));
  await ev(`document.getElementById("lang").click()`);
  check(`${width} BN toggle`,await ev(`document.body.textContent.includes("বন্য শূকর")`));
  check(`${width} 0 page errors`,errors.length===0);
  check(`${width} 0 network`,net.length===0);
  ws.close();
 }finally{chrome.kill();}
}
console.log(`\n${pass}/${pass+fail} passed`);process.exit(fail?1:0);
