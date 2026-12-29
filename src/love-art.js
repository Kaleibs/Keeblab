// Drawn in a 100-unit em. Open paths use the shared 4-unit round pen.
// Points in the original pen alphabet are absolute x,y pairs.
function reinkLove(a){
  const first=a.id.startsWith("love_r1_"),key=a.id.replace(/^love_(r1_)?/,"");
  const paper="#eee6da",ink="#2c2423",red="#a33236",gold="#dfa052",green="#89994b";
  const col=["#242326","#263b34"].includes(a.base)?paper:ink;
  const L=[],w=Math.round(100*a.vb[0]/a.vb[1]);
  const stroke=(d,c=col)=>L.push([d,c]);
  function place(d,x,y,sx,sy,c){
    stroke(d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,i,j)=>+(x+i*sx).toFixed(2)+" "+ +(y+j*sy).toFixed(2)),c)
  }
  const glyph={
    A:"M0 10L3 0L7 10M1 7L6 6",B:"M1 10L0 0Q10 -1 2 5Q12 8 1 10",C:"M7 1C-2 -3 -2 14 7 9",
    D:"M1 10L0 0C9 -1 9 10 1 10",E:"M7 0L0 1L1 10L7 9M1 5L5 5",F:"M1 10L0 1L7 0M1 5L5 5",
    G:"M7 1C-1 -3 -3 13 6 10L7 6L4 6",H:"M0 0L1 10M7 0L6 10M0 5L7 4",I:"M3 0L4 10",
    J:"M6 0Q8 14 0 9",K:"M0 0L1 10M7 0L1 6L7 10",L:"M0 0L1 10L7 9",M:"M0 10L1 0L4 6L6 0L8 10",
    N:"M0 10L0 0L7 10L6 0",O:"M3 0C-2 0 -1 11 4 10C9 10 8 -1 3 0",P:"M1 10L0 1C7 -2 10 5 1 6",
    Q:"M3 0C-2 0 -1 11 4 10C9 10 8 -1 3 0M4 7L8 11",R:"M1 10L0 1C7 -2 10 5 1 5L7 10",
    S:"M7 1C2 -3 -3 4 4 5C11 6 5 13 0 9",T:"M0 1L7 0M4 1L3 10",U:"M0 0Q0 11 4 10Q8 10 7 0",
    V:"M0 0L3 10L7 0",W:"M0 0L2 10L4 4L6 10L9 0",X:"M0 0L7 10M7 0L0 10",Y:"M0 0L4 5L7 0M4 5L3 10",
    Z:"M0 1L7 0L0 10L7 9","0":"M4 0C-1 -1 -2 11 3 10C8 10 9 0 4 0","1":"M1 3L4 0L4 10",
    "2":"M0 2C5 -4 12 2 0 10L7 9","3":"M0 1Q11 -2 2 5Q12 8 0 10","4":"M5 10L5 0L0 7L7 6",
    "5":"M7 0L1 1L0 5C8 2 10 11 0 10","6":"M6 0C-3 6 0 13 6 9Q9 3 1 5","7":"M0 0L7 1L3 10",
    "8":"M4 5C-3 3 2 -2 6 1Q9 3 4 5C-2 7 0 11 5 10Q10 8 4 5","9":"M6 6Q-2 7 1 2C6 -4 9 4 4 10"
  };
  function word(str,x,y,height,width,c=col){
    const s=Math.min(height/10,width/(str.length*10-2));
    for(let i=0;i<str.length;i++){
      const d=glyph[str[i]];
      if(d)place(d,x+s*10*i,y+Math.sin(i*4.3)*height*.055,s,height/10*(1+.042*Math.cos(i*3)),c)
    }
  }
  const heart=(x,y,s,c=red)=>place("M0 9C-15 -1 -6 -10 0 -4C6 -11 16 -1 0 9Z",x,y,s,s,c);
  function skull(x,y,s,c){
    place("M-23 13C-54 -48 45 -53 25 9L17 16L16 32L-17 32L-16 18ZM-18 -9C-18 -20 -3 -19 -4 -6C-5 5 -19 3 -18 -9ZM4 -7C4 -20 20 -20 19 -8C19 3 5 5 4 -7ZM-4 13L0 6L4 13Z",x,y,s,s,c);
    place("M-7 32L-7 23M6 32L5 24",x,y,s,s,a.base)
  }
  const words={q:"QUIT",w:"WARM",e:"EARN",r:"RULE",t:"TAG",y:"YOU",u:"USE",i:"IGNORE",o:"OBEY",p:"PAIN",
    a:"ACT",s:"STORY",d:"DO",f:"FAKE",g:"GO",h:"HURT",j:"JUST",k:"KISS",l:"LOVE",z:"ZAP",x:"XERO",c:"CHEAT",v:"VOID",b:"BURN",n:"NEED",m:"MAN"};
  const nav={esc:"ESC",caps:"CAPS LOCK",prtsc:"PRINT SCR",scrlk:"SCR LOCK",pause:"PAUSE",numlk:"NUM LOCK",ins:"INS",del:"DEL",end:"END",home:"HOME",pgup:"PAGE UP",pgdn:"PAGE DOWN"};
  if(words[key]){
    word(words[key],7,13,20,w-13,"efc".includes(key)?green:"ysnpl".includes(key)?gold:paper);
    word(key.toUpperCase(),w*.24,49,39,w*.43,first?paper:"#b69780");
    if(key==="l")heart(w*.76,77,1.3);
    if(key==="p")stroke("M57 44C14 31 0 78 28 90C62 101 79 56 48 39",gold);
    if(key==="q")stroke("M75 89L42 64L57 64M42 64L46 78",gold);
    if(key==="n")stroke("M13 68L70 70",gold);
    if(key==="f")stroke("M14 54L61 59L16 69L64 80",gold)
  }else if(/^\d$/.test(key)||["grave","minus","equal"].includes(key)){
    const shifted=["M42 6Q60 20 42 34","M48 5L47 24M47 31L47 33",
      "M57 30C21 42 26 3 48 4C70 3 69 28 54 25L54 13Q40 8 40 22Q43 30 54 18",
      "M39 6L34 34M53 6L48 34M28 15L62 13M28 26L61 24","M55 8Q31 3 38 16L52 22Q60 35 33 29M44 3L44 36",
      "M57 6L32 32M37 9C31 0 23 16 34 15Q39 15 37 9M58 25C55 16 45 32 56 31Q61 30 58 25",
      "M29 26L44 8L61 25","M61 33C30 19 41 1 50 7Q56 12 38 21C26 39 54 35 58 15",
      "M45 6L46 32M33 14L58 25M32 25L57 13","M52 5Q33 20 52 34"];
    if(shifted[key]){place(shifted[key],w/2-45,0,1,1,col);word(key,w*.3,50,37,w*.45)}
    else if(key==="grave")stroke("M19 26Q28 9 44 20Q60 32 69 16M38 58L48 73");
    else if(key==="minus")stroke("M16 27L69 26M30 69L58 70");
    else stroke("M44 7L44 37M29 22L58 21M28 62L59 62M28 75L59 74")
  }else if(key==="space"){
    word("FAKE LOVE",17,13,28,246);word("BURNS ME UP",32,54,30,291);
    stroke("M357 87Q320 64 345 38Q346 59 355 55Q369 44 365 14Q384 27 380 53Q391 48 395 35Q419 76 370 87");
    stroke("M360 80Q349 72 364 57Q362 71 376 65Q379 76 366 80",red)
  }else if(key==="bksp"){
    for(const x of [w*.27,w*.69]){
      place("M-45 0Q-5 -43 45 0Q3 45 -45 0M-31 -11L-38 -23M-8 -21L-9 -34M17 -17L24 -30M37 -6L45 -17",x,44,w/247,1);
      place("M-14 0C-15 -28 15 -26 15 0C14 28 -14 26 -14 0ZM-7 -6Q-5 -14 1 -8Q1 -2 -7 -6Z",x,44,1,1)
    }
    place("M0 0C-4 9 -21 29 0 31C20 30 7 11 0 0",w*.86,58,1,1)
  }else if(key==="enter"){
    word("SHE WILL BE",w*.1,15,28,w*.81);word("BACK",w*.55,56,28,w*.36);
    place("M6 11Q54 3 94 13M91 46L7 52L46 64M8 87Q32 92 94 86",0,0,w/100,1);
    stroke("M18 45L33 33M18 45L32 57",red)
  }else if(key==="isoenter"||key==="kpenter"){
    heart(w/2,15,1.6);["ENTER","MY","HEART"].forEach((v,i)=>word(v,4,34+i*13,9,w-8));
    place("M8 0L8 17L0 17L3 13M0 17L3 21",w*.27,72,w*.06,1)
  }else if(key==="lwin"||key==="rwin"&&!first||first&&key==="backslash"){
    if(key==="lwin"&&first)skull(w/2,49,1.24,col);
    else {skull(w*.26,60,.85,col);word("HURT",w*.48,11,24,w*.47);word("ME",w*.68,44,21,w*.26);
      place("M0 5Q7 9 6 17M10 0Q19 9 18 20M21 -4Q31 4 32 19",w*.5,72,1,1)}
  }else if(!first&&["lctrl","rctrl"].includes(key)||first&&key==="lshift"){
    word("NOT FOR",9,14,24,w-18);word("SALE",w*.29,55,27,w*.63);stroke("M9 85L"+(w-10)+" 10",red)
  }else if(!first&&["lalt","ralt"].includes(key)||first&&key==="rwin"){
    word("LOVE",8,15,28,w-16);word("ME",w*.45,55,29,w*.5);heart(w*.22,67,1.7)
  }else if(first&&["lctrl","rctrl","lalt","ralt","fn","menu"].includes(key)){
    const ctrl=key.endsWith("ctrl"),alt=key.endsWith("alt");
    word(ctrl?"CTRL":alt?"ALT":"FN",w*.26,12,17,w*.6);
    word(ctrl?"CONTROL":alt?"COMMAND":"FUNCTION",7,42,16,w-14);
    word(ctrl?"CTRL":alt?"ALT":"FN",w*.38,70,14,w*.5)
  }else if(key==="tab"||key.endsWith("shift")){
    word(key==="tab"?"TAB":"SHIFT",w*.35,49,32,w*.61);
    if(key==="tab")stroke("M12 32L66 30M13 32L26 21M13 32L25 43M49 13L102 11L93 4M102 11L92 19");
    else place("M0 0L0 -56L-17 -34M0 -56L19 -38",w*.17,77,1,1)
  }else if(nav[key]||/^f\d+$/.test(key)||/^kp\d$/.test(key)){
    const rows=(nav[key]||key.toUpperCase().replace("KP","")).split(" ");
    rows.forEach((v,i)=>word(v,9,rows.length>1?13+i*40:27,rows.length>1?26:44,w-17))
  }else if(["up","left","down","right"].includes(key)){
    const dx={left:-1,right:1}[key],dy=key==="up"?-1:1;
    place(dx?"M-32 1L32 0L11 -18M32 0L12 17":"M1 -32L0 32L-18 11M0 32L17 12",w/2,50,dx||1,dy)
  }else if(key.includes("heart"))heart(w/2,49,Math.min(w/21,4.7));
  else if(key.includes("broken")){
    heart(w/2,55,Math.min(w/21,4.5));
    place("M1 -20L-5 -9L3 -1L-4 9L1 20",w/2,54,1.4,2,a.base);
    place("M-14 -5L-19 -11M0 -9L0 -17M13 -6L18 -13",w/2,24,1,1,red)
  }else if(key.includes("skull"))skull(w/2,50,1.18,col);
  else if(key.includes("crown"))place("M-35 22L-39 -25L-17 -7L0 -31L17 -8L38 -26L34 24ZM-31 13L32 15",w/2,50,.92,1,gold);
  else if(key.includes("moon"))place("M9 -37C-53 -18 -22 55 27 28Q-17 22 9 -37Z",w/2,50,1.2,1.08,col);
  else if(key.includes("tomato")){
    place("M0 -22C-52 -44 -46 41 -3 34C41 43 53 -41 0 -22ZM0 -19L-5 -4L13 -12L-9 -13L5 -5Z",w/2,50,1,1,red);
    place("M0 -14Q-3 -38 12 -39",w/2,50,1,1,red)
  }else if(key.includes("symbol")){
    const both=key.includes("symbols");
    function sign(x,y,male,s){
      place("M0 -19C-28 -20 -27 21 0 20C28 19 27 -21 0 -19",x,y,s,s,col);
      place(male?"M14 -14L35 -35L18 -35M35 -35L35 -18":"M0 20L0 48M-13 34L14 34",x,y,s,s,col)
    }
    if(both){sign(w*.3,43,true,.9);sign(w*.7,50,false,.85)}
    else sign(w*.44,key.includes("_m")?59:36,key.includes("_m"),1.18)
  }else if(key.includes("gesture"))place("M-26 30L-25 -5Q-10 -10 -10 -33Q0 -41 2 -29L1 -10L27 -10Q35 -6 26 1Q33 7 24 12Q30 19 20 23Q25 37 -26 30M-17 1L-17 27",w/2,50,1,1,col);
  else if(key.includes("cake"))place("M-25 16Q-41 28 -19 32Q27 39 36 15L24 18Q37 3 16 0Q24 -10 8 -16Q12 -29 -8 -34Q0 -21 -16 -12Q-27 -6 -15 0Q-39 6 -25 16M-25 16Q-3 21 15 12M-15 0L13 -5",w/2,50,1,1,col);
  else if(key.includes("ring"))place("M-30 6C-30 -30 34 -35 29 7C27 43 -28 47 -30 6M-12 -20L-18 -33L0 -40L17 -32L11 -20",w/2,50,1,1,gold);
  else return;
  a.L=L;a.vb=[w,100]
}
