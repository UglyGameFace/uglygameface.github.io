/* Exact photographed 15-question assessment. The question sheet and answer sheet are
   locked together by number; no generated or shuffled questions enter these modes. */
(function () {
  'use strict';
  const KEY = 'pdq-photographed-assessment-v1';
  const DAY = 86400000;
  const esc = x => String(x == null ? '' : x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const REQUIREMENTS = [
    'Zero ($0.00) Loomis and/or cash-drop discrepancies.',
    'Zero Datascape discrepancies.',
    'Zero Not Paid transactions resulting in equipment losses.',
    'Zero sales-order discrepancies with D-Filling transactions.',
    'Zero mishandled purchase orders resulting in equipment losses.',
    'Zero misuse of security deposits outside company guidelines.',
    'Zero trade-in discrepancies in HVLA.',
    'Zero trade-in discrepancies that lead to promotional loss to a customer.',
    'Plus One commission: minimum 10 sales, including upgraded new lines.',
    'Tier 2/3 accessory commission: monthly blind-count discrepancy must not exceed $100.',
    'Blind counts: first weekend of the following month, at least two employees, and all accessories scanned without printing actual on-hand inventory.',
    'Failure to perform legitimate blind counts: one-on-one meeting with upper management at CT headquarters.'
  ];
  const QUESTIONS = [
    {id:1,question:'HOW TO PROCESS A TRADE-IN THROUGH OMNI',answer:'In Orders, scroll down and press + Trade In.'},
    {id:2,question:'HOW TO SEND ALL OF THE TRADE-INS BACK TO VERIZON',answer:'Tools → Ship Traded Devices → Select the devices going in the box.'},
    {id:3,question:'HOW TO CREATE & EDIT/CORRECT A SALES ORDER (REFER TO VIDEO IN TEAMS)',answer:'Find customer → Select Create Sales Order. Second way: Import Contract → Select Sales Order.',note:'The supplied answer sheet lists two ways to create an order. It does not give the steps to edit/correct an order; those are referred to a Teams video not supplied here.'},
    {id:4,question:'DO YOU TAKE A PAYMENT FROM THE CUSTOMER WHEN DOING A SALES ORDER AND IF SO, WHY?',answer:'Yes, so you know they will come back to pick up the device.'},
    {id:5,question:'HOW DO YOU CREATE A MANUAL P.O',answer:'Inventory → Purchase Orders → Create New Purchase Order.'},
    {id:6,question:'HOW TO RECEIVE AN ICONIC INTO YOUR INVENTORY FROM A D-FILL ORDER',answer:'Inventory → Purchase Orders → Select customer and scan IMEI → Invoice #, date → Save.'},
    {id:7,question:'HOW TO SEND A TRANSFER REQUEST & WHO DOES THE EMAIL GET SENT TO',answer:'Edit the Excel file: To / Where / From; IMEI or UPS code; both store locations; both managers of each store; Andrew Henry; Stephen Nowak; send to orders@hwc.net.',note:'The October 26 photograph spells the name “Stephen Nowak.” Earlier study notes shortened it to “Steve Nowak.” Follow the approved directory when sending real email.'},
    {id:8,question:'WHAT ARE THE TWO STEPS BEFORE SENDING A TRANSFER',answer:'Make sure the device was NOT activated or returned.'},
    {id:9,question:'HOW TO RECEIVE A TRANSFER INTO THE INVENTORY',answer:'Inventory → Transfers → Select transfer to accept.'},
    {id:10,question:'HOW TO GET INTO MY PRODUCT TRACKING REPORT & EXPLAIN ITS PURPOSE',answer:'Select Reports → Search My Product Tracking Report.',note:'The photograph does not explain the report’s purpose. An older manager-provided guide says it tracks device history, inventory intake and sales. Verify the live report and be able to explain it in your own words.'},
    {id:11,question:'HOW TO GET TO DEVICE LOOK-UP IN OMNI & EXPLAIN ITS PURPOSE',answer:'Home screen → Search → Device. Purpose: device history in Verizon as a whole.'},
    {id:12,question:'WHERE DO YOU FIND ALL THE CURRENT PROMOTIONS & THEIR DETAILS?',answer:'OMNI → Tools → Info Manager → Promotions.'},
    {id:13,question:'WHAT ARE THE REQUIREMENTS IN ORDER TO RECEIVE TOP TIER COMMISSIONS? (REFER TO COMMISSION STRUCTURE)',answer:'Refer to the photographed Sales Commission Requirements sheet for Gross Serialized Profit / Money Maker / Banger, Plus One and Accessory commissions.',details:REQUIREMENTS,note:'These requirements are from the supplied commission worksheet, not confirmed current payroll rules.'},
    {id:14,question:'WHAT ARE THE OPENING & CLOSING PROCEDURES?',answer:'Refer to opening and closing paperwork.',note:'The answer sheet refers to separate paperwork. Earlier manager notes contain opening and closing examples, but the complete referenced paperwork was not supplied with these images.'},
    {id:15,question:'WHEN SENDING AN EMAIL COMMUNICATION, UNLESS IT IS PERSONAL, WHO DO YOU CC?',answer:'Store Manager and/or Multi Manager.'}
  ];
  const read = () => { try { const o = JSON.parse(localStorage.getItem(KEY) || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch { return {}; } };
  let state=read();
  if (!state.cards || typeof state.cards!=='object' || Array.isArray(state.cards))state.cards={};
  if(!Array.isArray(state.history))state.history=[];
  let run=null;
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state));}catch{}};
  const getCard=id=>state.cards[id]||{attempts:0,correct:0,misses:0,streak:0,due:0};
  function start(mode){
    if(mode==='guide'){run={mode:'guide'};return;}
    if(!['cards','test','review'].includes(mode))return;
    const questions=mode==='review'?QUESTIONS.filter(q=>{const c=state.cards[q.id];return c && c.due<=Date.now();}):QUESTIONS.slice();
    run={mode,originalMode:mode,questions,idx:0,answered:false,typed:'',revealed:false,good:0,missed:0,lastGood:null};
  }
  function restart(){
    if(!run)return;
    run={...run,mode:run.originalMode||run.mode,idx:0,answered:false,typed:'',revealed:false,good:0,missed:0,lastGood:null};
  }
  function finish(){
    if(!run)return;
    const item={mode:run.mode,date:new Date().toISOString(),correct:run.good,total:run.questions.length,missed:run.missed};
    state.history=state.history.slice(-39).concat(item);
    save();
    run.mode='done';
  }
  function next(){
    if(!run||!run.answered)return;
    if(run.idx+1===run.questions.length){finish();return;}
    run.idx++;run.answered=false;run.typed='';run.revealed=false;run.lastGood=null;
  }
  function mark(good){
    if(!run||run.answered||!run.revealed)return;
    const q=run.questions[run.idx],prev=getCard(q.id);
    const streak=good?Math.min(4,(prev.streak||0)+1):0;
    state.cards[q.id]={
      attempts:Math.min(100000,(prev.attempts||0)+1),
      correct:Math.min(100000,(prev.correct||0)+(good?1:0)),
      misses:Math.min(100000,(prev.misses||0)+(good?0:1)),
      streak,due:good?Date.now()+[0,1,3,7,14][streak]*DAY:Date.now()
    };
    if(good)run.good++;else run.missed++;
    run.answered=true;run.lastGood=good;
    save();
    if(run.mode==='cards')next();
  }
  function action(kind,value){
    if(kind==='assessment-start'){start(value);return;}
    if(kind==='assessment-restart'){restart();return;}
    if(kind==='assessment-menu'){run=null;return;}
    if(!run||run.mode==='done')return;
    if(kind==='assessment-check'&&run.mode==='test'&&!run.revealed){
      const typed=String(value||'').trim();
      if(!typed)return;
      run.typed=typed.slice(0,4000);run.revealed=true;return;
    }
    if(kind==='assessment-flip'&&run.mode==='cards'&&!run.revealed){run.revealed=true;return;}
    if(kind==='assessment-mark')mark(value==='yes');
    if(kind==='assessment-next')next();
  }
  function button(label,act,value,cls){
    return '<button type="button" class="'+(cls||'action secondary')+'" data-action="'+act+'"'+(value==null?'':' data-value="'+esc(value)+'"')+'>'+esc(label)+'</button>';
  }
  function answer(q){
    return '<div class="assessment-key"><p>'+esc(q.answer)+'</p>'+
    (q.details?'<ul>'+q.details.map(d=>'<li>'+esc(d)+'</li>').join('')+'</ul>':'')+
    (q.note?'<p class="assessment-note">'+esc(q.note)+'</p>':'')+'</div>';
  }
  function summary(){
    const seen=QUESTIONS.filter(q=>getCard(q.id).attempts>0).length;
    const due=QUESTIONS.filter(q=>state.cards[q.id] && state.cards[q.id].due<=Date.now()).length;
    return '<div class="assessment-summary"><span>'+seen+' / 15 practiced</span><span>'+due+' due for review</span><span>Exact photo questions</span></div>';
  }
  function menu(){
    return '<section class="hub-screen assessment"><div class="subhead">'+button('← Practice','assessment-close',null,'backbutton')+'<div><small>YOUR PHOTOGRAPHED SHEETS</small><strong>Assessment · 15 exact questions</strong></div></div>'+
      '<div class="page-heading"><span class="kicker">PHOTO-LOCKED STUDY</span><h1>Practice the assessment you were given.</h1><p>The question sheet and its matching numbered answer sheet stay together. No random sales scenarios or unrelated store questions are mixed in.</p></div>'+
      '<p class="callout">These are employer-provided training sheets, not verified live procedures. Questions 3, 10 and 14 reference material not fully shown in the photos; missing answers are identified rather than invented.</p>'+summary()+
      '<div class="assessment-mode-grid">'+
      button('Study the original 15 Q&A','assessment-start','guide','assessment-mode')+
      button('Flashcards: exact 15 in order','assessment-start','cards','assessment-mode')+
      button('Mock assessment: type your answers','assessment-start','test','assessment-mode')+
      button('Review only missed/due questions','assessment-start','review','assessment-mode')+
      '</div><div class="info-panel"><h2>What counts as correct?</h2><p>For the mock assessment, write your answer before revealing the answer sheet, then mark yourself correct or needing review. It never pretends that keyword matching can grade a multi-step procedure. Your answers stay in the original question order.</p></div></section>';
  }
  function guide(){
    return '<section class="hub-screen assessment"><div class="subhead">'+button('← Assessment','assessment-menu',null,'backbutton')+'<div><small>PHOTO ANSWER KEY</small><strong>Questions 1 through 15</strong></div></div>'+
      '<div class="page-heading"><span class="kicker">STUDY ANSWERS</span><h1>Each question matched to its answer.</h1><p>Open a question to see its numbered answer from your other photo. No paraphrased question bank.</p></div>'+
      QUESTIONS.map(q=>'<details class="guide-section"><summary><span><small>QUESTION '+q.id+'</small><strong>'+esc(q.question)+'</strong></span></summary><div class="guide-section-body">'+answer(q)+'</div></details>').join('')+
      '<div class="assessment-actions">'+button('Practice exact flashcards','assessment-start','cards','action primary')+button('Take the 15-question mock test','assessment-start','test','action secondary')+'</div></section>';
  }
  function session(){
    if(!run.questions.length)return '<section class="hub-screen assessment"><h1>No questions due</h1><p>Nothing is missed or scheduled for review. The complete set is available in flashcards or the mock assessment.</p>'+button('Back to assessment','assessment-menu',null,'action primary')+'</section>';
    const q=run.questions[run.idx],isTest=run.mode==='test';
    const prompt='<div class="assessment-prompt"><small>QUESTION '+q.id+' · '+(run.idx+1)+' OF '+run.questions.length+'</small><h1>'+esc(q.question)+'</h1></div>';
    let below;
    if(!run.revealed){
      below=isTest?'<div class="assessment-input"><label for="assessment-answer">Answer from memory</label><textarea id="assessment-answer" rows="5" maxlength="4000" placeholder="Write the steps, names or requirements you remember."></textarea>'+button('Compare with the photographed answer','assessment-check',null,'action primary')+'</div>':
      '<div class="assessment-input"><p>Say the answer aloud before you flip this card.</p>'+button('Reveal the photographed answer','assessment-flip',null,'action primary')+'</div>';
    }else{
      below=(isTest?'<div class="assessment-attempt"><strong>Your answer</strong><p>'+esc(run.typed)+'</p></div>':'')+
        '<div class="assessment-source"><small>ANSWER SHEET · QUESTION '+q.id+'</small>'+answer(q)+'</div>'+
        (run.answered?'<p class="assessment-feedback" role="status">'+(run.lastGood?'Marked correct':'Marked for review')+'</p>'+button('Next question','assessment-next',null,'action primary'):
        '<div class="assessment-actions">'+button('I recalled the key points','assessment-mark','yes','action primary')+button('Needs more practice','assessment-mark','no','action secondary')+'</div>');
    }
    const tally='<div class="assessment-meter"><span>Question '+(run.idx+1)+' / '+run.questions.length+'</span><span>'+run.good+' recalled · '+run.missed+' review</span></div>';
    return '<section class="hub-screen assessment"><div class="subhead">'+button('← Assessment','assessment-menu',null,'backbutton')+'<div><small>EXACT ASSESSMENT</small><strong>'+(isTest?'Written recall':'Flashcard recall')+'</strong></div></div>'+
      '<div class="restart-tools">'+button('↻ Restart these questions','assessment-restart',null,'tool-link')+'</div>'+tally+
      '<div class="progress-track"><span style="width:'+((run.idx+1)/run.questions.length*100)+'%"></span></div>'+prompt+below+
      '<p class="footnote">The photographed question is never replaced, reworded or mixed with additional exercises.</p></section>';
  }
  function done(){
    return '<section class="hub-screen assessment"><span class="kicker">ASSESSMENT PRACTICE FINISHED</span><h1>15-question practice result</h1><div class="assessment-score">'+run.good+' <small>/ '+run.questions.length+' self-marked recalled</small></div><p>'+run.missed+' marked for review. This is a self-assessed memory score, not a graded employer assessment.</p><div class="assessment-actions">'+button('Replay these exact questions','assessment-restart',null,'action primary')+button('Review missed questions','assessment-start','review','action secondary')+button('Back to assessment','assessment-menu',null,'action ghost')+'</div></section>';
  }
  function render(){return !run?menu():run.mode==='guide'?guide():run.mode==='done'?done():session();}
  function exportProgress(){return JSON.parse(JSON.stringify({cards:state.cards,history:state.history.slice(-40)}));}
  function validateProgress(x){
    if(!x||typeof x!=='object'||Array.isArray(x)||!x.cards||typeof x.cards!=='object'||Array.isArray(x.cards)||!Array.isArray(x.history)||x.history.length>40||Object.keys(x.cards).length>15)return false;
    for(const [id,c] of Object.entries(x.cards)){
      if(!/^(?:[1-9]|1[0-5])$/.test(id)||!c||typeof c!=='object'||!Number.isFinite(c.due)||c.due<0||c.due>9999999999999)return false;
      for(const k of ['attempts','correct','misses','streak'])if(!Number.isSafeInteger(c[k])||c[k]<0||c[k]>100000)return false;
    }
    return x.history.every(h=>h&&['cards','test','review'].includes(h.mode)&&typeof h.date==='string'&&h.date.length<50&&['correct','total','missed'].every(k=>Number.isSafeInteger(h[k])&&h[k]>=0&&h[k]<=15));
  }
  function importProgress(x){if(!validateProgress(x))return false;state=JSON.parse(JSON.stringify(x));run=null;save();return true;}
  window.PDQAssessment={QUESTIONS,REQUIREMENTS,start,action,render,exportProgress,validateProgress,importProgress,get run(){return run;},get state(){return state;}};
})();
