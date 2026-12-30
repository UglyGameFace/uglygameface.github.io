/* Worksheet Study Arcade. Source-specific training, not verified live employer policy. */
(function () {
  'use strict';
  const KEY = 'price-drop-study-arcade-v1';
  const DAY = 86400000;
  const notes = window.PDQ_STORE_2026 || {questions: [], workflows: [], opening: [], closing: [], benchmarks: [], commissions: []};
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const shuffled = items => items.slice().sort(() => Math.random() - 0.5);
  const quizFacts = notes.questions.map(item => ({
    id: '2026-' + item.id, group: item.category, q: item.question,
    answer: item.options[item.correct], options: item.options.slice(),
    why: item.explain
  }));
  const photoFacts = [
    {id:'qual-loomis',group:'Commission eligibility',q:'For tier 2/3 GP, Money Maker and Banger commissions, how much Loomis discrepancy is permitted?',answer:'$0.00',options:['$0.00','$25.00','$50.00','$100.00'],why:'The photographed qualification sheet requires zero ($0.00) Loomis discrepancies.'},
    {id:'qual-datascape',group:'Commission eligibility',q:'How many Datascape discrepancies may a rep have when qualifying for tier 2/3 commissions?',answer:'Zero',options:['Zero','One','Two','Any if corrected later'],why:'The sheet explicitly requires zero Datascape discrepancies.'},
    {id:'qual-equipment',group:'Commission eligibility',q:'Which Not Paid transaction issue blocks the higher commission tiers?',answer:'Not Paid transactions that result in equipment losses',options:['Not Paid transactions that result in equipment losses','A customer comparing plans','A correctly logged sale','An approved inventory transfer'],why:'The photograph requires zero Not Paid transactions resulting in equipment losses.'},
    {id:'qual-dfill',group:'Commission eligibility',q:'What does the D-Fill commission qualification rule require?',answer:'Zero sales-order discrepancies',options:['Zero sales-order discrepancies','At least two manual orders','No online payments','One open purchase order'],why:'The source requires zero sales-order discrepancies on D-Fill transactions.'},
    {id:'qual-po',group:'Commission eligibility',q:'What purchase-order issue disqualifies a higher commission tier?',answer:'Mishandling that causes equipment loss',options:['Mishandling that causes equipment loss','Documenting the invoice','Using an approved transfer','Scanning the IMEI'],why:'Mishandled purchase orders resulting in equipment losses are not permitted.'},
    {id:'qual-deposit',group:'Commission eligibility',q:'What must be true of security deposits to qualify for tier 2/3?',answer:'No misuse outside company guidelines',options:['No misuse outside company guidelines','All deposits paid in cash','Deposits always waived','Deposit amount kept by rep'],why:'The photo requires zero misuse of security deposits outside company handbook guidelines.'},
    {id:'qual-hvla',group:'Commission eligibility',q:'What does the source say about HVLA trade-in discrepancies?',answer:'Zero are permitted',options:['Zero are permitted','One per month','Two per month','Only the store total matters'],why:'The commission sheet specifically lists zero trade-in discrepancies in HVLA.'},
    {id:'qual-promo',group:'Commission eligibility',q:'What is required for trade-ins that could cause a customer to lose a promotion?',answer:'Zero discrepancies leading to promotional loss',options:['Zero discrepancies leading to promotional loss','One correction each week','Only a manager signature','A verbal warning afterward'],why:'The photographed rule requires zero trade-in discrepancies that cause promotional loss to a customer.'},
    {id:'plus-ones',group:'Commission eligibility',q:'What minimum number of Plus Ones does the sheet list, including upgraded new lines?',answer:'10',options:['5','10','15','20'],why:'The Plus Ones section lists a minimum of 10, including upgraded new lines.'},
    {id:'accessory-cap',group:'Accessory commission',q:'For tier 2/3 accessory commission, what is the monthly blind-count discrepancy limit?',answer:'Do not exceed $100',options:['Do not exceed $100','Do not exceed $500','No limit','Do not exceed $1,000'],why:'The photograph says the store should not exceed $100 on monthly blind counts.'},
    {id:'blind-when',group:'Accessory commission',q:'When is the prior month’s store inventory blind count performed?',answer:'First weekend of the following month',options:['First weekend of the following month','Every morning','Last Tuesday of the month','Every other Friday'],why:'January’s blind count, for example, is processed the first weekend in February.'},
    {id:'blind-staff',group:'Accessory commission',q:'How many employees must perform a store blind count at minimum?',answer:'At least two',options:['One','At least two','At least four','Only the district manager'],why:'The photographed note requires at least two employees and a count of the entire store.'},
    {id:'blind-reconcile',group:'Accessory commission',q:'What is the correct method for a monthly accessory blind count?',answer:'Scan all accessories without printing the on-hand inventory',options:['Scan all accessories without printing the on-hand inventory','Print the exact on-hand quantities first','Only count accessories sold that week','Count phones but not accessories'],why:'The photo says all accessories across the entire store must be scanned without printing the actual inventory on hand.'}
  ,
    {"id":"qual-cashdrop","group":"Commission eligibility","q":"What does the top-tier commission sheet say about cash-drop discrepancies?","answer":"Zero cash-drop discrepancies","options":["Zero cash-drop discrepancies","One per month","Up to $100","Only large losses count"],"why":"The Loomis requirement explicitly includes cash-drop discrepancies."},
    {"id":"blind-escalation","group":"Accessory commission","q":"What happens if a legitimate store blind count is not performed?","answer":"One-on-one meeting with upper management at CT headquarters","options":["One-on-one meeting with upper management at CT headquarters","An automatic accessory bonus","No action required","A report is deleted"],"why":"The note says failure to perform legitimate blind counts results in a meeting with upper management at CT headquarters."},
    {"id":"ship-box","group":"Trade-ins","q":"After Tools > Ship Traded Devices, what is the next action in the assessment answer?","answer":"Select the devices going into the box","options":["Select the devices going into the box","Create a new customer account","Print a manual purchase order","Edit the commission report"],"why":"Answer 2 on the October 26 assessment page says to select the devices going into the shipping box."},
    {"id":"transfer-equipment","group":"Store transfers","q":"Which equipment identifier is requested in the Excel transfer answer?","answer":"IMEI or UPS code","options":["IMEI or UPS code","The customer password","Only the retail price","A social security number"],"why":"Answer 7 identifies the IMEI or UPS code along with where/from, both store locations, and the CC recipients."},
    {"id":"training-before-assessment","group":"Assessment readiness","q":"What must a rep submit before an assessment can be scheduled?","answer":"Completed trainings","options":["Completed trainings","Only a sales total","A new customer contract","A blank inventory form"],"why":"Both assessment sheets state that completed trainings must be sent before scheduling the assessment."}
  ];
  const FACTS = quizFacts.concat(photoFacts);
  const SCENARIOS = [
    {id:'sc-qual',group:'Commission eligibility',q:'You met the sales goal but have an unresolved Loomis discrepancy. Can you count on tier 3 commission under this sheet?',answer:'No, the requirement is zero discrepancies',options:['Yes, the sales target is enough','No, the requirement is zero discrepancies','Yes, if it is under $100','Only if you also sell accessories'],why:'A sales result alone does not override the zero-discrepancy requirements in the worksheet.'},
    {id:'sc-blind',group:'Inventory',q:'A single employee plans to complete the whole-store monthly blind count alone. What does this worksheet require?',answer:'At least two employees perform the count',options:['One employee is enough','At least two employees perform the count','Only the owner counts','Count only the phones'],why:'The photographed blind-count rules require at least two employees and the entire store.'},
    {id:'sc-loss',group:'Customer protection',q:'A trade-in has an IMEI mismatch that could cost a customer their promotion. What comes first?',answer:'Stop and reconcile the device and records',options:['Ship it anyway','Stop and reconcile the device and records','Promise the promotion without checking','Ignore the discrepancy'],why:'Preventing trade-in discrepancies and customer promotional loss is a listed eligibility condition.'},
    {id:'sc-returned',group:'Transfers',q:'A device appears to have been returned. Should you include it in the transfer request?',answer:'No, first verify it was neither activated nor returned',options:['Yes, it is still in the store','No, first verify it was neither activated nor returned','Only if you remove the IMEI','Send the request without checking'],why:'The worksheet requires checking that the device was not activated or returned before transferring.'},
    {id:'sc-dfill',group:'Receiving',q:'You have selected CST on a D-Fill receiving order. What must you record before saving?',answer:'IMEI, invoice number and date',options:['IMEI, invoice number and date','Only the customer’s name','Just the sale price','No further details'],why:'The received-device workflow specifies scanning the IMEI and entering invoice number and date.'},
    {id:'sc-pickup',group:'Sales orders',q:'A customer will collect their device later. When does the provided order procedure say to take payment?',answer:'When placing the sales order',options:['Only after the pickup','When placing the sales order','After the trade-in ships','Never'],why:'The photographed assessment answers stress taking payment when placing the sales order.'},
    {id:'sc-ship',group:'Trade-ins',q:'Before shipping traded devices, which verification comes first?',answer:'Match each physical device to its IMEI',options:['Print a label before checking devices','Match each physical device to its IMEI','Mark all devices accepted automatically','Skip OMNI and use the cash register'],why:'The OMNI shipping path includes matching physical devices to IMEIs before shipping and printing the return label.'},
    {id:'sc-promo',group:'Customer service',q:'A customer asks about current device promotions. Which documented route is for looking up details?',answer:'OMNI > Tools > Info Manager > Promotions',options:['RQ > Inventory > Transfers','OMNI > Tools > Info Manager > Promotions','Flex > Trade In > Add Device','RQ > Cash Drawer'],why:'This is the promotions lookup path recorded in the 2026 study notes. Confirm current system labels at work.'},
    {id:'sc-report',group:'Inventory tracking',q:'You want to identify when a device was received and sold. Which tool is listed?',answer:'My Product Tracking Report',options:['My Product Tracking Report','A blank sales order','The register float','The call schedule'],why:'My Product Tracking Report is described as the report for device histories and intake/sale tracking.'}
  ];
  const SEQUENCES = notes.workflows.map((item, idx) => ({
    id: 'flow-' + idx, title: item.name, steps: item.steps.slice(),
    why: item.note || 'Follow the order of steps shown on the manager-provided 2026 training sheet.'
  })).concat([
    {id:'flow-opening',title:'Opening procedures',steps:notes.opening.slice(),why:'Follow the photo’s opening checklist in sequence.'},
    {id:'flow-closing',title:'Closing procedures',steps:notes.closing.slice(),why:'Follow the photo’s closing checklist in sequence.'},
    {id:'flow-tradein-omni',title:'Start a trade-in from Orders',steps:['In Orders','Scroll down','Choose + Trade In'],why:'The assessment-answer photo lists this three-step entry point. Check live system labels.'},
    {id:'flow-ship-photo',title:'Ship trades from the assessment answer',steps:['Tools','Ship Traded Devices','Select the devices going into the box'],why:'These are the steps listed in the October 26 assessment answer. Follow approved live shipping instructions to finish packing and labeling.'}
  ]).filter(flow => flow.steps.length >= 3);
  const MATCH = notes.benchmarks.concat(notes.commissions).map((pair, i) => ({id:'pair-' + i, left:pair[0], right:pair[1]}));
  const BY_ID = new Map(FACTS.concat(SCENARIOS).map(x => [x.id, x]));
  let state;
  try { state = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { state = {}; }
  if (!state || typeof state !== 'object' || Array.isArray(state)) state = {};
  if (!state.cards || typeof state.cards !== 'object' || Array.isArray(state.cards)) state.cards = {};
  if (!Array.isArray(state.history)) state.history = [];
  state.xp = Number.isSafeInteger(state.xp) && state.xp >= 0 ? Math.min(state.xp, 100000000) : 0;
  let run = null;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} }
  function progress(id) {
    const p = state.cards[id];
    return p && typeof p === 'object' ? p : {seen:0,correct:0,missed:0,streak:0,due:0};
  }
  function grade(id, good, xp) {
    const before = progress(id);
    const streak = good ? Math.min(20, (Number(before.streak) || 0) + 1) : 0;
    const p = {seen:Math.min(100000, (Number(before.seen)||0)+1),correct:Math.min(100000,(Number(before.correct)||0)+(good?1:0)),missed:Math.min(100000,(Number(before.missed)||0)+(good?0:1)),streak:streak,due:good?Date.now()+[0,1,3,7,14][Math.min(streak,4)]*DAY:Date.now()};
    state.cards[id] = p;
    if (good) state.xp += xp;
    if (run) { if(good){run.correct++;run.earned+=xp;} else run.missed++; }
    save();
  }
  function prioritized(items) {
    return shuffled(items).sort((a,b) => {
      const pa=progress(a.id),pb=progress(b.id),now=Date.now();
      const sa=pa.seen===0?1:pa.due<=now?0:2;
      const sb=pb.seen===0?1:pb.due<=now?0:2;
      return sa-sb || (pa.due||0)-(pb.due||0);
    });
  }
  function orderFor(mode,item,items) {
    if(mode==='sequence')return shuffled(item.steps.map((step,i)=>({s:step,i})));
    if(mode==='match')return shuffled(items.map(other=>other.right));
    return shuffled(item.options||[]);
  }
  function start(mode) {
    let items;
    if(mode==='cards')items=prioritized(FACTS).slice(0,12);
    else if(mode==='quiz')items=prioritized(FACTS).slice(0,12);
    else if(mode==='review')items=prioritized(FACTS.concat(SCENARIOS).filter(x => state.cards[x.id] && progress(x.id).due<=Date.now())).slice(0,16);
    else if(mode==='scenario')items=shuffled(SCENARIOS);
    else if(mode==='sequence')items=shuffled(SEQUENCES).slice(0,5);
    else if(mode==='match')items=shuffled(MATCH).slice(0,6);
    else return;
    run={mode:mode,originalMode:mode,items:items,optionOrders:new Map(items.map(item=>[item.id,orderFor(mode,item,items)])),idx:0,revealed:false,answered:false,selected:null,correct:0,missed:0,earned:0,step:0,errors:0};
  }
  function restart() {
    if(!run)return;
    const {items,optionOrders,originalMode}=run;
    run={mode:originalMode,originalMode,items,optionOrders,idx:0,revealed:false,answered:false,selected:null,correct:0,missed:0,earned:0,step:0,errors:0};
  }
  function current() { return run && run.items[run.idx]; }
  function finish() {
    if(!run) return;
    const item={mode:run.mode,date:new Date().toISOString(),correct:run.correct,total:run.items.length,missed:run.missed,xp:run.earned};
    state.history=state.history.slice(-39).concat(item);
    save();
    run.mode='done';
  }
  function advance() {
    if(!run || !run.answered)return;
    if (run.idx >= run.items.length-1) { finish(); return; }
    run.idx++;run.revealed=false;run.answered=false;run.selected=null;run.step=0;run.errors=0;
  }
  function action(kind,value) {
    if(kind==='arcade-back'){run=null;return;}
    if(kind==='arcade-mode'){start(value);return;}
    if(kind==='arcade-restart'){restart();return;}
    if(!run || run.mode==='done')return;
    const item=current();
    if(!item)return;
    if(kind==='arcade-reveal' && run.mode==='cards'){run.revealed=true;return;}
    if(kind==='arcade-mark' && run.mode==='cards' && run.revealed && !run.answered) {
      grade(item.id,value==='yes',value==='yes'?5:0);run.answered=true;advance();return;
    }
    if(kind==='arcade-pick' && ['quiz','scenario','review','match'].includes(run.mode) && !run.answered) {
      const correct = run.mode==='match' ? item.right : item.answer;
      const opts = run.mode==='match' ? run.items.map(x=>x.right) : item.options;
      if(!opts.includes(value))return;
      run.selected=value;run.answered=true;grade(item.id,value===correct,10);return;
    }
    if(kind==='arcade-step' && run.mode==='sequence' && !run.answered){
      const ix=Number(value);
      if(!Number.isInteger(ix)||ix<0||ix>=item.steps.length||ix<run.step)return;
      if(ix===run.step) {
        run.step++;
        if(run.step===item.steps.length) {run.answered=true;grade(item.id,run.errors===0,run.errors===0?15:0);}
      } else run.errors++;
      return;
    }
    if(kind==='arcade-next')advance();
  }
  function btn(label,kind,value,cls,disabled){
    return '<button type="button" class="'+(cls||'action secondary')+'" data-action="'+kind+'"'+(value==null?'':' data-value="'+esc(value)+'"')+(disabled?' disabled':'')+'>'+esc(label)+'</button>';
  }
  function summary() {
    const ids=FACTS.concat(SCENARIOS).map(x=>x.id), now=Date.now();
    const due=ids.filter(id => state.cards[id] && progress(id).due<=now).length;
    const mastered=ids.filter(id => progress(id).streak>=3).length;
    return '<div class="arcade-summary"><div><small>CARDS</small><strong>'+ids.length+'</strong></div><div><small>DUE / MISSED</small><strong>'+due+'</strong></div><div><small>MASTERED</small><strong>'+mastered+'</strong></div><div><small>ARCADE XP</small><strong>'+state.xp+'</strong></div></div>';
  }
  function home() {
    const modes=[
      ['cards','▤','Flashcard Trainer','Say the answer before flipping. Rate yourself honestly.'],
      ['quiz','⚡','Rapid Recall','12 shuffled questions, immediate corrections and explanations.'],
      ['sequence','⇄','Workflow Builder','Put RQ, OMNI, trade-in, transfer and shift steps in order.'],
      ['scenario','◎','Sales Floor Decisions','Practice what to do when real transaction problems appear.'],
      ['match','◇','Match the Facts','Pair commission rates and benchmarks from memory.'],
      ['review','↻','Weak Spot Recovery','Repeat missed or due facts until they stick.']
    ];
    return '<section class="enter arcade"><div class="subhead">'+btn('← Practice','hub','practiceHub','backbutton')+'<div><small>WORKSHEET TRAINING</small><strong>Study Arcade</strong></div></div>'+
      '<div class="page-heading"><span class="kicker">SUPPLEMENTAL PRACTICE</span><h1>Extra games, separate from your assessment.</h1><p>This arcade mixes additional October 31 store notes with new commission drills. It does NOT reproduce the photographed 15-question assessment. For the original questions, use the dedicated assessment instead.</p></div>'+
      '<div class="assessment-actions"><button type="button" class="action primary" data-action="assessment-open" data-mode="guide">Go to my exact 15 questions →</button></div><p class="callout">Training from employer-provided photos, not validated current employer policy. Confirm commission thresholds, system paths, contacts and schedules using approved current materials before real transactions.</p>'+summary()+
      '<div class="arcade-grid">'+modes.map(m => '<button class="arcade-mode" data-action="arcade-mode" data-value="'+m[0]+'"><span class="arcade-symbol">'+m[1]+'</span><strong>'+m[2]+'</strong><small>'+m[3]+'</small><span>START →</span></button>').join('')+'</div>'+
      '<div class="info-panel"><h2>Your actual learning loop</h2><p>Attempt from memory → submit or flip → see the correct answer and why → retry what you missed. A revealed flashcard earns no XP until you self-rate it. Misses come back immediately; correct answers are scheduled after 1, 3, 7 and 14 days.</p>'+btn('Read the full 2026 field guide','storeGuide2026',null,'action ghost')+'</div></section>';
  }
  function buttons(options,selected,correct) {
    return '<div class="arcade-choices">'+options.map(answer => '<button type="button" class="answer-option '+(run.answered?(answer===correct?'correct':answer===selected?'incorrect':'faded'):'')+'" data-action="arcade-pick" data-value="'+esc(answer)+'"'+(run.answered?' disabled':'')+'>'+esc(answer)+'</button>').join('')+'</div>';
  }
  function runView() {
    if (run.mode==='done') {
      const total=run.items.length, pct=total?Math.round(run.correct/total*100):0;
      return '<section class="enter arcade"><div class="report"><span class="kicker">PRACTICE FINISHED</span><h2>Round results</h2><div class="result-score">'+run.correct+' <span>/ '+total+'</span></div><p>'+pct+'% independent recall · '+run.missed+' need more practice · +'+run.earned+' arcade XP</p><p>Missed answers return to Weak Spot Recovery. Workflows only count as independent if every step was correct on the first try.</p></div><div class="button-stack">'+btn('Replay this round','arcade-restart',null,'action primary')+btn('New round','arcade-mode',run.originalMode,'action secondary')+btn('Review weak spots','arcade-mode','review','action secondary')+btn('All study modes','arcade-back',null,'action ghost')+'</div></section>';
    }
    if(!run.items.length)return '<section class="enter arcade"><h2>Nothing due yet</h2><p>No missed or scheduled facts need reviewing now. Play a new round to learn more; mastered cards return on their due dates.</p>'+btn('Back to Study Arcade','arcade-back',null,'action primary')+'</section>';
    const item=current(),mode=run.mode;
    let part='',prompt='',category=item.group||'PROCEDURE';
    if(mode==='cards'){
      prompt=item.q;
      part='<div class="arcade-flash" aria-live="polite"><span class="kicker">'+(run.revealed?'BACK OF CARD':'FRONT OF CARD')+'</span><h2>'+esc(run.revealed?item.answer:prompt)+'</h2>'+
        (run.revealed?'<p>'+esc(item.why)+'</p><p>Did you know it before flipping?</p>':'<p>Say the answer aloud or in your head before revealing it.</p>')+'</div><div class="arcade-actions">'+
        (run.revealed?btn('✓ I recalled it','arcade-mark','yes','action primary')+btn('× Study again','arcade-mark','no','action secondary'):btn('Flip to check my answer','arcade-reveal',null,'action primary'))+'</div>';
    }else if(mode==='sequence'){
      prompt='Build this workflow: '+item.title;
      part='<p class="arcade-instruction">Choose the NEXT step. Previously completed steps disappear. Wrong steps count as practice, not a perfect run.</p>'+
        '<ol class="arcade-steps">'+item.steps.slice(0,run.step).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>'+
        (run.answered?'<div class="reveal '+(run.errors?'bad':'good')+'" role="status"><h2>'+(run.errors?'Repaired sequence':'Perfect sequence')+'</h2><p>'+esc(item.why)+'</p><p>'+run.errors+' wrong attempts</p></div>':
          '<div class="arcade-choices">'+run.optionOrders.get(item.id).filter(x=>x.i>=run.step).map(x=>btn(x.s,'arcade-step',String(x.i),'answer-option')).join('')+'</div>'+
          '<p class="arcade-hint" role="status">'+(run.errors?'Incorrect step. Try the next action again.':'Step '+(run.step+1)+' of '+item.steps.length)+'</p>');
    }else {
      prompt=mode==='match'?'Match this item: '+item.left:item.q;
      const correct=mode==='match'?item.right:item.answer;
      const options=run.optionOrders.get(item.id);
      part=buttons(options,run.selected,correct);
      if(run.answered)part+='<div class="reveal '+(run.selected===correct?'good':'bad')+'" role="status"><h2>'+(run.selected===correct?'Correct!':'Not quite.')+'</h2><p><strong>Correct answer:</strong> '+esc(correct)+'</p><p>'+esc(mode==='match'?'Remember this exact worksheet pairing.':item.why)+'</p></div>';
    }
    const title={cards:'Flashcard Trainer',quiz:'Rapid Recall',sequence:'Workflow Builder',scenario:'Sales Floor Decisions',match:'Match the Facts',review:'Weak Spot Recovery'}[mode];
    return '<section class="arcade"><div class="subhead">'+btn('← Modes','arcade-back',null,'backbutton')+'<div><small>'+esc(title.toUpperCase())+'</small><strong>'+esc(category)+'</strong></div></div>'+
      '<div class="restart-tools">'+btn('↻ Restart this game (keeps XP)','arcade-restart',null,'tool-link')+'</div>'+
      '<div class="mission-meta"><div><span>CHALLENGE '+(run.idx+1)+' / '+run.items.length+'</span><b>+'+run.earned+' XP</b></div><div class="progress-track"><span style="width:'+((run.idx+1)/run.items.length*100)+'%"></span></div></div>'+
      '<article class="challenge"><div class="speech"><span class="question-tag">'+esc(category)+'</span>'+(mode==='cards'?'':'<h1>'+esc(prompt)+'</h1>')+'</div></article>'+
      '<div class="arcade-response">'+part+((run.answered&&mode!=='cards')?btn(run.idx===run.items.length-1?'Finish round →':'Next challenge →','arcade-next',null,'action primary'):'')+'</div></section>';
  }
  function render(){return run?runView():home();}
  function exportProgress() { return JSON.parse(JSON.stringify({cards:state.cards,history:state.history.slice(-40),xp:state.xp})); }
  function validateProgress(incoming) {
    if(!incoming || typeof incoming!=='object' || Array.isArray(incoming) || !incoming.cards || typeof incoming.cards!=='object' || Array.isArray(incoming.cards) || !Array.isArray(incoming.history) || !Number.isSafeInteger(incoming.xp) || incoming.xp<0 || incoming.xp>100000000)return false;
    const ids=Object.keys(incoming.cards);
    if(ids.length>500 || incoming.history.length>40)return false;
    for(const [id,v] of Object.entries(incoming.cards)){
      if(!/^[a-z0-9-]{1,90}$/.test(id)||!v||typeof v!=='object'||!Number.isFinite(v.due)||v.due<0||v.due>9999999999999) return false;
      for(const k of ['seen','correct','missed','streak'])if(!Number.isSafeInteger(v[k])||v[k]<0||v[k]>100000) return false;
    }
    return incoming.history.every(v=>v&&typeof v==='object'&&typeof v.mode==='string'&&v.mode.length<30&&typeof v.date==='string'&&v.date.length<50&&['correct','total','missed','xp'].every(k=>Number.isSafeInteger(v[k])&&v[k]>=0&&v[k]<100000));
  }
  function importProgress(incoming) { if(!validateProgress(incoming))return false;state=JSON.parse(JSON.stringify(incoming));save();run=null;return true; }
  window.PDQArcade={render:render,action:action,start:start,restart:restart,exportProgress:exportProgress,validateProgress:validateProgress,importProgress:importProgress,FACTS:FACTS,SCENARIOS:SCENARIOS,SEQUENCES:SEQUENCES,MATCH:MATCH,get run(){return run;},get state(){return state;}};
})();
