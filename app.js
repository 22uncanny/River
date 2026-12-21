const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt = n => Math.round(n).toLocaleString(LANG==='en'?'en-US':'uk-UA') + ' $';
const sum = a => a.reduce((s, x) => s + (+x.amt || 0), 0);
const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
const hash = k => { const x = Math.sin(k*12.9898+78.233)*43758.5453; return x - Math.floor(x); };
const KEY = 'river-money-v3', OLD = 'river-money-v2';

/* ---------- мови ---------- */
let LANG = 'uk';
const L = {
 uk:{app:'Річка грошей', sub:'Доходи — люди біля труб, витрати — діра в баку, проєкти — резервуари.',
  horizon:(y,m,a,b)=>`Період: ${a} — ${b} · ${y} р. (${m} міс.)`, startAt:'Початок розрахунку', startMo:'місяць початку', startYr:'рік початку', howLong:'На скільки років рахувати', inflHint:i=>`Інфляція ${i}% на рік — постійні витрати щомісяця дорожчають`,
  startBal:'Початковий баланс', incomes:'Доходи',
  incHint:'Активний — брудний працівник качає помпу. Пасивний і депозит — чоловік у піджаку біля паровика.',
  type:'Тип', tActive:'Активний (праця)', tPassive:'Пасивний (сума/міс)', tDeposit:'Депозит / капітал під %',
  indexed:'росте з інфляцією (індексація)', capital:'Капітал', ratePa:'% річних',
  compound:'капіталізація (% лишаються в депозиті)', amountMo:'Сума / міс', addInc:'+ дохід',
  onceInc:'Разові доходи', onceHint:'назва · місяць · сума — випаде дощем в озеро', addOnce:'+ разовий дохід',
  fixedExp:'Постійні витрати / міс', addFixed:'+ постійна витрата', projects:'Проєкти / інвестиції',
  projHint:'Тип витрати «кредит» — справжня іпотека: відсотки щомісяця нараховуються на залишок боргу, а платіж рахується автоматично.',
  budget:'Бюджет (0 = авто)', rateLoan:'% річних (кредит)', costs:'Витрати', once:'разова', monthly:'щомісячна',
  name:'назва', month:'місяць', fromMo:'від міс.', toEnd:'до (0 = кінець)', amount:'сума', perMo:' / міс',
  incFrom:'з місяця', incTo:'до місяця (останній)', incEnds:'⏹ дохід закінчиться (пенсія, тимчасова оренда…)', incEndH:'останній платіж: ', incBeyond:'за межами горизонту',
  yearly:'щорічна', perYr:' / рік', firstMo:'перший платіж, міс.', toMo:'останній міс.', forever:'♾ безстрокова — ніколи не закінчується', foreverV:'∞ назавжди', paysShort:'платежів', horizonT:'за горизонт',
  addCost:'+ витрата', projInc:'Дохід з проєкту / міс', fromMonth:'з місяця', projInfl:'суми ростуть з інфляцією',
  addProj:'+ проєкт', reset:'Скинути до прикладу',
  play:'▶ Пуск', pause:'⏸ Пауза', speed:'швидкість', start:'Старт',
  stPrev:'на місяць назад (←, Shift — рік)', stNext:'на місяць вперед (→, Shift — рік)',
  ym:(y,m)=>`Рік ${y} · міс. ${m}`, mN:m=>`Місяць ${m}`,
  balance:'Баланс: ', deficit:'⚠ Дефіцит: ', holes:'пробоїн: ', today:'у грошах сьогодні: ',
  fixedOut:'Постійні витрати −', returned:'повернуто: ', toCap:' → кап.', mo:'/міс',
  sIncome:'Доходи', sFixed:'Постійні', sProjects:'Проєкти', sReturns:'Віддача проєктів', sNet:'Чистий потік',
  sInfl:'Інфляція', sCapital:'Капітал', sOnce:'Разові доходи', sInProj:'У проєктах', sPaid:'Сплачено %',
  moShort:'міс.', totalL2:'разом', projTotal:'Разом за проєктом: ', loan:'кредит', caComp:'піврічне нарахування % (Канада)', principal:'сума кредиту', term:'термін, міс.', fromM:'з місяця',
  payMo:'платіж ', payoff:'погашено до ', totalL:'усього виплат ', overpay:'переплата ', debtL:'борг: ', noPayoff:'платіж не покриває відсотки',
  goal:'Ціль', goalNameL:'Назва', goalAmt:'Сума', goalHint:'позначка на баку, до якої ти збираєш',
  ioSave:'⭳ Зберегти у файл', ioOpen:'⭱ Відкрити файл', ioSaved:'Файл збережено',
  ioCopied:'Скопійовано в буфер — встав у текстовий файл', ioBad:'Не вдалося прочитати файл',
  ioLoaded:'Дані завантажено', ioCancel:'Скасовано', ioOff:'Збереження файлу тут недоступне',
  cbUse:'брати з даних центробанку', cbAsOf:'дані станом на 23.11.2026', cbOwn:'своє значення', negAt:'⚠ мінус у ', negStop:'⚠ Баланс пішов у мінус', paidBack:'окупився ', profit:'прибуток ', grown:'ВИРІС', sPassive:'Пасивний дохід', sRecoup:'Віддача проєктів',
  gReached:'Ціль досягнута: ', gProgress:'Ціль: ', gNever:'за цей період не досягається', gOf:' з ', gWhen:'досягнеш у',
  nInc:'Новий дохід', nGig:'Підробіток', nExp:'Витрата', nProj:'Новий проєкт', nCost:'Витрата', dGoal:'Подушка безпеки',
  dSalary:'Зарплата', dDeposit:'Депозит', dHousing:'Житло', dFood:'Їжа та інше', dHouse:'Будинок',
  dDown:'Перший внесок', dPay:'Платіж', dRental:'Квартира в оренду', dBuy:'Купівля', dUpkeep:'Утримання'},
 en:{app:'Money River', sub:'Income is people at the pumps, expenses are a hole in the tank, projects are reservoirs.',
  horizon:(y,m,a,b)=>`Period: ${a} — ${b} · ${y} yr (${m} mo)`, startAt:'Start of the plan', startMo:'start month', startYr:'start year', howLong:'How many years to plan', inflHint:i=>`Inflation ${i}% a year — fixed expenses get pricier every month`,
  startBal:'Starting balance', incomes:'Income',
  incHint:'Active — a grimy worker pumping by hand. Passive and deposit — a man in a suit by the steam engine.',
  type:'Type', tActive:'Active (work)', tPassive:'Passive (amount/mo)', tDeposit:'Deposit / capital at %',
  indexed:'rises with inflation (indexed)', capital:'Capital', ratePa:'% a year',
  compound:'compounding (interest stays in the deposit)', amountMo:'Amount / mo', addInc:'+ income',
  onceInc:'One-off income', onceHint:'name · month · amount — falls into the tank as rain', addOnce:'+ one-off income',
  fixedExp:'Fixed expenses / mo', addFixed:'+ fixed expense', projects:'Projects / investments',
  projHint:'The “loan” cost type is a real mortgage: interest accrues monthly on the remaining debt and the payment is computed for you.',
  budget:'Budget (0 = auto)', rateLoan:'% a year (loan)', costs:'Costs', once:'one-off', monthly:'monthly',
  name:'name', month:'month', fromMo:'from mo.', toEnd:'to (0 = end)', amount:'amount', perMo:' / mo',
  incFrom:'from month', incTo:'to month (last)', incEnds:'⏹ income ends (retirement, temporary rental…)', incEndH:'last payment: ', incBeyond:'beyond the horizon',
  yearly:'yearly', perYr:' / yr', firstMo:'first payment, mo.', toMo:'last mo.', forever:'♾ ongoing — never ends', foreverV:'∞ forever', paysShort:'payments', horizonT:'over horizon',
  addCost:'+ cost', projInc:'Project income / mo', fromMonth:'from month', projInfl:'amounts rise with inflation',
  addProj:'+ project', reset:'Reset to example',
  play:'▶ Play', pause:'⏸ Pause', speed:'speed', start:'Start',
  stPrev:'one month back (←, Shift for a year)', stNext:'one month forward (→, Shift for a year)',
  ym:(y,m)=>`Year ${y} · mo ${m}`, mN:m=>`Month ${m}`,
  balance:'Balance: ', deficit:'⚠ Deficit: ', holes:'holes: ', today:"in today's money: ",
  fixedOut:'Fixed expenses −', returned:'returned: ', toCap:' → cap.', mo:'/mo',
  sIncome:'Income', sFixed:'Fixed', sProjects:'Projects', sReturns:'Project returns', sNet:'Net flow',
  sInfl:'Inflation', sCapital:'Capital', sOnce:'One-off income', sInProj:'In projects', sPaid:'Interest paid',
  moShort:'mo', totalL2:'total', projTotal:'Project total: ', loan:'loan', caComp:'semi-annual compounding (Canada)', principal:'loan amount', term:'term, mo', fromM:'from month',
  payMo:'payment ', payoff:'paid off by ', totalL:'total paid ', overpay:'interest ', debtL:'debt: ', noPayoff:'payment below interest',
  goal:'Goal', goalNameL:'Name', goalAmt:'Amount', goalHint:'a mark on the tank you are saving up to',
  ioSave:'⭳ Save to file', ioOpen:'⭱ Open file', ioSaved:'File saved',
  ioCopied:'Copied to clipboard — paste into a text file', ioBad:'Could not read the file',
  ioLoaded:'Data loaded', ioCancel:'Cancelled', ioOff:'Saving files is unavailable here',
  cbUse:'take from central bank data', cbAsOf:'figures as of 2026-11-23', cbOwn:'custom value', negAt:'⚠ deficit at ', negStop:'⚠ Balance went negative', paidBack:'paid back ', profit:'profit ', grown:'GROWN', sPassive:'Passive income', sRecoup:'Project returns',
  gReached:'Goal reached: ', gProgress:'Goal: ', gNever:'not reached within this horizon', gOf:' of ', gWhen:'reached at',
  nInc:'New income', nGig:'Side gig', nExp:'Expense', nProj:'New project', nCost:'Cost', dGoal:'Safety net',
  dSalary:'Salary', dDeposit:'Deposit', dHousing:'Housing', dFood:'Food and the rest', dHouse:'House',
  dDown:'Down payment', dPay:'Payment', dRental:'Flat to rent out', dBuy:'Purchase', dUpkeep:'Upkeep'}
};
const CB = [
  {k:'ca',  v:3.1,  uk:'Канада — поточна',  en:'Canada — current',  src:'Statistics Canada', when:{uk:'жовтень 2026', en:'October 2026'}},
  {k:'cat', v:2.0,  uk:'Канада — ціль',     en:'Canada — target',   src:'Bank of Canada'},
  {k:'us',  v:3.7,  uk:'США — поточна',     en:'USA — current',     src:'US BLS', when:{uk:'вересень 2026', en:'September 2026'}},
  {k:'ust', v:2.0,  uk:'США — ціль',        en:'USA — target',      src:'Federal Reserve'},
  {k:'ua',  v:11.0, uk:'Україна — поточна', en:'Ukraine — current', src:'Держстат', when:{uk:'жовтень 2026', en:'October 2026'}},
  {k:'uat', v:5.0,  uk:'Україна — ціль',    en:'Ukraine — target',  src:'НБУ'}
];
const cbOf = k => CB.find(c=>c.k===k);
const T = (k,...a) => { const v = (L[LANG]||L.uk)[k] ?? L.uk[k] ?? k; return typeof v==='function' ? v(...a) : v; };

/* налаштування (шестерня біля мов) */
const SETKEY = 'river-settings';
let SET = {numDates:false};
try{ const o = JSON.parse(VS.getItem(SETKEY)||'null'); if(o && typeof o==='object') SET = {...SET, ...o}; }catch(e){}
function setSave(){ try{ VS.setItem(SETKEY, JSON.stringify(SET)); }catch(e){} }
// календар моделі: місяць m (1…) → рік і місяць від дати початку
const NOW = new Date();
function calOf(m){ const i = (+S.startY||NOW.getFullYear())*12 + ((+S.startM||NOW.getMonth()+1)-1) + Math.max(0,m-1); return {y:Math.floor(i/12), mo:i%12+1}; }
function calLbl(m){ const c = calOf(m);
  return SET.numDates ? String(c.mo).padStart(2,'0')+'.'+c.y
    : new Date(c.y, c.mo-1, 1).toLocaleDateString(LANG==='en'?'en-CA':'uk-UA', {month:'short', year:'numeric'}); }

/* ---------- дані ---------- */
function demo(){
  return {years:3, startY:NOW.getFullYear(), startM:NOW.getMonth()+1, start:12000, m:0, inflation:5, lang:LANG, goal:{amt:50000, name:T('dGoal')},
    incomes:[
      {name:T('dSalary'),type:'active',amt:5000,cap:0,rate:0,reinvest:false,idx:true},
      {name:T('dDeposit'),type:'deposit',amt:0,cap:20000,rate:12,reinvest:false}
    ],
    onceIncomes:[{name:T('nGig'),m:4,amt:600}],
    fixed:[{name:T('dHousing'),amt:2200},{name:T('dFood'),amt:1000}],
    projects:[
      {name:T('dHouse'),target:0,rate:0,infl:false,ret:0,retFrom:1,costs:[{name:T('dDown'),type:'once',m:1,amt:6000},{name:T('dPay'),type:'loan',m:1,amt:60000,rate:7,term:240}]},
      {name:T('dRental'),target:0,rate:0,infl:true,ret:650,retFrom:8,costs:[{name:T('dBuy'),type:'once',m:3,amt:9000},{name:T('dUpkeep'),type:'monthly',m:1,to:0,amt:120}]}
    ], pristine:true};
}
function migrate(o){
  const M = 36;
  return {years:3, start:o.start||0, m:0,
    incomes:(o.incomes||[]).map(s=>({name:s.name,type:'active',amt:+s.amt||0,cap:0,rate:0,reinvest:false})),
    onceIncomes:o.onceIncomes||[], fixed:o.fixed||[],
    projects:(o.projects||[]).map(p=>{
      const costs=[];
      if(+p.rec>0) costs.push({name:T('nCost'),type:'monthly',m:1,to:0,amt:+p.rec});
      (p.once||[]).forEach(x=>{
        const lo=+x.m||1, hi=+(x.to||x.m)||lo, len=Math.abs(hi-lo)+1;
        if(len>1) costs.push({name:T('nCost'),type:'monthly',m:Math.min(lo,hi),to:Math.max(lo,hi),amt:(+x.amt||0)/len});
        else costs.push({name:T('nCost'),type:'once',m:lo,amt:+x.amt||0});
      });
      return {name:p.name,target:+p.target||0,rate:0,costs};
    })};
}
function load(){
  try{ const j = VS.getItem(KEY); if(j) return JSON.parse(j); }catch(e){}
  try{ const o = VS.getItem(OLD); if(o) return migrate(JSON.parse(o)); }catch(e){}
  return null;
}
function save(){ try{ VS.setItem(KEY, JSON.stringify(S)); }catch(e){} try{ refreshRu(); }catch(e){} }
let S;
{ const got = load(); LANG = (got && got.lang) || 'uk'; S = got || demo(); S.lang = LANG; }
function normalize(o){
  if(!o || typeof o!=='object') o = demo();
  o.years = clamp(+o.years||3, 1, 50);
  o.startY = clamp(Math.round(+o.startY||NOW.getFullYear()), 1950, 2100);
  o.startM = clamp(Math.round(+o.startM||NOW.getMonth()+1), 1, 12);
  o.inflation = clamp(+o.inflation||0, 0, 50);
  if(o.inflSrc && !cbOf(o.inflSrc)) o.inflSrc = '';
  if(o.inflSrc) o.inflation = cbOf(o.inflSrc).v;
  o.start = +o.start||0;
  o.m = Math.max(0, Math.round(+o.m||0));
  ['incomes','onceIncomes','fixed','projects'].forEach(k=>{ if(!Array.isArray(o[k])) o[k]=[]; });
  o.incomes.forEach(x=>{ x.name=String(x.name||''); x.amt=+x.amt||0; x.cap=+x.cap||0; x.rate=+x.rate||0;
    x.from=Math.max(1,Math.round(+x.from||1)); x.to=Math.max(0,Math.round(+x.to||0));
    if(!['active','passive','deposit'].includes(x.type)) x.type='active'; });
  o.onceIncomes.forEach(x=>{ x.name=String(x.name||''); x.amt=+x.amt||0; x.m=Math.max(1,Math.round(+x.m||1)); });
  o.fixed.forEach(x=>{ x.name=String(x.name||''); x.amt=+x.amt||0; });
  o.projects.forEach(p=>{
    p.name=String(p.name||''); p.target=0; p.ret=+p.ret||0; p.retFrom=Math.max(1,Math.round(+p.retFrom||1));
    if(!Array.isArray(p.costs)) p.costs=[];
    p.costs.forEach(c=>{ c.name=String(c.name||''); c.amt=+c.amt||0; c.m=Math.max(1,Math.round(+c.m||1));
      c.to=Math.max(0,Math.round(+c.to||0)); c.rate=+c.rate||0; c.term=Math.max(1,Math.round(+c.term||1));
      if(!['once','monthly','yearly','loan'].includes(c.type)) c.type='monthly'; });
  });
  if(!o.goal || typeof o.goal!=='object') o.goal = {amt:0, name:''};
  o.goal.amt = +o.goal.amt||0; o.goal.name = String(o.goal.name||'');
  o.m = Math.min(o.m, o.years*12);
  return o;
}
S = normalize(S);

const months = () => S.years*12;
const isPassive = s => s.type === 'passive' || s.type === 'deposit';

/* ---------- симуляція ---------- */
let SIM = null, dirty = true;
function simulate(){
  const M = months(), np = S.projects.length;
  const infl = (+S.inflation||0)/1200;
  const caps = S.incomes.map(s => s.type==='deposit' ? (+s.cap||0) : 0);
  const spent = new Array(np).fill(0), inter = new Array(np).fill(0), earned = new Array(np).fill(0);
  const debts = S.projects.map(p => p.costs.map(()=>0));
  const debtOf = j => debts[j].reduce((a,b)=>a+b,0);
  let bal = +S.start||0, oi = 0, paid = 0;
  const snap = f => ({bal, caps:caps.slice(), spent:spent.slice(), inter:inter.slice(),
                      earned:earned.slice(), debt:S.projects.map((p,j)=>debtOf(j)), oi, paid, f, real: bal/f});
  const out = [snap(1)];
  for(let m=1;m<=M;m++){
    const f = Math.pow(1+infl, m);
    S.incomes.forEach((s,i)=>{
      if(s.type==='deposit'){
        const int = caps[i]*(+s.rate||0)/1200;
        if(s.reinvest) caps[i] += int; else bal += int;
      } else if(incOn(s, m)) bal += (+s.amt||0) * (s.idx ? f : 1);
    });
    S.onceIncomes.forEach(o=>{ if((+o.m||0)===m){ bal += +o.amt||0; oi += +o.amt||0; } });
    bal -= sum(S.fixed) * f;
    S.projects.forEach((p,j)=>{
      const pf = p.infl ? f : 1;
      let c = 0, int = 0;
      p.costs.forEach((o,k)=>{
        if(o.type==='loan'){
          const st0 = Math.max(1,+o.m||1), term = Math.max(1, Math.round(+o.term||1));
          if(m === st0) debts[j][k] = (+o.amt||0);
          if(m >= st0 && m < st0+term && debts[j][k] > 0.004){
            const ii = debts[j][k]*mRate(o.rate, o.ca);
            let pay = annuity(o.amt, o.rate, term, o.ca);
            if(pay > debts[j][k] + ii) pay = debts[j][k] + ii;
            debts[j][k] += ii - pay;
            c += pay; int += ii;
          }
        }
        else if(o.type==='once'){ if((+o.m||0)===m) c += (+o.amt||0)*pf; }
        else if(costHits(o, m, M)) c += (+o.amt||0)*pf;
      });
      spent[j] += c; inter[j] += int; paid += int; bal -= c;
      if(+p.ret>0 && m >= Math.max(1,+p.retFrom||1)){
        const r = (+p.ret)*pf; bal += r; earned[j] += r;
      }
    });
    out.push(snap(f));
  }
  const goalAmt = +(S.goal&&S.goal.amt)||0;
  const lakeMax = Math.max(1, goalAmt, ...out.map(x=>x.bal));
  const payback = S.projects.map((p,j)=>{
    for(let i=0;i<out.length;i++) if(out[i].spent[j] > 0.5 && out[i].earned[j] >= out[i].spent[j]) return i;
    return -1;
  });
  const negs = [];
  for(let i=1;i<out.length;i++) if(out[i].bal < 0 && out[i-1].bal >= 0) negs.push(i);
  let goalMonth = -1;
  if(goalAmt>0) for(let i=0;i<out.length;i++) if(out[i].bal>=goalAmt){ goalMonth=i; break; }
  const minBal = Math.min(0, ...out.map(x=>x.bal));
  const capMax = S.incomes.map((s,i)=>Math.max(1, ...out.map(x=>x.caps[i])));
  const spentMax = S.projects.map((p,j)=>(+p.target>0) ? +p.target : Math.max(1, ...out.map(x=>x.spent[j])));
  return {out, lakeMax, minBal, capMax, spentMax, M, goalAmt, goalMonth, payback, negs};
}
let fresh = true;
const sim = () => { if(dirty || !SIM){ SIM = simulate(); dirty = false; fresh = true; } return SIM; };
function mRate(ratePct, ca){
  const r = (+ratePct||0)/100;
  return r<=0 ? 0 : (ca ? Math.pow(1+r/2, 1/6)-1 : r/12);
}
function annuity(P, ratePct, n, ca){
  P = +P||0; const N = Math.max(1, Math.round(+n||1)), r = mRate(ratePct, ca);
  if(r <= 0) return P/N;
  const k = Math.pow(1+r, N);
  return P*r*k/(k-1);
}
// за відомим платежем: за скільки місяців погаситься кредит (600 = не погаситься)
function termFor(o){
  const P = +o.amt||0, A = +o.pay||0, r = mRate(o.rate, o.ca);
  if(P<=0) return 1;
  if(A<=0 || A <= P*r) return 600;
  if(r<=0) return Math.min(600, Math.ceil(P/A));
  return Math.min(600, Math.max(1, Math.ceil(-Math.log(1 - r*P/A) / Math.log(1+r))));
}
const loanStuck = o => (+o.pay||0) <= (+o.amt||0)*mRate(o.rate, o.ca);
function loanTotals(o){
  const term = Math.max(1, Math.round(+o.term||1)), pay = annuity(o.amt, o.rate, term, o.ca);
  return {pay, total: pay*term, over: pay*term - (+o.amt||0), term};
}
function inflAt(m){ return Math.pow(1+(+S.inflation||0)/1200, Math.max(0,m)); }
// щомісячна / щорічна: чи є платіж у місяці m (to=0 — безстрокова, до кінця горизонту)
function costHits(o, m, M){
  const lo = Math.max(1, +o.m||1), hi = (+o.to||0) > 0 ? +o.to : M;
  if(m < lo || m > hi) return false;
  return o.type==='yearly' ? (m-lo)%12===0 : true;
}
// кількість платежів (місяців для щомісячної)
function costLen(o, M){
  const lo = Math.max(1, +o.m||1), hi = (+o.to||0) > 0 ? +o.to : M;
  if(o.type==='yearly') return Math.max(1, Math.floor(Math.max(0, hi - lo)/12) + 1);
  return Math.max(1, hi - lo + 1);
}
const lenLabel = (o, M) => (+o.to||0)>0
  ? `${T('totalL2')} · ${costLen(o,M)} ${o.type==='yearly'?T('paysShort'):T('moShort')}`
  : `${T('totalL2')} ${T('horizonT')} · ${costLen(o,M)} ${o.type==='yearly'?T('paysShort'):T('moShort')}`;
function costTotal(o, M){
  if(o.type==='once') return +o.amt||0;
  if(o.type==='loan') return loanTotals(o).total;
  return (+o.amt||0) * costLen(o, M);
}
function monthlyCost(p, m, M){
  let c = 0, pf = p.infl ? inflAt(m) : 1;
  p.costs.forEach(o=>{
    if(o.type==='loan'){
      const st0=Math.max(1,+o.m||1), term=Math.max(1,Math.round(+o.term||1));
      if(m>=st0 && m<st0+term) c += annuity(o.amt, o.rate, term, o.ca);
    }
    else if(o.type!=='once'){ if(costHits(o, m, M)) c+=(+o.amt||0)*pf; }
  });
  return c;
}
function monthlyRet(p, m){
  if(!(+p.ret>0) || m < Math.max(1,+p.retFrom||1)) return 0;
  return (+p.ret) * (p.infl ? inflAt(m) : 1);
}
// дохід діє з місяця from до місяця to (0 = завжди)
function incOn(s, m){ const mm = Math.max(1, m), lo = Math.max(1, +s.from||1), hi = +s.to||0; return mm >= lo && (hi<=0 || mm <= hi); }
function accrual(s, i, m){
  if(s.type!=='deposit') return incOn(s, m) ? (+s.amt||0) * (s.idx ? inflAt(m) : 1) : 0;
  const o = sim().out, row = o[clamp(m-1,0,o.length-1)] || o[0];
  return ((row.caps||[])[i]||0)*(+s.rate||0)/1200;
}
function inflow(s, i, m){
  if(s.type==='deposit' && s.reinvest) return 0;
  return accrual(s, i, m);
}

/* ---------- панель ---------- */
const TYPES = () => ({active:T('tActive'), passive:T('tPassive'), deposit:T('tDeposit')});
function calcHtml(o){
  const lt = loanTotals(o);
  const bad = (+o.amt||0) > 0 && lt.pay >= (+o.amt||0)*.5;
  const end = Math.max(1,+o.m||1) + lt.term - 1;
  return `${T('payMo')}<b>${fmt(lt.pay)}</b>${T('mo')} · ${T('totalL')}<b>${fmt(lt.total)}</b> · ${T('overpay')}<b style="color:#f6cd62">${fmt(lt.over)}</b>`
    + `<div style="margin-top:3px">${T('payoff')}<b style="color:#7fe0ae">${label(end)}</b></div>`
    + (bad ? `<div style="color:#ff9d9d;margin-top:3px">${T('loanWarn')}</div>` : '');
}
function syncCost(i, j, changed){
  const p0 = S.projects[i]; if(!p0) return;
  const M2 = months();
  const pt0 = document.getElementById('ptot-'+i);
  if(pt0) pt0.innerHTML = T('projTotal')+'<b>'+fmt(p0.costs.reduce((a2,c)=>a2+costTotal(c,M2),0))+'</b>';
  const o = p0.costs[j]; if(!o || (o.type!=='monthly' && o.type!=='yearly')) return;
  const len = costLen(o, M2);
  const ae = document.getElementById('amt-'+i+'-'+j), te = document.getElementById('tot-'+i+'-'+j);
  if(changed==='total'){ if(ae) ae.value = Math.round((+o.amt||0)*100)/100; }
  else if(te) te.value = Math.round((+o.amt||0)*len);
  if(te && (changed==='m' || changed==='to')){
    const lb = te.parentNode && te.parentNode.querySelector('span');
    if(lb) lb.textContent = lenLabel(o, M2);
  }
}
function updateCalc(i,j){
  const p0 = S.projects[i], o = p0 && p0.costs[j], el = document.getElementById('calc-'+i+'-'+j);
  if(o && el && o.type==='loan') el.innerHTML = calcHtml(o);
}
function renderPanel(){
  const M = months();
  const incomes = S.incomes.map((s,i)=>`<div class="card">
    <div class="row" style="grid-template-columns:1fr ${s.type!=='deposit'?'26px ':''}26px">
      <input type="text" value="${esc(s.name)}" data-k="inc" data-i="${i}" data-f="name">
      ${s.type!=='deposit' ? srcBtn('inc:'+i) : ''}
      <button class="x" data-act="del" data-k="inc" data-i="${i}">✕</button></div>
    ${s.type!=='deposit' ? srcExtra(s, 'inc:'+i, 'in') : ''}
    <div class="lbl">${T('type')}</div>
    <select data-k="inc" data-i="${i}" data-f="type">
      ${Object.entries(TYPES()).map(([v,l])=>`<option value="${v}"${s.type===v?' selected':''}>${l}</option>`).join('')}
    </select>
    ${s.type!=='deposit' ? `<label class="chk"><input type="checkbox" data-k="inc" data-i="${i}" data-f="idx"${s.idx?' checked':''}>${T('indexed')}</label>` : ''}
    ${s.type==='deposit' ? `
      <div class="two"><div><div class="lbl">${T('capital')}</div>
        <input type="number" min="0" value="${s.cap}" data-k="inc" data-i="${i}" data-f="cap"></div>
      <div><div class="lbl">${T('ratePa')}</div>
        <input type="number" min="0" step="0.1" value="${s.rate}" data-k="inc" data-i="${i}" data-f="rate"></div></div>
      <label class="chk"><input type="checkbox" data-k="inc" data-i="${i}" data-f="reinvest"${s.reinvest?' checked':''}>${T('compound')}</label>`
    : `<div class="lbl">${T('amountMo')}</div>
       <input type="number" min="0" value="${s.amt}" data-k="inc" data-i="${i}" data-f="amt">
       <div class="crow2" style="grid-template-columns:1fr 1fr;margin-top:6px">
         <label class="f"><span>${T('incFrom')}</span><input type="number" min="1" max="${M}" value="${s.from||1}" data-k="inc" data-i="${i}" data-f="from"></label>
         ${(+s.to||0)>0
           ? `<label class="f"><span>${T('incTo')}</span><input type="number" min="1" max="${M}" value="${s.to}" data-k="inc" data-i="${i}" data-f="to"></label>`
           : `<label class="f"><span>${T('incTo')}</span><div class="infv">${T('foreverV')}</div></label>`}
       </div>
       <label class="chk" style="margin-top:6px"><input type="checkbox" data-k="inc" data-i="${i}" data-f="ends"${(+s.to||0)>0?' checked':''}>${T('incEnds')}</label>
       ${(+s.to||0)>0 ? `<div class="hint" id="incEnd-${i}">${T('incEndH')}<b style="color:#f6cd62">${label(+s.to)}</b>${(+s.to)>M?' · '+T('incBeyond'):''}</div>` : ''}`}
  </div>`).join('');

  const oiRows = S.onceIncomes.map((x,i)=>`<div class="row oi">
    <input type="text" value="${esc(x.name)}" data-k="oi" data-i="${i}" data-f="name">
    <input type="number" min="1" max="${M}" value="${x.m}" data-k="oi" data-i="${i}" data-f="m" title="${T('month')}">
    <input type="number" min="0" value="${x.amt}" data-k="oi" data-i="${i}" data-f="amt" title="${T('amount')}">
    <button class="x" data-act="deloi" data-i="${i}">✕</button></div>`).join('');

  const fixRows = S.fixed.map((x,i)=>`<div class="row fx">
    <input type="text" value="${esc(x.name)}" data-k="fix" data-i="${i}" data-f="name">
    <input type="number" min="0" value="${x.amt}" data-k="fix" data-i="${i}" data-f="amt">
    ${srcBtn('fix:'+i)}
    <button class="x" data-act="del" data-k="fix" data-i="${i}">✕</button></div>${srcExtra(x, 'fix:'+i, 'out')}`).join('');

  const cost = (pi,j,o)=>`<div class="cost">
    <div class="crow${o.type!=='once'?' lk':''}">
      <select data-k="cost" data-i="${pi}" data-j="${j}" data-f="type">
        <option value="once"${o.type==='once'?' selected':''}>${T('once')}</option>
        <option value="monthly"${o.type==='monthly'||!o.type?' selected':''}>${T('monthly')}</option>
        <option value="yearly"${o.type==='yearly'?' selected':''}>${T('yearly')}</option>
        <option value="loan"${o.type==='loan'?' selected':''}>${T('loan')}</option>
      </select>
      <input type="text" value="${esc(o.name||'')}" placeholder="${T('name')}" data-k="cost" data-i="${pi}" data-j="${j}" data-f="name">
      ${o.type!=='once' ? srcBtn('cost:'+pi+':'+j) : ''}
      <button class="x" data-act="delcost" data-i="${pi}" data-j="${j}">✕</button>
    </div>
    ${o.type!=='once' ? srcExtra(o, 'cost:'+pi+':'+j, 'out', true) : ''}
    ${o.type==='loan' ? (()=>{ const lt = loanTotals(o); return `
      <div class="crow2" style="grid-template-columns:1fr 1fr">
        <label class="f"><span>${T('principal')}</span><input type="number" min="0" value="${o.amt}" data-k="cost" data-i="${pi}" data-j="${j}" data-f="amt"></label>
        <label class="f"><span>${T('ratePa')}</span><input type="number" min="0" step="0.05" value="${o.rate||0}" data-k="cost" data-i="${pi}" data-j="${j}" data-f="rate"></label>
      </div>
      <div class="crow2" style="grid-template-columns:1fr 1fr">
        <label class="f"><span>${T('term')}</span><input type="number" min="1" max="600" value="${o.term||1}" data-k="cost" data-i="${pi}" data-j="${j}" data-f="term"></label>
        <label class="f"><span>${T('fromM')}</span><input type="number" min="1" max="${M}" value="${o.m}" data-k="cost" data-i="${pi}" data-j="${j}" data-f="m"></label>
      </div>
      <label class="chk" style="margin-top:6px"><input type="checkbox" data-k="cost" data-i="${pi}" data-j="${j}" data-f="ca"${o.ca?' checked':''}>${T('caComp')}</label>
      <div class="calc" id="calc-${pi}-${j}">${calcHtml(o)}</div>`; })()
    : o.type==='once'
      ? `<div class="crow2" style="grid-template-columns:1fr 1fr">
          <label class="f"><span>${T('month')}</span><input type="number" min="1" max="${M}" value="${o.m}" data-k="cost" data-i="${pi}" data-j="${j}" data-f="m"></label>
          <label class="f"><span>${T('amount')}</span><input type="number" min="0" value="${o.amt}" data-k="cost" data-i="${pi}" data-j="${j}" data-f="amt"></label>
        </div>`
      : (()=>{ const yr = o.type==='yearly', inf = !((+o.to||0)>0); return `<div class="crow2" style="grid-template-columns:1fr 1fr">
          <label class="f"><span>${yr?T('firstMo'):T('fromMo')}</span><input type="number" min="1" max="${M}" value="${o.m}" data-k="cost" data-i="${pi}" data-j="${j}" data-f="m"></label>
          ${inf
            ? `<label class="f"><span>${T('toMo')}</span><div class="infv">${T('foreverV')}</div></label>`
            : `<label class="f"><span>${T('toMo')}</span><input type="number" min="1" max="${M}" value="${o.to}" data-k="cost" data-i="${pi}" data-j="${j}" data-f="to"></label>`}
        </div>
        <div class="crow2" style="grid-template-columns:1fr 1fr">
          <label class="f"><span>${T('amount')}${yr?T('perYr'):T('perMo')}</span><input type="number" min="0" id="amt-${pi}-${j}" value="${Math.round((+o.amt||0)*100)/100}" data-k="cost" data-i="${pi}" data-j="${j}" data-f="amt"></label>
          <label class="f"><span>${lenLabel(o,M)}</span><input type="number" min="0" id="tot-${pi}-${j}" value="${Math.round(costTotal(o,M))}" data-k="cost" data-i="${pi}" data-j="${j}" data-f="total"></label>
        </div>
        <label class="chk" style="margin-top:6px"><input type="checkbox" data-k="cost" data-i="${pi}" data-j="${j}" data-f="forever"${inf?' checked':''}>${T('forever')}</label>`; })()}</div>`;

  const projs = S.projects.map((p,i)=>`<div class="card">
    <div class="row" style="grid-template-columns:1fr 26px">
      <input type="text" value="${esc(p.name)}" data-k="proj" data-i="${i}" data-f="name">
      <button class="x" data-act="delproj" data-i="${i}">✕</button></div>
    <div class="lbl">${T('costs')}</div>
    ${p.costs.map((o,j)=>cost(i,j,o)).join('')}
    <button class="add" data-act="addcost" data-i="${i}">${T('addCost')}</button>
    <div class="calc" id="ptot-${i}">${T('projTotal')}<b>${fmt(p.costs.reduce((a2,o)=>a2+costTotal(o,M),0))}</b></div>
    <div class="two" style="margin-top:8px">
      <div><div class="lbl">${T('projInc')}</div>
        <input type="number" min="0" value="${p.ret||0}" data-k="proj" data-i="${i}" data-f="ret"></div>
      <div><div class="lbl">${T('fromMonth')}</div>
        <input type="number" min="1" max="${M}" value="${p.retFrom||1}" data-k="proj" data-i="${i}" data-f="retFrom"></div>
    </div>
    <label class="chk"><input type="checkbox" data-k="proj" data-i="${i}" data-f="infl"${p.infl?' checked':''}>${T('projInfl')}</label>
  </div>`).join('');

  $('#panel').innerHTML = `
    <h1>💧 ${T('app')}</h1>
    <div class="sub">${T('sub')}</div>
    <div class="lbl">${T('startAt')}</div>
    <div class="per2">
      <select data-k="startM" aria-label="${T('startMo')}">${Array.from({length:12},(_,k)=>`<option value="${k+1}"${(+S.startM)===k+1?' selected':''}>${SET.numDates ? String(k+1).padStart(2,'0') : new Date(2000,k,1).toLocaleDateString(LANG==='en'?'en-CA':'uk-UA',{month:'long'})}</option>`).join('')}</select>
      <input type="number" min="1950" max="2100" value="${S.startY}" data-k="startY" aria-label="${T('startYr')}">
    </div>
    <div class="lbl" style="margin-top:8px">${T('howLong')}</div>
    <div class="per">
      <input type="number" min="1" max="50" value="${S.years}" data-k="years">
      <input type="range" min="1" max="50" value="${S.years}" data-k="years">
    </div>
    <div class="hint" id="hintYears" style="margin-top:6px">${T('horizon',S.years,M,calLbl(1),calLbl(M))}</div>
    <div class="per" style="margin-top:8px">
      <input type="number" min="0" max="50" step="0.5" value="${S.inflation}" data-k="inflation"${S.inflSrc?' readonly style="opacity:.65"':''}>
      <input type="range" min="0" max="30" step="0.5" value="${Math.min(30,S.inflation)}" data-k="inflation"${S.inflSrc?' disabled':''}>
    </div>
    <label class="chk"><input type="checkbox" data-k="inflSrc" data-f="on"${S.inflSrc?' checked':''}>${T('cbUse')}</label>
    ${S.inflSrc?`<select style="margin-top:6px" data-k="inflSrc" data-f="pick">
      ${CB.map(c=>`<option value="${c.k}"${S.inflSrc===c.k?' selected':''}>${c[LANG]||c.uk} — ${c.v}%</option>`).join('')}
    </select>
    <div class="hint" style="margin-top:6px">${cbOf(S.inflSrc).src}${cbOf(S.inflSrc).when?' · '+cbOf(S.inflSrc).when[LANG]:''} · ${T('cbAsOf')}</div>`:''}
    <div class="hint" id="hintInfl" style="margin-top:6px">${T('inflHint',S.inflation)}</div>
    <h2><i style="background:#3aa0e8"></i>${T('startBal')}</h2>
    <input type="number" value="${S.start}" data-k="start">
    <h2><i style="background:#ffd166"></i>${T('goal')}</h2>
    <div class="hint">${T('goalHint')}</div>
    <div class="two">
      <div><div class="lbl">${T('goalNameL')}</div>
        <input type="text" value="${esc(S.goal.name||'')}" data-k="goal" data-f="name"></div>
      <div><div class="lbl">${T('goalAmt')}</div>
        <input type="number" min="0" value="${S.goal.amt||0}" data-k="goal" data-f="amt"></div>
    </div>
    <h2><i style="background:#4cc38a"></i>${T('incomes')}</h2>
    <div class="hint">${T('incHint')}</div>
    ${incomes}<button class="add" data-act="addinc">${T('addInc')}</button>
    <h2><i style="background:#9fd8ff"></i>${T('onceInc')}</h2>
    <div class="hint">${T('onceHint')}</div>
    ${oiRows}<button class="add" data-act="addoi">${T('addOnce')}</button>
    <h2><i style="background:#ef6b6b"></i>${T('fixedExp')}</h2>
    ${fixRows}<button class="add" data-act="addfix">${T('addFixed')}</button>
    <h2><i style="background:#f2b84b"></i>${T('projects')}</h2>
    <div class="hint">${T('projHint')}</div>
    ${projs}<button class="add" data-act="addproj">${T('addProj')}</button>
    <div class="two io" style="margin-top:14px">
      <button data-act="export">${T('ioSave')}</button>
      <button data-act="import">${T('ioOpen')}</button>
    </div>
    <div class="hint" id="iomsg" style="margin-top:6px;min-height:14px"></div>
    <div style="margin:10px 0 4px"><button data-act="reset">${T('reset')}</button></div>`;
}
/* ---------- суми з категорій виписок ---------- */
let SRC_OPEN = null;
function srcObj(key){ const p = String(key).split(':');
  if(p[0]==='fix') return S.fixed[+p[1]];
  if(p[0]==='inc') return S.incomes[+p[1]];
  if(p[0]==='cost') return (S.projects[+p[1]]||{costs:[]}).costs[+p[2]];
  return null; }
function catAvgs(){
  if(typeof SD==='undefined' || !SD) return null;
  const o = {};
  SD.tx.forEach(t=>{ const w = SD.wt(t); if(!w) return;
    const r = o[t.cat] || (o[t.cat] = {out:0, in:0, yr:0});
    if(t.k==='out') r.out -= t.amt*w; else if(t.k==='in') r.in += t.amt*w; });
  // для щорічних: сума за 12 місяців (а не середнє за неповний рік × 12)
  Object.keys(o).forEach(c=>{ o[c].yr = o[c].out*12; });
  return o;
}
const srcBtn = key => `<button class="x srcb${SRC_OPEN===key?' on':''}" data-act="src" data-key="${key}" title="${ST('srcT')}" aria-label="${ST('srcT')}">📊</button>`;
function srcUses(c){
  let n = 0;
  S.fixed.forEach(o=>{ if(o.src===c) n++; });
  S.projects.forEach(p=>p.costs.forEach(o=>{ if(o.src===c && o.type!=='once') n++; }));
  return n;
}
function srcExtra(obj, key, kind, top){
  let h = '';
  if(obj && obj.src && kind==='out' && srcUses(obj.src)>1) h += `<div class="linked" style="color:#ffb4b4${top?';margin:6px 0 0':''}"><span>⚠ ${ST('dupSrc')}${top && S.fixed.some(f=>f.src===obj.src) ? `<br><button class="lnkb" data-act="dropFix" data-c="${obj.src}">✕ ${ST('dropFix')}</button>` : ''}</span></div>`;
  if(SRC_OPEN===key){
    const av = catAvgs();
    if(!av) h += `<div class="hint"${top?' style="margin-top:6px"':''}>${ST('loading')}</div>`;
    else {
      const yr = obj && obj.type==='yearly', kk = yr ? 'yr' : kind;
      const list = Object.keys(av).filter(c=>av[c][kk]>=1).sort((a,b)=>av[b][kk]-av[a][kk]);
      h += `<select class="srcpick" data-src="${key}" data-kind="${kind}"${top?' style="margin-top:6px"':''}><option value="">${ST('pickSrc')}</option>${list.map(c=>`<option value="${c}"${obj&&obj.src===c?' selected':''}>${esc(catName(c))} — ${money(Math.round(av[c][kk]))}${yr?T('perYr'):T('mo')}</option>`).join('')}</select>`;
    }
  }
  if(obj && obj.src && obj.type==='loan' && !obj.byStmt){
    // за договором: сума, % і термін — твої; виписки лише для звірки
    const st = +obj.pay||0, ct = loanTotals(obj).pay, df = ct - st, ok = Math.abs(df) <= Math.max(5, st*.03);
    h += `<div class="linked"${top?' style="margin:6px 0 0"':''}><span>🔗 ${esc(catName(obj.src))} · ${ST('loanCon')}<br>
      ${ST('loanSt')}: <b>${money(Math.round(st))}</b>${T('mo')} · ${ST('loanCt')}: <b>${money(Math.round(ct))}</b>${T('mo')}
      ${ok ? `<span style="color:#7fe0ae">✓ ${ST('loanOk')}</span>` : `<span style="color:#f6cd62">⚠ ${ST('loanDiff', (df>0?'+':'−')+money(Math.round(Math.abs(df))))}</span>`}<br>
      <button class="lnkb" data-act="byStmt" data-key="${key}">${ST('toStmt')}</button></span>
      <button class="x" data-act="unlink" data-key="${key}" title="${ST('unlinkT')}" aria-label="${ST('unlinkT')}">✕</button></div>`;
  }
  else if(obj && obj.src && obj.type==='loan') h += `<div class="linked"${top?' style="margin:6px 0 0"':''}><span>🔗 ${ST('loanSrc')}: ${esc(catName(obj.src))} — <b>${money(+obj.pay||0)}</b>${T('mo')}${SD?' · '+ST('avgN', SD.nAvg):''}<br>${loanStuck(obj) ? `<span style="color:#ff9d9d">${T('noPayoff')}</span>` : ST('loanTermH')}<br><button class="lnkb" data-act="byCon" data-key="${key}">${ST('toCon')}</button></span><button class="x" data-act="unlink" data-key="${key}" title="${ST('unlinkT')}" aria-label="${ST('unlinkT')}">✕</button></div>`;
  else if(obj && obj.src) h += `<div class="linked"${top?' style="margin:6px 0 0"':''}>🔗 ${ST('fromSt')}: ${esc(catName(obj.src))}${SD?' · '+(obj.type==='yearly'?ST('yrSum'):ST('avgN', SD.nAvg)):''}<button class="x" data-act="unlink" data-key="${key}" title="${ST('unlinkT')}" aria-label="${ST('unlinkT')}">✕</button></div>`;
  return h;
}
// оновити суми прив'язаних рядків після завантаження виписок або зміни категорій
function syncLinked(){
  const av = catAvgs(); if(!av) return;
  let ch = false;
  const upd = (o, kind) => { if(!o || !o.src) return;
    if(!catOk(o.src)){ delete o.src; ch = true; return; }
    const v = Math.round(((av[o.src]||{})[o.type==='yearly' ? 'yr' : kind]) || 0);
    if(o.amt!==v){ o.amt = v; ch = true; } };
  S.fixed.forEach(o=>upd(o,'out'));
  S.incomes.forEach(o=>{ if(o.type!=='deposit') upd(o,'in'); });
  S.projects.forEach(p=>p.costs.forEach(o=>{
    if(o.type==='monthly'||o.type==='yearly'||!o.type) upd(o,'out');
    else if(o.type==='loan' && o.src){
      if(!catOk(o.src)){ delete o.src; ch = true; return; }
      const v = Math.round(((av[o.src]||{}).out) || 0), n = o.byStmt ? termFor({...o, pay:v}) : o.term;
      if(o.pay!==v || o.term!==n){ o.pay = v; o.term = n; ch = true; }
    } }));
  if(!ch) return;
  dirty = true; save();
  const ae = document.activeElement;
  if(!(ae && $('#panel').contains(ae) && ae.tagName==='INPUT')) renderPanel();
}
function setVal(d, el){
  if(d.f==='amt' || d.f==='total'){ const o = d.k==='fix' ? S.fixed[d.i] : d.k==='inc' ? S.incomes[d.i] : d.k==='cost' ? S.projects[d.i].costs[d.j] : null; if(o && o.src && o.type!=='loan') delete o.src; }
  if(d.k==='cost' && (d.f==='term' || d.f==='type')){ const o = S.projects[d.i].costs[d.j];
    if(o && o.src){ if(d.f==='term' && o.type==='loan') o.byStmt = false; else delete o.src; } }
  const str = d.f==='name' || d.f==='type' || el.tagName==='SELECT';
  const v = str ? el.value : (el.type==='checkbox' ? el.checked : (Number(el.value)||0));
  if(d.k==='years'){ S.years = clamp(Number(el.value)||1,1,50); slider.max = months(); if(S.m>months()) setMonth(months(),false); }
  else if(d.k==='inflation'){ S.inflation = clamp(Number(el.value)||0,0,50); S.inflSrc=''; }
  else if(d.k==='inflSrc'){
    if(d.f==='on') S.inflSrc = el.checked ? 'ca' : '';
    else S.inflSrc = el.value;
    if(S.inflSrc) S.inflation = cbOf(S.inflSrc).v;
  }
  else if(d.k==='startY' || d.k==='startM'){
    const n = Math.round(Number(el.value)||0);
    if(d.k==='startY' && (n<1950 || n>2100)) return;   // поки рік вводиться не до кінця
    S[d.k] = d.k==='startM' ? clamp(n,1,12) : n;
    $('#mon').textContent = label(S.m);
    const hy = document.getElementById('hintYears'); if(hy) hy.textContent = T('horizon', S.years, months(), calLbl(1), calLbl(months()));
  }
  else if(d.k==='start') S.start = v;
  else if(d.k==='goal') S.goal[d.f] = v;
  else if(d.k==='inc'){
    const s0 = S.incomes[d.i];
    if(d.f==='ends') s0.to = v ? months() : 0;
    else s0[d.f] = v;
    if(d.f==='to' || d.f==='from'){ const h = document.getElementById('incEnd-'+d.i);
      if(h && (+s0.to||0)>0) h.innerHTML = T('incEndH')+'<b style="color:#f6cd62">'+label(+s0.to)+'</b>'+((+s0.to)>months()?' · '+T('incBeyond'):''); }
  }
  else if(d.k==='fix') S.fixed[d.i][d.f] = v;
  else if(d.k==='oi') S.onceIncomes[d.i][d.f] = v;
  else if(d.k==='proj') S.projects[d.i][d.f] = v;
  else if(d.k==='cost'){
    const i2 = +d.i, j2 = +d.j, o = S.projects[i2].costs[j2], M2 = months();
    if(d.f==='total'){ o.amt = (+v||0) / costLen(o, M2); }
    else if(d.f==='forever'){ o.to = v ? 0 : M2; }
    else o[d.f] = v;
    if(d.f==='type' && v==='loan'){ if(!(+o.rate>0)) o.rate = 5; if(!(+o.term>1)) o.term = 240; }
    if(o.type==='loan' && o.src && o.byStmt && (d.f==='amt' || d.f==='rate' || d.f==='ca')){
      o.term = termFor(o);
      const te = document.querySelector(`[data-k="cost"][data-i="${i2}"][data-j="${j2}"][data-f="term"]`); if(te) te.value = o.term;
    }
    syncCost(i2, j2, d.f);
    updateCalc(i2, j2);
  }
  S.pristine = false; dirty = true; save();
}
$('#panel').addEventListener('input', e=>{
  const d = e.target.dataset; if(!d.k) return;
  setVal(d, e.target);
  if(d.k==='years' || d.k==='inflation'){
    const val = d.k==='years' ? S.years : S.inflation;
    document.querySelectorAll('[data-k="'+d.k+'"]').forEach(x=>{
      if(x!==e.target) x.value = (x.type==='range' && d.k==='inflation') ? Math.min(30,val) : val;
    });
    const hy=document.getElementById('hintYears'), hi=document.getElementById('hintInfl');
    if(hy) hy.textContent = T('horizon', S.years, months(), calLbl(1), calLbl(months()));
    if(hi) hi.textContent = T('inflHint', S.inflation);
  }
});
$('#panel').addEventListener('change', e=>{
  const d = e.target.dataset;
  if(d.src){
    const o = srcObj(d.src), c = e.target.value, av = catAvgs();
    if(o && c && av){
      const v = Math.round((av[c]||{})[d.kind]||0);
      if(o.type==='loan'){ o.src = c; o.pay = v; if(o.byStmt) o.term = termFor(o); }
      else { o.src = c; o.name = catName(c); o.amt = o.type==='yearly' ? Math.round((av[c]||{}).yr||0) : v; }
    }
    SRC_OPEN = null; S.pristine = false; dirty = true; save(); renderPanel(); return;
  }
  if(!d.k) return;
  if(e.target.tagName==='SELECT' || e.target.type==='checkbox'){ setVal(d,e.target); renderPanel(); }
});
$('#panel').addEventListener('click', e=>{
  const b = e.target.closest('button'); if(!b || !b.dataset.act) return;
  const d = b.dataset, a = d.act, M = months();
  if(a==='src'){ SRC_OPEN = SRC_OPEN===d.key ? null : d.key; if(SRC_OPEN) loadStmt(); renderPanel(); const s = document.querySelector('.srcpick'); if(s){ s.focus(); try{ s.showPicker(); }catch(err){} } return; }
  if(a==='unlink'){ const o = srcObj(d.key); if(o){ delete o.src; delete o.byStmt; } save(); renderPanel(); return; }
  if(a==='dropFix'){ S.fixed = S.fixed.filter(f=>f.src!==d.c); S.pristine = false; dirty = true; save(); renderPanel(); return; }
  if(a==='byStmt' || a==='byCon'){ const o = srcObj(d.key); if(o){ o.byStmt = a==='byStmt'; if(o.byStmt) o.term = termFor(o); }
    S.pristine = false; dirty = true; save(); renderPanel(); return; }
  if(a==='addinc') S.incomes.push({name:T('nInc'),type:'active',amt:500,cap:0,rate:0,reinvest:false,idx:true});
  if(a==='addoi') S.onceIncomes.push({name:T('nGig'),m:clamp(S.m||1,1,M),amt:300});
  if(a==='addfix') S.fixed.push({name:T('nExp'),amt:200});
  if(a==='addproj') S.projects.push({name:T('nProj'),target:0,rate:0,infl:false,ret:0,retFrom:1,costs:[{name:'Витрата',type:'monthly',m:1,to:0,amt:200}]});
  if(a==='addcost') S.projects[d.i].costs.push({name:T('nCost'),type:'monthly',m:1,to:0,amt:200,rate:0,term:240});
  if(a==='del') (d.k==='inc'?S.incomes:S.fixed).splice(d.i,1);
  if(a==='deloi') S.onceIncomes.splice(d.i,1);
  if(a==='delproj') S.projects.splice(d.i,1);
  if(a==='delcost') S.projects[d.i].costs.splice(d.j,1);
  if(a==='export'){ exportFile(); return; }
  if(a==='import'){ const f=$('#iofile'); if(f){ f.value=''; f.click(); } return; }
  if(a==='reset'){ S = demo(); S.lang = LANG; slider.max = months(); setMonth(0,false); }
  else S.pristine = false;
  dirty = true; save(); renderPanel();
});

/* ---------- збереження у файл ---------- */
function ioMsg(txt){
  const el = document.getElementById('iomsg'); if(!el) return;
  el.textContent = txt;
  clearTimeout(ioMsg.t); ioMsg.t = setTimeout(()=>{ const e2=document.getElementById('iomsg'); if(e2) e2.textContent=''; }, 5000);
}
function stamp(){ const d=new Date(); const z=n=>String(n).padStart(2,'0');
  return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate()); }
async function exportFile(){
  const payload = JSON.stringify({app:'river-money', v:3, savedAt:stamp(), data:S, edits:(typeof M!=='undefined'?M:undefined), imported:(typeof IMP!=='undefined'?IMP:undefined)}, null, 2);
  const filename = 'river-money-'+stamp()+'.json';
  let dl = null;
  try{ if(typeof claude!=='undefined' && claude.use) dl = await claude.use('downloads'); }catch(e){}
  if(dl){
    try{ await dl.save({filename, data:payload}); ioMsg(T('ioSaved')); }
    catch(e){ ioMsg(e && e.code==='declined' ? T('ioCancel') : T('ioOff')); }
    return;
  }
  try{ const u = URL.createObjectURL(new Blob([payload], {type:'application/json'})); const a = document.createElement('a'); a.href = u; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u), 4000); ioMsg(T('ioSaved')); }
  catch(e){ ioMsg(T('ioOff')); }
}
function importText(txt){
  try{
    const o = JSON.parse(txt);
    const d = (o && typeof o==='object' && o.data && typeof o.data==='object') ? o.data : o;
    if(!d || typeof d!=='object' || !Array.isArray(d.incomes) || !Array.isArray(d.projects)) throw new Error('shape');
    S = normalize(d); S.lang = LANG;
    if(o.edits && typeof o.edits==='object' && typeof M!=='undefined'){ ['edits','rules','cats'].forEach(c=>{ if(o.edits[c] && typeof o.edits[c]==='object') M[c] = o.edits[c]; }); localSave(); applyEdits(); if(TAB==='stmt' && SD) renderStmt(); }
    if(o.imported && Array.isArray(o.imported.tx) && typeof IMP!=='undefined'){ IMP = {tx:o.imported.tx, bal:o.imported.bal||{chq:[],sav:[]}, files:o.imported.files||[]}; impSave(); SD = null; loadStmt(); }
    slider.max = months(); setMonth(clamp(+S.m||0, 0, months()), false);
    dirty = true; fresh = true; save(); renderPanel(); ioMsg(T('ioLoaded'));
  }catch(e){ ioMsg(T('ioBad')); }
}

/* ---------- час ---------- */
let playing = false, lastTick = 0;
const slider = $('#slider');
const pending = [], pendInc = [];
function label(m){
  if(m===0) return T('start') + ' · ' + calLbl(1);
  return calLbl(m) + ' · #' + m;
}
function setMonth(m, spawn){
  const prev = S.m; S.m = clamp(m,0,months()); slider.value = S.m;
  $('#mon').textContent = label(S.m);
  if(spawn) for(let k=prev+1;k<=S.m;k++) spawnOnce(k);
  save();
}
function spawnOnce(m){
  S.projects.forEach((p,i)=>p.costs.forEach(o=>{
    if(o.type==='once' && (+o.m||0)===m) pending.push({i, amt:+o.amt||0});
  }));
  S.onceIncomes.forEach(o=>{ if((+o.m||0)===m) pendInc.push({amt:+o.amt||0, name:o.name}); });
}
function pausePlay(){ if(playing){ playing=false; $('#play').textContent=T('play'); } }
function stepBy(d){
  pausePlay();
  const prev = S.m, m = clamp(S.m+d, 0, months());
  if(m!==prev) setMonth(m, m>prev);
}
$('#prev').addEventListener('click', ()=>stepBy(-1));
$('#next').addEventListener('click', ()=>stepBy(1));
document.addEventListener('keydown', e=>{
  const tg = e.target && e.target.tagName;
  if(tg==='INPUT' || tg==='SELECT' || tg==='TEXTAREA' || TAB==='stmt') return;
  if(e.key==='ArrowRight'){ stepBy(e.shiftKey?12:1); e.preventDefault(); }
  else if(e.key==='ArrowLeft'){ stepBy(e.shiftKey?-12:-1); e.preventDefault(); }
  else if(e.key===' '){ $('#play').click(); e.preventDefault(); }
  else if(e.key==='Home'){ pausePlay(); setMonth(0,false); e.preventDefault(); }
  else if(e.key==='End'){ pausePlay(); setMonth(months(),false); e.preventDefault(); }
});

slider.max = months();
slider.addEventListener('input', ()=>{ const m=+slider.value, prev=S.m; setMonth(m,false); if(m===prev+1) spawnOnce(m); });
$('#play').addEventListener('click', ()=>{
  playing = !playing;
  if(playing && S.m >= months()) setMonth(0,false);
  $('#play').textContent = playing ? T('pause') : T('play');
});

/* ---------- полотно ---------- */
const cv = $('#cv'), ctx = cv.getContext('2d');
let W=0, Hh=0, dpr=1, t=0;
const drops = [], labels = [], ripples = [], sparks = [], clouds = [];
const disp = {lake:0, tanks:[], caps:[]};
let lastStats = '', goalWas = false, negFlash = -9, marksKey = ''; const grownWas = [];

function resize(){
  const r = cv.getBoundingClientRect(); dpr = window.devicePixelRatio||1;
  if(Math.abs(r.width*dpr-cv.width)>1 || Math.abs(r.height*dpr-cv.height)>1){ cv.width = r.width*dpr; cv.height = r.height*dpr; }
  W = r.width; Hh = r.height; ctx.setTransform(dpr,0,0,dpr,0,0);
}
function rr(x,y,w,h,r){ r=Math.min(r,w/2,h/2); ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
function text(s,x,y,size,col,align,bold){
  ctx.font=(bold?'600 ':'')+size+'px system-ui,sans-serif'; ctx.textAlign=align||'center'; ctx.fillStyle=col||'#e8f1fa';
  ctx.shadowColor='rgba(0,0,0,.75)'; ctx.shadowBlur=5; ctx.fillText(s,x,y); ctx.shadowBlur=0;
}
function bez(p,u){ const a=1-u,b=a*a*a,c=3*a*a*u,d=3*a*u*u,e=u*u*u; return [b*p[0]+c*p[2]+d*p[4]+e*p[6], b*p[1]+c*p[3]+d*p[5]+e*p[7]]; }
function limb(x1,y1,x2,y2,w,col,bend){
  const mx=(x1+x2)/2, my=(y1+y2)/2, dx=x2-x1, dy=y2-y1, L=Math.hypot(dx,dy)||1;
  ctx.lineCap='round'; ctx.lineWidth=w; ctx.strokeStyle=col;
  ctx.beginPath(); ctx.moveTo(x1,y1); ctx.quadraticCurveTo(mx-dy/L*bend, my+dx/L*bend, x2,y2); ctx.stroke();
}

function scene(){
  const g = ctx.createLinearGradient(0,0,0,Hh);
  g.addColorStop(0,'#142538'); g.addColorStop(.7,'#0d1926'); g.addColorStop(1,'#080f17');
  ctx.fillStyle=g; ctx.fillRect(0,0,W,Hh);
  ctx.strokeStyle='rgba(120,170,210,.06)'; ctx.lineWidth=1; ctx.beginPath();
  for(let x=0;x<W;x+=40){ ctx.moveTo(x+.5,0); ctx.lineTo(x+.5,Hh); }
  for(let y=0;y<Hh;y+=40){ ctx.moveTo(0,y+.5); ctx.lineTo(W,y+.5); }
  ctx.stroke();
  const v = ctx.createRadialGradient(W/2,Hh*.45,Hh*.2,W/2,Hh*.45,Math.max(W,Hh)*.8);
  v.addColorStop(0,'rgba(60,110,160,.12)'); v.addColorStop(1,'rgba(0,0,0,.4)');
  ctx.fillStyle=v; ctx.fillRect(0,0,W,Hh);
}
function flow(p,wd,sp,green){
  ctx.lineCap='butt'; ctx.lineJoin='round'; ctx.setLineDash([]);
  const path=()=>{ ctx.beginPath(); ctx.moveTo(p[0],p[1]); ctx.bezierCurveTo(p[2],p[3],p[4],p[5],p[6],p[7]); };
  path(); ctx.strokeStyle='#b4c5d3'; ctx.lineWidth=wd+9; ctx.stroke();
  path(); ctx.strokeStyle='#1f2d3a'; ctx.lineWidth=wd+5; ctx.stroke();
  const base = green==='gold'?'#c69019':(green?'#2a9c5e':'#2a85c4');
  const mid  = green==='gold'?'#ffd978':(green?'#6fdfa2':'#58b8ec');
  path(); ctx.strokeStyle=base; ctx.lineWidth=wd; ctx.stroke();
  path(); ctx.globalAlpha=.55; ctx.strokeStyle=mid; ctx.lineWidth=wd*.55; ctx.stroke(); ctx.globalAlpha=1;
  const cnt = Math.round(wd*1.1)+5;
  for(let k=0;k<cnt;k++){
    const u=(k/cnt + t*sp)%1, pt=bez(p,u), q=bez(p,Math.min(1.02,u+.012));
    let dx=q[0]-pt[0], dy=q[1]-pt[1]; const L=Math.hypot(dx,dy)||1; dx/=L; dy/=L;
    const off=(hash(k+wd)-.5)*wd*.7;
    ctx.save(); ctx.translate(pt[0]-dy*off, pt[1]+dx*off); ctx.rotate(Math.atan2(dy,dx));
    ctx.fillStyle=`rgba(255,255,255,${.2+.4*hash(k*3+1)})`;
    ctx.beginPath(); ctx.ellipse(0,0,2.5+hash(k+7)*4,.8+hash(k+9)*1.2,0,0,6.3); ctx.fill(); ctx.restore();
  }
}
function flange(x,y,w){
  const g=ctx.createLinearGradient(x-w/2,0,x+w/2,0); g.addColorStop(0,'#52626f'); g.addColorStop(.4,'#c4d2de'); g.addColorStop(1,'#46545f');
  rr(x-w/2,y-3,w,7,2); ctx.fillStyle=g; ctx.fill(); ctx.strokeStyle='rgba(0,0,0,.5)'; ctx.lineWidth=1; ctx.stroke();
}
function tank(x,y,w,h,level,key,seed,teal,bad,amp,ladder){
  const lv = clamp(level,0,1), top = y + h*(1-lv);
  const wallW = clamp(w*.16, 8, 52), inX = x+wallW, inW = w-wallW;
  const ry = Math.min(inW*.055, h*.085), cxi = inX+inW/2;
  const rib = clamp(h/15, 5, 9);
  ctx.save(); rr(x,y,w,h,4); ctx.clip();

  // нутро бака
  const bgr = ctx.createLinearGradient(0,y,0,y+h);
  bgr.addColorStop(0,'#28333d'); bgr.addColorStop(.45,'#1e2731'); bgr.addColorStop(1,'#141b22');
  ctx.fillStyle=bgr; ctx.fillRect(inX,y,inW,h);
  for(let yy=y+rib; yy<y+h; yy+=rib){
    ctx.fillStyle='rgba(255,255,255,.085)'; ctx.fillRect(inX,yy,inW,1.1);
    ctx.fillStyle='rgba(0,0,0,.18)'; ctx.fillRect(inX,yy+1.1,inW,1.2);
  }
  if(lv>.002){
    const rf = ctx.createLinearGradient(0, top-h*.3, 0, top);
    rf.addColorStop(0,'rgba(90,150,200,0)'); rf.addColorStop(1,'rgba(110,180,230,.16)');
    ctx.fillStyle=rf; ctx.fillRect(inX, Math.max(y,top-h*.3), inW, Math.min(h, top-Math.max(y,top-h*.3)));
  }

  // вода
  if(lv>.002){
    const c1 = teal==='gold'?'#ffce5c':(bad?'#cb7a5c':(teal?'#4fd2c0':'#52b7ef')),
          c2 = teal==='gold'?'#8a5c08':(bad?'#5d251a':(teal?'#06525b':'#093f73'));
    const g=ctx.createLinearGradient(0,top,0,y+h); g.addColorStop(0,c1); g.addColorStop(1,c2);
    ctx.globalAlpha=.88; ctx.fillStyle=g; ctx.fillRect(inX, top, inW, y+h-top); ctx.globalAlpha=1;
    // промені
    ctx.globalAlpha=.07; ctx.fillStyle='#fff';
    for(let k=0;k<3;k++){ const bx=inX+inW*(.2+.3*k)+Math.sin(t*.4+k)*8;
      ctx.beginPath(); ctx.moveTo(bx,top); ctx.lineTo(bx+13,top); ctx.lineTo(bx+32,y+h); ctx.lineTo(bx+9,y+h); ctx.fill(); }
    ctx.globalAlpha=1;
    // бульбашки
    for(let k=0;k<5;k++){
      const u=(t*(.08+.06*hash(k+seed))+hash(k*5+seed))%1, bx=inX+inW*(.1+.8*hash(k+seed*3))+Math.sin(t*2+k)*3, by=y+h-u*(h*lv);
      ctx.strokeStyle='rgba(255,255,255,.4)'; ctx.lineWidth=1; ctx.beginPath(); ctx.arc(bx,by,1.3+2.1*hash(k+seed*7),0,6.3); ctx.stroke();
    }
    // дзеркало води (еліпс — видно глибину)
    const wob = 1 + Math.sin(t*1.6)*.05;
    ctx.globalAlpha=.55; ctx.fillStyle=c1;
    ctx.beginPath(); ctx.ellipse(cxi, top, inW/2, ry*wob, 0,0,6.3); ctx.fill(); ctx.globalAlpha=1;
    ctx.strokeStyle='rgba(255,255,255,.3)'; ctx.lineWidth=1;
    for(let k=0;k<3;k++){ const u=(t*.25+k/3)%1;
      ctx.globalAlpha=.3*(1-u); ctx.beginPath(); ctx.ellipse(cxi, top, inW/2*(.25+u*.72), ry*wob*(.25+u*.72),0,0,6.3); ctx.stroke(); }
    ctx.globalAlpha=1;
    ripples.forEach(r=>{ if(r.key===key){ ctx.strokeStyle=`rgba(255,255,255,${Math.max(0,r.life)*.8})`; ctx.lineWidth=1.5;
      ctx.beginPath(); ctx.ellipse(r.x, top+1, r.r, Math.max(1.2,r.r*ry/(inW/2)), 0,0,6.3); ctx.stroke(); } });
    ctx.strokeStyle='rgba(255,255,255,.7)'; ctx.lineWidth=1.8;
    ctx.beginPath(); ctx.ellipse(cxi, top, inW/2, ry*wob, 0,0,6.3); ctx.stroke();
  }
  // мірна шкала на внутрішній стінці
  ctx.strokeStyle='rgba(255,255,255,.2)'; ctx.lineWidth=1;
  for(let k=1;k<4;k++){ const yy=y+h*k/4, len=(k===2?Math.min(16,inW*.1):Math.min(9,inW*.06));
    ctx.beginPath(); ctx.moveTo(inX+3, yy); ctx.lineTo(inX+3+len, yy); ctx.stroke(); }
  // тінь у нутрі
  const vg = ctx.createLinearGradient(inX,0,inX+inW,0);
  vg.addColorStop(0,'rgba(0,0,0,.5)'); vg.addColorStop(.22,'rgba(0,0,0,0)');
  vg.addColorStop(.86,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(0,0,0,.45)');
  ctx.fillStyle=vg; ctx.fillRect(inX,y,inW,h);

  // ліва цільна стінка
  const mg = ctx.createLinearGradient(x,0,inX,0);
  mg.addColorStop(0,'#2e373f'); mg.addColorStop(.3,'#6a7884'); mg.addColorStop(.62,'#4c5a65'); mg.addColorStop(1,'#2b343c');
  ctx.fillStyle=mg; ctx.fillRect(x,y,wallW,h);
  for(let yy=y+rib*.6; yy<y+h; yy+=rib){
    ctx.fillStyle='rgba(255,255,255,.16)'; ctx.fillRect(x,yy,wallW,1.1);
    ctx.fillStyle='rgba(10,16,22,.3)'; ctx.fillRect(x,yy+1.1,wallW,1.4);
  }
  // драбина на стінці
  if(ladder && wallW>18){
    const lx3=x+wallW*.3, lw=wallW*.42;
    ctx.strokeStyle='rgba(198,210,220,.8)'; ctx.lineWidth=1.6;
    ctx.beginPath(); ctx.moveTo(lx3,y+2); ctx.lineTo(lx3,y+h-2); ctx.moveTo(lx3+lw,y+2); ctx.lineTo(lx3+lw,y+h-2); ctx.stroke();
    ctx.lineWidth=1.2; ctx.beginPath();
    for(let yy=y+5; yy<y+h-3; yy+=Math.max(7,h/12)){ ctx.moveTo(lx3,yy); ctx.lineTo(lx3+lw,yy); }
    ctx.stroke();
  }
  // кант розрізу
  ctx.fillStyle='#aab7c2'; ctx.fillRect(inX-2.5, y, 2.5, h);
  ctx.fillStyle='rgba(255,255,255,.5)'; ctx.fillRect(inX-2.5, y, 1, h);
  ctx.fillStyle='#8c99a4'; ctx.fillRect(x+w-2.5, y, 2.5, h);
  ctx.restore();

  // дах
  const rimH = clamp(h*.085, 7, 12);
  rr(x-4, y-rimH, w+8, rimH+3, 2);
  const rg3 = ctx.createLinearGradient(0,y-rimH,0,y+3);
  rg3.addColorStop(0,'#8d9aa5'); rg3.addColorStop(.45,'#5a666f'); rg3.addColorStop(1,'#333c44');
  ctx.fillStyle=rg3; ctx.fill(); ctx.strokeStyle='rgba(10,16,22,.85)'; ctx.lineWidth=1.2; ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.3)'; ctx.fillRect(x-3, y-rimH+1, w+6, 1.3);
  // перила
  const ph2 = Math.max(7, rimH*.9), py3 = y-rimH;
  ctx.strokeStyle='rgba(190,203,214,.75)'; ctx.lineWidth=1.3;
  ctx.beginPath();
  ctx.moveTo(x-2, py3-ph2); ctx.lineTo(x+w+2, py3-ph2);
  ctx.moveTo(x-2, py3-ph2*.45); ctx.lineTo(x+w+2, py3-ph2*.45);
  const stepP = Math.max(16, w/12);
  for(let px3=x; px3<=x+w; px3+=stepP){ ctx.moveTo(px3, py3); ctx.lineTo(px3, py3-ph2); }
  ctx.stroke();
  // контур
  rr(x,y,w,h,4);
  ctx.strokeStyle = teal==='gold' ? 'rgba(255,214,110,.85)' : (bad ? 'rgba(255,120,100,.8)' : 'rgba(18,26,34,.9)');
  ctx.lineWidth = (teal==='gold'||bad) ? 2.4 : 1.4; ctx.stroke();
}

/* ---------- чоловічки ---------- */
function arm(x1,y1,x2,y2,w,col,bend,skin){
  limb(x1,y1,x2,y2,w,col,bend);
  ctx.fillStyle=skin; ctx.beginPath(); ctx.arc(x2,y2,w*.62,0,6.3); ctx.fill();
}
function head(x,y,r,skin,dirty_){
  ctx.fillStyle=skin; ctx.globalAlpha=.85; ctx.fillRect(x-r*.3,y+r*.5,r*.6,r*.6); ctx.globalAlpha=1;
  ctx.fillStyle=skin; ctx.beginPath(); ctx.arc(x,y,r,0,6.3); ctx.fill();
  ctx.fillStyle='rgba(0,0,0,.14)'; ctx.beginPath(); ctx.arc(x+r*.35,y,r*.75,-1.1,1.1); ctx.fill();
  ctx.fillStyle='#1a1a1a';
  ctx.beginPath(); ctx.arc(x-r*.3,y-r*.1,r*.11,0,6.3); ctx.fill();
  ctx.beginPath(); ctx.arc(x+r*.28,y-r*.1,r*.11,0,6.3); ctx.fill();
  if(dirty_){
    ctx.fillStyle='rgba(90,70,50,.55)';
    ctx.beginPath(); ctx.ellipse(x-r*.45,y+r*.35,r*.3,r*.16,.4,0,6.3); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x+r*.4,y+r*.1,r*.18,r*.1,-.3,0,6.3); ctx.fill();
  }
}
function pistonPump(x, ground, s, u, rodTop){
  const cw = 25*s, ch = 46*s, cy0 = ground - ch;
  rr(x-cw/2, cy0, cw, ch, 3*s);
  const g = ctx.createLinearGradient(x-cw/2,0,x+cw/2,0);
  g.addColorStop(0,'#46545f'); g.addColorStop(.2,'#a9b8c4'); g.addColorStop(.6,'#7e8f9c'); g.addColorStop(1,'#333e47');
  ctx.fillStyle=g; ctx.fill(); ctx.strokeStyle='#1a232b'; ctx.lineWidth=1.2; ctx.stroke();
  // віконце з поршнем
  const wx = x-cw/2+4*s, ww = cw-8*s, wy = cy0+5*s, wh = ch-11*s;
  const py = wy + 2*s + clamp(u,0,1)*(wh - 13*s);
  ctx.save(); rr(wx,wy,ww,wh,2*s); ctx.clip();
  ctx.fillStyle='#0e1821'; ctx.fillRect(wx,wy,ww,wh);
  ctx.fillStyle='rgba(58,150,212,.85)'; ctx.fillRect(wx, py+8.5*s, ww, wy+wh-(py+8.5*s));
  ctx.fillStyle='rgba(255,255,255,.4)'; ctx.fillRect(wx, py+8.5*s, ww, 1.4*s);
  rr(wx, py, ww, 8.5*s, 1.5*s); ctx.fillStyle='#dbe6ef'; ctx.fill();
  ctx.fillStyle='#7f8f9c'; ctx.fillRect(wx, py+3*s, ww, 2.6*s);
  ctx.restore();
  rr(wx,wy,ww,wh,2*s); ctx.strokeStyle='rgba(8,14,20,.9)'; ctx.lineWidth=1.5; ctx.stroke();
  // шток до важеля / кривошипа
  ctx.lineCap='round';
  ctx.strokeStyle='#2b3740'; ctx.lineWidth=4.8*s; ctx.beginPath(); ctx.moveTo(x, py+3*s); ctx.lineTo(rodTop[0], rodTop[1]); ctx.stroke();
  ctx.strokeStyle='#cfdae4'; ctx.lineWidth=3*s; ctx.beginPath(); ctx.moveTo(x, py+3*s); ctx.lineTo(rodTop[0], rodTop[1]); ctx.stroke();
  // кришка-сальник і фланець
  rr(x-cw/2-2.5*s, cy0-6*s, cw+5*s, 8*s, 2*s); ctx.fillStyle='#bccad6'; ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,.45)'; ctx.lineWidth=1; ctx.stroke();
  rr(x-cw/2-3*s, ground-6*s, cw+6*s, 7*s, 2*s); ctx.fillStyle='#8fa0ad'; ctx.fill(); ctx.stroke();
}
function leaks(x0,y0,w,h,d){
  const N = 14, n = Math.min(N, Math.ceil(d*N));
  // наскрізні тріщини через весь бак
  const big = clamp(Math.floor((d-.38)*8), 0, 4);
  for(let b=0;b<big;b++){
    const prog = clamp((d-.38-b*.12)*9, 0, 1);
    let cx = x0 + w*hash(b*23+5), cy = y0 + (b%2 ? 0 : h);
    const dir = (b%2 ? 1 : -1), steps = 7;
    ctx.strokeStyle=`rgba(232,244,255,${.5*prog})`; ctx.lineWidth=1.7; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(cx,cy);
    for(let q=1;q<=steps*prog;q++){
      cx += (hash(b*29+q)-.42)*w*.11; cy += dir*h/steps*(.7+.6*hash(b*31+q));
      ctx.lineTo(clamp(cx,x0+4,x0+w-4), clamp(cy,y0+3,y0+h-3));
    }
    ctx.stroke();
  }
  for(let k=0;k<n;k++){
    const grow = clamp((d*N-k)*2.2, 0, 1); if(grow<=.02) continue;
    const hx = x0 + w*(.05+.9*hash(k*3+1)), hy = y0 + h*(.15+.7*hash(k*5+2));
    const r = (3.6+4.6*hash(k*7+3))*grow*(1+.08*Math.sin(t*6+k));
    ctx.lineCap='round';
    ctx.strokeStyle=`rgba(232,244,255,${.52*grow})`; ctx.lineWidth=1.35;
    for(let j=0;j<4;j++){
      const a0 = hash(k*11+j*2)*6.3, len = (13+24*hash(k*13+j))*grow;
      let cx=hx, cy=hy; ctx.beginPath(); ctx.moveTo(cx,cy);
      for(let q=1;q<=3;q++){
        const aa = a0 + (hash(k*17+j*3+q)-.5)*1.1;
        cx += Math.cos(aa)*len/3; cy += Math.sin(aa)*len/3; ctx.lineTo(cx,cy);
      }
      ctx.stroke();
    }
    ctx.fillStyle='#05080c'; ctx.beginPath();
    for(let q=0;q<9;q++){ const a1=q/9*6.3, rq=r*(.7+.55*hash(k*19+q));
      const qx=hx+Math.cos(a1)*rq, qy=hy+Math.sin(a1)*rq; q?ctx.lineTo(qx,qy):ctx.moveTo(qx,qy); }
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle=`rgba(255,116,92,${.85*grow})`; ctx.lineWidth=2; ctx.stroke();
    if(grow>.85 && Math.random()<.015 && sparks.length<170)
      sparks.push({x:hx, y:hy+r, vx:(Math.random()-.5)*.5, vy:.25+Math.random()*.5,
                   g:.045, l:1, fade:.022, r:1.2, gr:.01, smoke:true, col:'126,128,134'});
  }
}
function flame(x, y0, h, w, sway, c1, c2, c3){
  ctx.beginPath();
  ctx.moveTo(x-w, y0);
  ctx.bezierCurveTo(x-w*1.08, y0-h*.42, x-w*.8+sway*.35, y0-h*.74, x+sway, y0-h);
  ctx.bezierCurveTo(x+w*.8+sway*.35, y0-h*.74, x+w*1.08, y0-h*.42, x+w, y0);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, y0, 0, y0-h);
  g.addColorStop(0, c1); g.addColorStop(.5, c2); g.addColorStop(1, c3);
  ctx.fillStyle = g; ctx.fill();
}
function gear(x,y,r,n,ang,s,c1,c2){
  ctx.save(); ctx.translate(x,y); ctx.rotate(ang);
  const tw = Math.PI/n*.52, th = r*.2;
  ctx.beginPath();
  for(let k=0;k<n;k++){
    const a = k*2*Math.PI/n;
    ctx.lineTo(Math.cos(a-tw*1.75)*r, Math.sin(a-tw*1.75)*r);
    ctx.lineTo(Math.cos(a-tw)*(r+th), Math.sin(a-tw)*(r+th));
    ctx.lineTo(Math.cos(a+tw)*(r+th), Math.sin(a+tw)*(r+th));
    ctx.lineTo(Math.cos(a+tw*1.75)*r, Math.sin(a+tw*1.75)*r);
  }
  ctx.closePath();
  const g = ctx.createRadialGradient(-r*.35,-r*.35,r*.1,0,0,r+th);
  g.addColorStop(0,c1); g.addColorStop(1,c2);
  ctx.fillStyle=g; ctx.fill(); ctx.strokeStyle='#121b23'; ctx.lineWidth=1.3; ctx.stroke();
  ctx.fillStyle='rgba(8,14,20,.5)'; ctx.beginPath(); ctx.arc(0,0,r*.72,0,6.3); ctx.fill();
  ctx.strokeStyle=c1; ctx.lineWidth=r*.18; ctx.lineCap='round';
  for(let k=0;k<3;k++){ const a=k*Math.PI/3;
    ctx.beginPath(); ctx.moveTo(-Math.cos(a)*r*.66,-Math.sin(a)*r*.66); ctx.lineTo(Math.cos(a)*r*.66,Math.sin(a)*r*.66); ctx.stroke(); }
  ctx.strokeStyle='rgba(255,255,255,.22)'; ctx.lineWidth=1.3; ctx.beginPath(); ctx.arc(0,0,r*.72,0,6.3); ctx.stroke();
  ctx.fillStyle='#2b3740'; ctx.beginPath(); ctx.arc(0,0,r*.21,0,6.3); ctx.fill();
  ctx.strokeStyle='#121b23'; ctx.lineWidth=1; ctx.stroke();
  ctx.restore();
}
function steam(px, ground, s, cY, xc, run){
  const bx = px+114*s, bw = 31*s, bTop = ground-84*s, bBot = ground-5*s;
  const chx = bx+bw*.5, chTop = bTop-30*s;
  // фундамент
  rr(bx-5*s, bBot-4*s, bw+10*s, 8*s, 2*s); ctx.fillStyle='#232d35'; ctx.fill();
  ctx.strokeStyle='#12191f'; ctx.lineWidth=1.2; ctx.stroke();
  // комин
  rr(chx-5.5*s, chTop, 11*s, bTop-chTop+4*s, 2*s);
  const cg2=ctx.createLinearGradient(chx-5.5*s,0,chx+5.5*s,0);
  cg2.addColorStop(0,'#232a30'); cg2.addColorStop(.4,'#4a545c'); cg2.addColorStop(1,'#1c2227');
  ctx.fillStyle=cg2; ctx.fill(); ctx.strokeStyle='#121820'; ctx.lineWidth=1.2; ctx.stroke();
  rr(chx-8*s, chTop-4*s, 16*s, 6*s, 2*s); ctx.fillStyle='#515b63'; ctx.fill(); ctx.stroke();
  // котел
  rr(bx, bTop, bw, bBot-bTop, 7*s);
  const bg=ctx.createLinearGradient(bx,0,bx+bw,0);
  bg.addColorStop(0,'#2a211a'); bg.addColorStop(.3,'#6d5a46'); bg.addColorStop(.62,'#4a3c2e'); bg.addColorStop(1,'#241c15');
  ctx.fillStyle=bg; ctx.fill(); ctx.strokeStyle='#15100c'; ctx.lineWidth=1.4; ctx.stroke();
  // обручі з заклепками
  ctx.strokeStyle='rgba(20,14,10,.8)'; ctx.lineWidth=2.4*s;
  [.26,.56,.82].forEach(f=>{ const ry=bTop+(bBot-bTop)*f;
    ctx.beginPath(); ctx.moveTo(bx,ry); ctx.lineTo(bx+bw,ry); ctx.stroke(); });
  ctx.fillStyle='rgba(200,180,150,.35)';
  [.26,.56,.82].forEach(f=>{ const ry=bTop+(bBot-bTop)*f;
    for(let k=1;k<4;k++){ ctx.beginPath(); ctx.arc(bx+bw*k/4, ry, 1.1*s, 0, 6.3); ctx.fill(); } });
  // манометр
  ctx.fillStyle='#c9d4dc'; ctx.beginPath(); ctx.arc(bx+bw*.74, bTop+11*s, 4.2*s, 0, 6.3); ctx.fill();
  ctx.strokeStyle='#15100c'; ctx.lineWidth=1.1; ctx.stroke();
  ctx.strokeStyle='#b23b2b'; ctx.lineWidth=1.3*s;
  const na2 = run ? -.9+Math.sin(t*3)*.25 : -2.2;
  ctx.beginPath(); ctx.moveTo(bx+bw*.74, bTop+11*s);
  ctx.lineTo(bx+bw*.74+Math.cos(na2)*3*s, bTop+11*s+Math.sin(na2)*3*s); ctx.stroke();
  // топка з живим полум'ям
  const ox = bx+bw*.17, ow = bw*.66, oh = 17*s, oy = bBot-21*s;
  rr(ox, oy, ow, oh, 3*s); ctx.fillStyle='#0f0906'; ctx.fill();
  ctx.save(); rr(ox+1, oy+1, ow-2, oh-2, 2.5*s); ctx.clip();
  if(run){
    const base = oy+oh;
    ctx.fillStyle='rgba(120,30,8,.55)'; ctx.fillRect(ox, base-4*s, ow, 4*s);
    for(let k=0;k<5;k++){
      const fx = ox + ow*(k+.5)/5, ph = t*3.2 + k*1.9;
      const h = oh*(.5 + .34*Math.abs(Math.sin(ph)) + .12*Math.sin(ph*2.7));
      const sw = Math.sin(ph*1.4+k)*2.6*s;
      flame(fx, base, h, 3.6*s, sw, '#e8490c', '#ff9a1e', 'rgba(255,214,110,.5)');
      flame(fx, base, h*.58, 2*s, sw*.6, '#ffb52e', '#ffe07a', 'rgba(255,255,220,.75)');
    }
    // жарини
    ctx.fillStyle='rgba(255,190,90,.8)';
    for(let k=0;k<4;k++){
      const u=(t*.9+k*.27)%1;
      ctx.globalAlpha=(1-u)*.8;
      ctx.beginPath(); ctx.arc(ox+ow*(.2+.6*hash(k*7+1))+Math.sin(t*2+k)*2*s, base-u*oh, 1.1*s,0,6.3); ctx.fill();
    }
    ctx.globalAlpha=1;
  } else {
    ctx.fillStyle='rgba(90,24,10,.7)'; ctx.fillRect(ox, oy+oh-4*s, ow, 4*s);
    for(let k=0;k<3;k++){ ctx.fillStyle=`rgba(190,60,20,${.3+.2*Math.sin(t*.8+k)})`;
      ctx.beginPath(); ctx.arc(ox+ow*(.25+.25*k), oy+oh-2.5*s, 1.6*s,0,6.3); ctx.fill(); }
  }
  ctx.restore();
  ctx.strokeStyle='#18110c'; ctx.lineWidth=1.6; rr(ox, oy, ow, oh, 3*s); ctx.stroke();
  // відсвіт
  if(run){
    const gl = .3+.12*Math.sin(t*7);
    const rg = ctx.createRadialGradient(ox+ow*.5, oy+oh*.6, 2*s, ox+ow*.5, oy+oh*.6, 22*s);
    rg.addColorStop(0, `rgba(255,150,50,${gl})`); rg.addColorStop(1, 'rgba(255,120,30,0)');
    ctx.fillStyle=rg; ctx.beginPath(); ctx.arc(ox+ow*.5, oy+oh*.6, 22*s, 0, 6.3); ctx.fill();
    if(Math.random()<.1 && sparks.length<170)
      sparks.push({x:ox+ow*(.2+.6*Math.random()), y:oy+2*s, vx:(Math.random()-.5)*.4, vy:-.5-Math.random()*.5,
                   g:-.008, l:1, fade:.03, r:1.1*s, gr:.012*s, smoke:true, col:'255,172,66'});
  }
  // парова труба до циліндра
  ctx.strokeStyle='#8d9aa5'; ctx.lineWidth=3.6*s; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(bx+2*s, bTop+7*s);
  ctx.quadraticCurveTo(bx-10*s, bTop+6*s, px+102*s, cY-11*s); ctx.stroke();
  // паровий циліндр
  const cx0 = px+90*s, cw = 26*s;
  rr(cx0, cY-9.5*s, cw, 19*s, 4*s);
  const cg=ctx.createLinearGradient(0,cY-9.5*s,0,cY+9.5*s);
  cg.addColorStop(0,'#9fadb9'); cg.addColorStop(.45,'#5e6c78'); cg.addColorStop(1,'#2a353e');
  ctx.fillStyle=cg; ctx.fill(); ctx.strokeStyle='#161f27'; ctx.lineWidth=1.3; ctx.stroke();
  rr(cx0-3*s, cY-12*s, 5.5*s, 24*s, 2*s); ctx.fillStyle='#8795a1'; ctx.fill(); ctx.stroke();
  rr(cx0+cw-2.5*s, cY-12*s, 5.5*s, 24*s, 2*s); ctx.fillStyle='#8795a1'; ctx.fill(); ctx.stroke();
  rr(cx0+cw*.34, cY-15.5*s, 10*s, 7*s, 1.5*s); ctx.fillStyle='#6d7b87'; ctx.fill(); ctx.stroke();
  // напрямні та шток
  ctx.strokeStyle='#49565f'; ctx.lineWidth=2.2*s; ctx.lineCap='butt';
  ctx.beginPath(); ctx.moveTo(cx0-2*s, cY-7.5*s); ctx.lineTo(xc-7*s, cY-7.5*s); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx0-2*s, cY+7.5*s); ctx.lineTo(xc-7*s, cY+7.5*s); ctx.stroke();
  ctx.strokeStyle='#c6d2dc'; ctx.lineWidth=3.4*s; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(cx0, cY); ctx.lineTo(xc, cY); ctx.stroke();
  rr(xc-5*s, cY-6.5*s, 10*s, 13*s, 2*s); ctx.fillStyle='#aab7c2'; ctx.fill();
  ctx.strokeStyle='#1b242c'; ctx.lineWidth=1.2; ctx.stroke();
  // дим з комина і пара з циліндра
  if(run && Math.random()<.38 && sparks.length<170)
    sparks.push({x:chx+(Math.random()-.5)*5*s, y:chTop-6*s, vx:.22+Math.random()*.32, vy:-.55-Math.random()*.4,
                 g:-.01, l:1, fade:.0105, r:2.8*s, gr:.32*s, smoke:true, col:'126,122,118'});
  if(run && Math.random()<.13 && sparks.length<170)
    sparks.push({x:cx0+cw*.4, y:cY-16*s, vx:-.3-Math.random()*.5, vy:-.4-Math.random()*.3,
                 g:-.013, l:1, fade:.024, r:1.8*s, gr:.36*s, smoke:true, col:'228,238,246'});
}
function body(mx, ground, s, shY, hipY, hdY, kind){
  const O = kind==='work'
    ? {leg:'#23616e', ov:'#2f6f7d', sh:'#dde6ed', sk:'#d9a473', skd:'#b07f52'}
    : {leg:'#222f45', ov:'#2b3b55', sh:'#f4f8fb', sk:'#e3b593', skd:'#c99a79'};
  limb(mx-5*s, hipY, mx-10*s, ground-3*s, 9*s, O.leg, 4*s);
  limb(mx+5*s, hipY, mx+11*s, ground-3*s, 9*s, O.leg, -4*s);
  ctx.fillStyle = kind==='work' ? '#14202a' : '#0f1620';
  ctx.beginPath(); ctx.ellipse(mx-12*s, ground-2.5*s, 8*s, 3.6*s,0,0,6.3); ctx.fill();
  ctx.beginPath(); ctx.ellipse(mx+13*s, ground-2.5*s, 8*s, 3.6*s,0,0,6.3); ctx.fill();
  return O;
}
function worker(px, ground, s, speed, seed, ps){
  const sp = s*(ps||1);
  const ph = Math.sin(t*speed + seed), eff = clamp(speed/9,0,1), a = ph*.30;
  const pvX = px + 27*sp, pvY = ground - 66*sp;
  const L  = [pvX - 26*sp*Math.cos(a), pvY - 26*sp*Math.sin(a)];
  const Hd = [pvX + 30*sp*Math.cos(a), pvY + 30*sp*Math.sin(a)];
  // стійка важеля
  ctx.strokeStyle='#5d6b78'; ctx.lineWidth=5.5*sp; ctx.lineCap='butt';
  ctx.beginPath(); ctx.moveTo(pvX, ground-3*sp); ctx.lineTo(pvX, pvY); ctx.stroke();
  pistonPump(px, ground, sp, .5 - Math.sin(a)*.42, L);
  // важіль
  ctx.lineCap='round';
  ctx.strokeStyle='#59666f'; ctx.lineWidth=6.5*sp; ctx.beginPath(); ctx.moveTo(L[0],L[1]); ctx.lineTo(Hd[0],Hd[1]); ctx.stroke();
  ctx.strokeStyle='#c9d6e0'; ctx.lineWidth=2.2*sp; ctx.beginPath(); ctx.moveTo(L[0],L[1]); ctx.lineTo(Hd[0],Hd[1]); ctx.stroke();
  ctx.fillStyle='#2b3740'; ctx.beginPath(); ctx.arc(pvX,pvY,3.6*sp,0,6.3); ctx.fill();
  ctx.fillStyle='#e05b4a'; ctx.beginPath(); ctx.arc(Hd[0],Hd[1],4.6*sp,0,6.3); ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,.45)'; ctx.lineWidth=1; ctx.stroke();
  // людина
  const hx=Hd[0], hy=Hd[1], mx = pvX + 46*s, dip = Math.max(0,ph)*3.5*s;
  const hipY = ground-30*s+dip, shY = ground-54*s+dip, hdY = ground-70*s+dip;
  const O = {sk:'#d9a473', skd:'#b07f52'};
  arm(mx+3*s, shY+4*s, hx+4*s, hy+3*s, 5*s, O.skd, -4*s, O.skd);
  body(mx, ground, s, shY, hipY, hdY, 'work');
  ctx.fillStyle='#dde6ed';
  ctx.beginPath(); ctx.arc(mx-9.5*s, shY+3*s, 5.2*s,0,6.3); ctx.fill();
  ctx.beginPath(); ctx.arc(mx+9.5*s, shY+3*s, 5.2*s,0,6.3); ctx.fill();
  rr(mx-10*s, shY-2*s, 20*s, (hipY-shY)+6*s, 5*s); ctx.fill();
  ctx.fillStyle='#2f6f7d';
  rr(mx-9.5*s, shY+9*s, 19*s, (hipY-shY)+2*s, 4*s); ctx.fill();
  ctx.beginPath(); ctx.moveTo(mx-6*s,shY+10*s); ctx.lineTo(mx+6*s,shY+10*s); ctx.lineTo(mx+5*s,shY+2*s); ctx.lineTo(mx-5*s,shY+2*s); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='#2f6f7d'; ctx.lineWidth=3.2*s; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(mx-5*s,shY+3*s); ctx.lineTo(mx-7*s,shY-2*s); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(mx+5*s,shY+3*s); ctx.lineTo(mx+7*s,shY-2*s); ctx.stroke();
  ctx.fillStyle='#e8c257';
  ctx.beginPath(); ctx.arc(mx-5*s,shY+3.5*s,1.7*s,0,6.3); ctx.fill();
  ctx.beginPath(); ctx.arc(mx+5*s,shY+3.5*s,1.7*s,0,6.3); ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,.25)'; ctx.lineWidth=1.2; ctx.strokeRect(mx-3.5*s, shY+13*s, 7*s, 5*s);
  ctx.fillStyle='rgba(74,56,38,.5)';
  [[-7,14,4,2.4],[6,19,4.6,2.6],[-3,24,3.4,2],[8,9,2.8,1.8],[0,28,3,1.7]].forEach(d=>{
    ctx.beginPath(); ctx.ellipse(mx+d[0]*s, shY+d[1]*s, d[2]*s, d[3]*s, .4,0,6.3); ctx.fill(); });
  head(mx, hdY, 9.6*s, O.sk, true);
  ctx.fillStyle='#f0b429'; ctx.beginPath(); ctx.arc(mx, hdY-2*s, 10.2*s, Math.PI, 0); ctx.fill();
  rr(mx-12.5*s, hdY-3.4*s, 25*s, 4*s, 2*s); ctx.fillStyle='#dba31c'; ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,.3)'; ctx.lineWidth=1; ctx.stroke();
  ctx.strokeStyle='rgba(0,0,0,.18)'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.arc(mx,hdY-2*s,5.5*s,Math.PI,0); ctx.stroke();
  arm(mx-8*s, shY+3*s, hx, hy, 5.4*s, O.sk, 5*s, O.sk);
  if(eff>.25 && Math.random()<eff*.5 && sparks.length<150)
    sparks.push({x:mx+(Math.random()-.5)*14*s, y:hdY-7*s, vx:.6+Math.random()*1.4, vy:-1.2-Math.random()*1.4, l:1, col:'185,225,255'});
}
function suited(px, ground, s, seed, run, speed, ps){
  const sp = s*(ps||1);
  const th = run ? t*speed + seed : seed, cY = ground - 74*sp;
  const ra = 16*sp, na = 12, rb = 12*sp, nb = 9;
  const gxA = px + 28*sp, gxB = gxA + ra + rb;
  const thB = -th*(ra/rb) + Math.PI/nb;
  const pinA = [gxA + Math.cos(th)*ra*.58, cY + Math.sin(th)*ra*.58];
  const pinB = [gxB + Math.cos(thB)*rb*.62, cY + Math.sin(thB)*rb*.62];
  const L = 22*sp, xc = pinB[0] + Math.sqrt(Math.max(4, L*L - (pinB[1]-cY)*(pinB[1]-cY)));
  // стійки валів
  ctx.strokeStyle='#5d6b78'; ctx.lineWidth=5.5*sp; ctx.lineCap='butt';
  ctx.beginPath(); ctx.moveTo(gxA, ground-3*sp); ctx.lineTo(gxA, cY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(gxB, ground-3*sp); ctx.lineTo(gxB, cY); ctx.stroke();
  steam(px, ground, sp, cY, xc, run);
  // шатун
  ctx.lineCap='round';
  ctx.strokeStyle='#28333c'; ctx.lineWidth=5.4*sp;
  ctx.beginPath(); ctx.moveTo(xc, cY); ctx.lineTo(pinB[0], pinB[1]); ctx.stroke();
  ctx.strokeStyle='#b9c6d1'; ctx.lineWidth=2.6*sp;
  ctx.beginPath(); ctx.moveTo(xc, cY); ctx.lineTo(pinB[0], pinB[1]); ctx.stroke();
  // шестерні
  gear(gxB, cY, rb, nb, thB, sp, '#9a8560', '#41381f');
  gear(gxA, cY, ra, na, th, sp, '#97a7b4', '#2d3a44');
  pistonPump(px, ground, sp, .5 + Math.sin(th)*.4, pinA);
  ctx.fillStyle='#e05b4a';
  ctx.beginPath(); ctx.arc(pinA[0],pinA[1],3.2*sp,0,6.3); ctx.fill();
  ctx.beginPath(); ctx.arc(pinB[0],pinB[1],2.8*sp,0,6.3); ctx.fill();
  suitMan(px + 170*sp, ground, s, seed);
}
function suitMan(mx, ground, s, seed){
  const br = Math.sin(t*1.2+seed)*1.1*s;
  const hipY = ground-30*s, shY = ground-55*s+br, hdY = ground-70*s+br;
  const SUIT='#2b3b55', SLV='#32425f', SK='#e3b593', SKD='#c99a79';
  rr(mx+16*s, ground-15*s, 18*s, 13*s, 2*s); ctx.fillStyle='#6b4428'; ctx.fill();
  ctx.strokeStyle='#3b2719'; ctx.lineWidth=1.2; ctx.stroke();
  ctx.lineWidth=1.8*s; ctx.lineCap='round';
  ctx.beginPath(); ctx.arc(mx+25*s, ground-15*s, 4.2*s, Math.PI, 0); ctx.stroke();
  arm(mx+4*s, shY+5*s, mx+11*s, hipY+1*s, 5.4*s, SLV, -3*s, SKD);
  body(mx, ground, s, shY, hipY, hdY, 'suit');
  ctx.fillStyle='#f4f8fb'; rr(mx-7*s, shY-2*s, 14*s, (hipY-shY)+5*s, 3*s); ctx.fill();
  ctx.fillStyle='#c0453f';
  ctx.beginPath(); ctx.moveTo(mx,shY+1*s); ctx.lineTo(mx-2.3*s,shY+5*s); ctx.lineTo(mx,shY+17*s); ctx.lineTo(mx+2.3*s,shY+5*s); ctx.closePath(); ctx.fill();
  ctx.fillStyle=SUIT;
  rr(mx-11*s, shY-2*s, 9.5*s, (hipY-shY)+8*s, 3*s); ctx.fill();
  rr(mx+1.5*s, shY-2*s, 9.5*s, (hipY-shY)+8*s, 3*s); ctx.fill();
  ctx.beginPath(); ctx.moveTo(mx-6*s,shY-2*s); ctx.lineTo(mx-1*s,shY-1*s); ctx.lineTo(mx-5*s,shY+9*s); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(mx+6*s,shY-2*s); ctx.lineTo(mx+1*s,shY-1*s); ctx.lineTo(mx+5*s,shY+9*s); ctx.closePath(); ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.1)'; ctx.fillRect(mx-11*s, shY-2*s, 1.8*s, (hipY-shY)+8*s);
  ctx.fillStyle='#f4f8fb';
  ctx.beginPath(); ctx.moveTo(mx-4*s,shY-3*s); ctx.lineTo(mx,shY+2*s); ctx.lineTo(mx+4*s,shY-3*s); ctx.closePath(); ctx.fill();
  head(mx, hdY, 9.4*s, SK, false);
  ctx.fillStyle='#33291f'; ctx.beginPath(); ctx.arc(mx, hdY-2*s, 9.6*s, Math.PI*1.02, Math.PI*2*.99); ctx.fill();
  ctx.beginPath(); ctx.ellipse(mx-8*s, hdY-3*s, 2.6*s, 4*s, .5, 0, 6.3); ctx.fill();
  const cupY = hipY-16*s + Math.sin(t*.6+seed)*1.6*s;
  arm(mx-7*s, shY+5*s, mx-12*s, cupY+2*s, 5.4*s, SLV, 6*s, SK);
  rr(mx-17*s, cupY-8*s, 9.5*s, 11*s, 1.5*s); ctx.fillStyle='#eef3f7'; ctx.fill();
  ctx.fillStyle='#b9772f'; rr(mx-17.6*s, cupY-9.5*s, 10.7*s, 3*s, 1*s); ctx.fill();
  if(Math.random()<.35 && sparks.length<150)
    sparks.push({x:mx-12*s, y:cupY-11*s, vx:(Math.random()-.5)*.4, vy:-.5-Math.random()*.5, l:1, col:'220,230,240'});
}

function epump(x, ground, s, run){
  const R = 15*s, cy = ground - 21*s, mx0 = x + R*.5;
  rr(x-R*.85, ground-7*s, R*1.7, 8*s, 2*s); ctx.fillStyle='#2b3740'; ctx.fill();
  // мотор
  rr(mx0, cy-11*s, 27*s, 22*s, 5*s);
  const mg = ctx.createLinearGradient(0,cy-11*s,0,cy+11*s);
  mg.addColorStop(0,'#53909f'); mg.addColorStop(.45,'#2e6576'); mg.addColorStop(1,'#123742');
  ctx.fillStyle=mg; ctx.fill(); ctx.strokeStyle='#0a1f26'; ctx.lineWidth=1.1; ctx.stroke();
  ctx.strokeStyle='rgba(6,22,28,.75)'; ctx.lineWidth=1.5*s;
  for(let k=1;k<6;k++){ const fx=mx0+27*s*k/6; ctx.beginPath(); ctx.moveTo(fx,cy-9*s); ctx.lineTo(fx,cy+9*s); ctx.stroke(); }
  rr(mx0+8*s, cy-16*s, 11*s, 6*s, 1.5*s); ctx.fillStyle='#17434f'; ctx.fill();
  ctx.strokeStyle='#0a1f26'; ctx.lineWidth=1; ctx.stroke();
  ctx.fillStyle = run?'#5df29a':'#44585f'; ctx.beginPath(); ctx.arc(mx0+24*s, cy-6*s, 2*s,0,6.3); ctx.fill();
  // равлик
  const g=ctx.createRadialGradient(x-R*.3,cy-R*.35,R*.1,x,cy,R);
  g.addColorStop(0,'#b9c7d3'); g.addColorStop(1,'#46545f');
  ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,cy,R,0,6.3); ctx.fill();
  ctx.strokeStyle='#16202a'; ctx.lineWidth=1.3; ctx.stroke();
  // патрубки
  rr(x-R-9*s, cy-5.5*s, 12*s, 11*s, 2*s); ctx.fillStyle='#8fa0ad'; ctx.fill(); ctx.stroke();
  rr(x-5.5*s, cy-R-12*s, 11*s, 15*s, 2*s); ctx.fillStyle='#8fa0ad'; ctx.fill(); ctx.stroke();
  rr(x-8*s, cy-R-14*s, 16*s, 5*s, 2*s); ctx.fillStyle='#c4d2de'; ctx.fill(); ctx.stroke();
  // крильчатка
  ctx.save(); ctx.beginPath(); ctx.arc(x,cy,R*.8,0,6.3); ctx.clip();
  ctx.fillStyle='#0d1820'; ctx.fillRect(x-R,cy-R,R*2,R*2);
  ctx.save(); ctx.translate(x,cy); ctx.rotate(run ? t*5 : .4);
  for(let k=0;k<6;k++){
    ctx.rotate(Math.PI/3);
    ctx.fillStyle = k%2 ? '#8fb0c6' : '#7a9bb2';
    ctx.beginPath(); ctx.moveTo(0,0);
    ctx.quadraticCurveTo(R*.36,-R*.26, R*.76,-R*.1);
    ctx.lineTo(R*.76,R*.08);
    ctx.quadraticCurveTo(R*.36,R*.14, 0,R*.1);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  ctx.fillStyle='#cfdae4'; ctx.beginPath(); ctx.arc(x,cy,R*.19,0,6.3); ctx.fill();
  ctx.restore();
  ctx.strokeStyle='rgba(255,255,255,.28)'; ctx.lineWidth=1.4;
  ctx.beginPath(); ctx.arc(x,cy,R*.8,0,6.3); ctx.stroke();
  return [x, cy-R-12*s];
}
function medal(x,y,r){
  // стрічки
  ctx.fillStyle='#b8893a';
  ctx.beginPath(); ctx.moveTo(x-r*.55,y+r*.3); ctx.lineTo(x-r*1.05,y+r*2.1); ctx.lineTo(x-r*.1,y+r*1.6); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x+r*.55,y+r*.3); ctx.lineTo(x+r*1.05,y+r*2.1); ctx.lineTo(x+r*.1,y+r*1.6); ctx.closePath(); ctx.fill();
  // диск
  const g=ctx.createRadialGradient(x-r*.3,y-r*.35,r*.15,x,y,r);
  g.addColorStop(0,'#fff0b8'); g.addColorStop(.55,'#ffcc4d'); g.addColorStop(1,'#b8821a');
  ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,r,0,6.3); ctx.fill();
  ctx.strokeStyle='rgba(90,60,10,.75)'; ctx.lineWidth=1.2; ctx.stroke();
  // зірка
  ctx.fillStyle='#7a5207'; ctx.beginPath();
  for(let k=0;k<10;k++){
    const a2=-Math.PI/2+k*Math.PI/5, rr2=(k%2?r*.26:r*.62);
    const px2=x+Math.cos(a2)*rr2, py2=y+Math.sin(a2)*rr2;
    k?ctx.lineTo(px2,py2):ctx.moveTo(px2,py2);
  }
  ctx.closePath(); ctx.fill();
  // блиск
  const sh=(t*.6)%1;
  ctx.save(); rr(x-r,y-r,r*2,r*2,r); ctx.clip();
  ctx.globalAlpha=.35; ctx.fillStyle='#fff';
  ctx.beginPath(); ctx.moveTo(x-r+sh*r*2.6,y-r); ctx.lineTo(x-r+sh*r*2.6+r*.4,y-r); ctx.lineTo(x-r+sh*r*2.6-r*.5,y+r); ctx.lineTo(x-r+sh*r*2.6-r*.9,y+r); ctx.closePath(); ctx.fill();
  ctx.globalAlpha=1; ctx.restore();
}
function cloud(x,y,a){
  ctx.globalAlpha=a;
  [[-34,8,20],[-12,-6,26],[16,-4,24],[38,8,18],[2,10,24]].forEach(c=>{
    const g=ctx.createRadialGradient(x+c[0],y+c[1]-6,2,x+c[0],y+c[1],c[2]); g.addColorStop(0,'#f1f6fb'); g.addColorStop(1,'#8ea3b8');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x+c[0],y+c[1],c[2],0,6.3); ctx.fill();
  });
  ctx.globalAlpha=1;
}

function frame(ts){
  if(TAB==='stmt'){ requestAnimationFrame(frame); return; }
  try{ draw(ts); }catch(e){ if(!frame.warned){ frame.warned = true; console.error(e); } }
  requestAnimationFrame(frame);
}
function draw(ts){
  t = ts/1000; resize();
  const D = sim(), M = D.M;
  if(S.m > M) setMonth(M,false);
  const step = Math.max(1, Math.ceil(M/120));
  if(playing && ts-lastTick > 900/ +$('#speed').value){
    lastTick = ts;
    if(S.m < M){
      const nxt = Math.min(M, S.m+step);
      const hit = D.negs.find(n => n > S.m && n <= nxt);
      if(hit !== undefined){
        setMonth(hit, true); playing = false; $('#play').textContent = T('play'); negFlash = t;
      } else setMonth(nxt, true);
    } else { playing=false; $('#play').textContent=T('play'); }
  }
  // червоні зони на шкалі часу
  if(marksKey !== D.M+'|'+D.negs.join(',')+'|'+D.out.length){
    marksKey = D.M+'|'+D.negs.join(',')+'|'+D.out.length;
    const seg = [];
    let i2 = 0;
    while(i2 < D.out.length){
      if(D.out[i2].bal < 0){
        let j2 = i2; while(j2+1 < D.out.length && D.out[j2+1].bal < 0) j2++;
        seg.push([i2/D.M*100, (j2+1)/D.M*100]); i2 = j2+1;
      } else i2++;
    }
    let css = 'transparent';
    if(seg.length){
      const parts = []; let at = 0;
      seg.forEach(([a2,b2])=>{ parts.push(`transparent ${at}%`,`transparent ${a2}%`,`#ef6b6b ${a2}%`,`#ef6b6b ${b2}%`); at = b2; });
      parts.push(`transparent ${at}%`,'transparent 100%');
      css = `linear-gradient(to right, ${parts.join(',')})`;
    }
    const mel = document.getElementById('marks'); if(mel) mel.style.background = css;
  }
  const st = D.out[clamp(S.m,0,D.out.length-1)] || D.out[0];
  ctx.clearRect(0,0,W,Hh); scene();

  const k = fresh ? 1 : .06; fresh = false;
  const n = S.incomes.length, np = S.projects.length;
  const flows = S.incomes.map((x,i)=>inflow(x,i,S.m));
  const accs  = S.incomes.map((x,i)=>accrual(x,i,S.m));
  const pcost = S.projects.map(p=>monthlyCost(p,S.m,M));
  const pret  = S.projects.map(p=>monthlyRet(p,S.m));
  const fix = sum(S.fixed)*inflAt(S.m);
  const maxFlow = Math.max(1, ...flows, ...accs, fix, ...pcost, ...pret);
  const wOf = a => a>0 ? 3 + 14*Math.sqrt(a/maxFlow) : 0;
  // розмір агрегата залежить від обсягу, що він качає
  const volS = v => .7 + .55*Math.sqrt(clamp(v/maxFlow,0,1));
  const psI = accs.map(volS), psP = pret.map(volS);
  const uw = Math.max(105, ...S.incomes.map((x,i)=>
    (x.type==='deposit' ? 262 : isPassive(x) ? 202 : 105) * psI[i]));
  const gy = Hh-72, tankH = clamp(Hh*.18,64,150), tankY0 = gy-tankH;
  const lakeH = clamp(Hh*.19,64,152), lakeY1 = tankY0 - clamp(Hh*.14,46,120), lakeY0 = lakeY1-lakeH;
  const shelfY = lakeY0 - clamp(Hh*.075,26,54);
  const lakeX0 = W*.11, lakeW = W*.62;
  const slot = lakeW/Math.max(1,n);
  const s = clamp(Math.min(slot/uw, (shelfY-52)/92), .4, clamp(Hh/520,1,1.6));
  const area = W*.78, tw = Math.max(54, Math.min(150, area/Math.max(1,np)*.72));
  const sx = i => lakeX0 + lakeW*(i+.5)/Math.max(1,n);
  const px = i => lakeX0 + lakeW*(i+1)/(np+1);
  const cxOf = i => area*(i+.5)/Math.max(1,np) + W*.05;
  const hs = clamp(Math.min((area/Math.max(1,np) - tw)/92, tankH/100), .28, .9);
  const hpx = i => cxOf(i) + tw/2 + 40*hs*psP[i];
  const hOutOf = i => gy - 48*hs*psP[i];
  ripples.forEach(r=>{ r.r+=.7; r.life-=.02; });

  /* земля */
  const gg=ctx.createLinearGradient(0,gy,0,Hh); gg.addColorStop(0,'#3a4651'); gg.addColorStop(.12,'#222c36'); gg.addColorStop(1,'#10171e');
  ctx.fillStyle=gg; ctx.fillRect(0,gy,W,Hh-gy);
  ctx.fillStyle='rgba(255,255,255,.18)'; ctx.fillRect(0,gy,W,2);

  /* труби до проєктів і назад */
  S.projects.forEach((p,i)=>{
    const cx = cxOf(i), gap = tankY0-lakeY1;
    if(pcost[i]>0) flow([px(i),lakeY1+4, px(i),lakeY1+gap*.55, cx,tankY0-gap*.45, cx,tankY0+4], wOf(pcost[i]), .28);
    if(pret[i]>0){
      const lx2 = clamp(px(i)+lakeW*.07, lakeX0+20, lakeX0+lakeW-20);
      const gr2 = D.payback[i]>=0 && S.m>=D.payback[i];
      if(gr2) flow([hpx(i),hOutOf(i), hpx(i)+gap*.15,hOutOf(i)-gap*.5, lx2,lakeY1+gap*.7, lx2,lakeY1+3], wOf(pret[i]), .3, 'gold');
      else { const rx = cx + tw*.34;
        flow([rx,tankY0+6, rx+gap*.35,tankY0-gap*.2, lx2,lakeY1+gap*.5, lx2,lakeY1+3], wOf(pret[i]), .3, true); }
    }
  });

  /* озеро */
  disp.lake += ((st.bal>0 ? st.bal/D.lakeMax : 0) - disp.lake)*k;
  const deficit = st.bal < 0;
  const dd = (deficit && D.minBal<0) ? clamp(st.bal/D.minBal, .06, 1) : 0;
  ctx.save();
  if(dd>0) ctx.translate(Math.sin(t*33)*dd*2.4, Math.cos(t*41)*dd*1.9);
  if(dd>0){
    const rg2 = ctx.createRadialGradient(lakeX0+lakeW/2, lakeY0+lakeH/2, lakeH*.3, lakeX0+lakeW/2, lakeY0+lakeH/2, lakeW*.6);
    rg2.addColorStop(0, `rgba(220,50,40,${.1+.09*dd*(1+Math.sin(t*4))/2})`); rg2.addColorStop(1,'rgba(200,40,30,0)');
    ctx.fillStyle=rg2; ctx.fillRect(lakeX0-40, lakeY0-30, lakeW+80, lakeH+60);
  }
  tank(lakeX0,lakeY0,lakeW,lakeH,disp.lake,'L',99,false,false,3);
  if(dd>0){
    rr(lakeX0,lakeY0,lakeW,lakeH,10);
    ctx.fillStyle=`rgba(190,45,35,${.07+.13*dd})`; ctx.fill();
    leaks(lakeX0,lakeY0,lakeW,lakeH,dd);
    rr(lakeX0,lakeY0,lakeW,lakeH,10);
    ctx.strokeStyle=`rgba(255,90,80,${.55+.35*Math.sin(t*5)})`; ctx.lineWidth=2+2.5*dd; ctx.stroke();
  }
  // скільки баланс коштує в сьогоднішніх грошах
  if(+S.inflation>0 && st.bal>0 && st.real<st.bal*.995){
    const ry = lakeY0 + lakeH*(1-clamp(st.real/D.lakeMax,0,1));
    if(ry > lakeY0+8 && ry < lakeY1-3){
      ctx.setLineDash([7,6]); ctx.strokeStyle='rgba(255,206,110,.9)'; ctx.lineWidth=1.6;
      ctx.beginPath(); ctx.moveTo(lakeX0+7, ry); ctx.lineTo(lakeX0+lakeW-7, ry); ctx.stroke(); ctx.setLineDash([]);
      text(T('today')+fmt(st.real), lakeX0+12, ry-6, clamp(W/95,9.5,11.5), 'rgba(255,214,130,.95)','left');
    }
  }
  // ціль
  if(D.goalAmt>0){
    const gyl = lakeY0 + lakeH*(1-clamp(D.goalAmt/D.lakeMax,0,1));
    const done = st.bal >= D.goalAmt, col = done ? '126,236,168' : '255,214,102';
    ctx.setLineDash([9,6]); ctx.lineWidth=2.1; ctx.strokeStyle=`rgba(${col},${done?.95:.78})`;
    ctx.beginPath(); ctx.moveTo(lakeX0+5, gyl); ctx.lineTo(lakeX0+lakeW-5, gyl); ctx.stroke(); ctx.setLineDash([]);
    const fx = lakeX0+lakeW-42, dir = (gyl-lakeY0 < 34) ? 1 : -1, fh = 25, ft = gyl + dir*fh;
    ctx.strokeStyle=`rgba(${col},.95)`; ctx.lineWidth=2.2; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(fx, gyl); ctx.lineTo(fx, ft); ctx.stroke();
    ctx.fillStyle=`rgba(${col},.95)`;
    ctx.beginPath(); ctx.arc(fx, gyl, 2.6, 0, 6.3); ctx.fill();
    const wv = Math.sin(t*3)*2.2, d2 = -dir;
    ctx.beginPath(); ctx.moveTo(fx, ft);
    ctx.quadraticCurveTo(fx+11, ft+wv+d2*2, fx+21, ft+d2*5);
    ctx.quadraticCurveTo(fx+11, ft+wv+d2*9, fx, ft+d2*11);
    ctx.closePath(); ctx.fill();
    const gl = (S.goal.name?S.goal.name+': ':'') + fmt(D.goalAmt) + (done?'  ✓':'');
    text(gl, fx-8, gyl + (dir<0 ? -7 : 13), clamp(W/92,9.5,12), `rgba(${col},1)`, 'right', done);
    if(done && !goalWas) for(let q=0;q<34;q++)
      sparks.push({x:lakeX0+20+Math.random()*(lakeW-40), y:gyl, vx:(Math.random()-.5)*2.2, vy:-1.2-Math.random()*2.4,
                   l:1, fade:.016, col:'255,220,120'});
    goalWas = done;
  } else goalWas = false;
  const sg=ctx.createLinearGradient(0,lakeY1,0,lakeY1+14); sg.addColorStop(0,'#7b8b99'); sg.addColorStop(1,'#2c3844');
  rr(lakeX0-10,lakeY1,lakeW+20,13,4); ctx.fillStyle=sg; ctx.fill();
  if(deficit){
    const fs2 = clamp(W/40,14,22);
    text(T('deficit')+fmt(st.bal), lakeX0+lakeW/2, lakeY0+lakeH/2+6, fs2, `rgba(255,190,185,${.75+.25*Math.sin(t*5)})`,'center',true);
    if(dd>.25) text(T('holes')+Math.min(14,Math.ceil(dd*14)), lakeX0+lakeW/2, lakeY0+lakeH/2+6+fs2, clamp(W/80,10,12), 'rgba(255,150,140,.85)');
  } else {
    text(T('balance')+fmt(st.bal), lakeX0+lakeW/2, lakeY0+lakeH/2+6, clamp(W/40,14,22), '#fff','center',true);
  }
  ctx.restore();
  // банер зупинки
  if(t - negFlash < 3.2){
    const al = Math.min(1, (3.2-(t-negFlash))/.6), fs3 = clamp(W/42,14,22);
    ctx.globalAlpha = al;
    const bw3 = fs3*14, bx3 = lakeX0+lakeW/2-bw3/2, by3 = lakeY0-fs3*2.6;
    rr(bx3, by3, bw3, fs3*1.9, 8); ctx.fillStyle='rgba(120,20,16,.92)'; ctx.fill();
    ctx.strokeStyle='rgba(255,120,100,.9)'; ctx.lineWidth=2; ctx.stroke();
    text(T('negStop'), lakeX0+lakeW/2, by3+fs3*1.3, fs3, '#ffd9d4','center',true);
    ctx.globalAlpha = 1;
  }

  // інфляція випаровує воду
  if(+S.inflation>0 && disp.lake>.03 && sparks.length<170 && Math.random()<clamp(S.inflation/10,0,1)*.55){
    const syf = lakeY0+lakeH*(1-disp.lake);
    sparks.push({x:lakeX0+10+Math.random()*(lakeW-20), y:syf-2, vx:(Math.random()-.5)*.35, vy:-.32-Math.random()*.3,
                 g:-.006, l:1, fade:.02, r:1.7, gr:.2, smoke:true, col:'186,212,236'});
  }

  /* полиця */
  const shg=ctx.createLinearGradient(0,shelfY,0,shelfY+9); shg.addColorStop(0,'#8795a2'); shg.addColorStop(1,'#2b3540');
  rr(lakeX0-14, shelfY, lakeW+28, 9, 3); ctx.fillStyle=shg; ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,.45)'; ctx.lineWidth=1; ctx.stroke();
  for(let k=0;k<3;k++){ const bx=lakeX0+lakeW*(k+.5)/3; ctx.strokeStyle='#46545f'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(bx,shelfY+9); ctx.lineTo(bx,lakeY0); ctx.stroke(); }

  /* доходи: труба + людина */
  while(disp.caps.length<n) disp.caps.push(0); disp.caps.length = n;
  S.incomes.forEach((inc,i)=>{
    const pass = isPassive(inc), wd = wOf(flows[i]);
    const x = clamp(sx(i) - (pass ? (inc.type==='deposit'?56:93) : 32)*s*psI[i], lakeX0+16, lakeX0+lakeW-16);
    const acc = accrual(inc,i,S.m);
    if(wd>0){
      flow([x,shelfY+2, x,shelfY+(lakeY0-shelfY)*.5, x,lakeY0-(lakeY0-shelfY)*.2, x,lakeY0+8], wd, .35);
      flange(x,lakeY0,wd+16);
      // вода падає з труби в бак
      const surfY = lakeY0 + lakeH*(1-clamp(disp.lake,0,1)), mouth = lakeY0+9;
      if(surfY > mouth+2){
        const sw = Math.max(2.2, wd*.62);
        ctx.save(); rr(lakeX0+2, lakeY0+2, lakeW-4, lakeH-4, 9); ctx.clip();
        const jg = ctx.createLinearGradient(x-sw/2,0,x+sw/2,0);
        jg.addColorStop(0,'rgba(36,112,172,.85)'); jg.addColorStop(.42,'rgba(142,214,252,.95)'); jg.addColorStop(1,'rgba(36,112,172,.8)');
        ctx.fillStyle=jg; ctx.beginPath();
        ctx.moveTo(x-sw/2, mouth); ctx.lineTo(x+sw/2, mouth);
        ctx.lineTo(x+sw*.4, surfY); ctx.lineTo(x-sw*.4, surfY); ctx.closePath(); ctx.fill();
        for(let q=0;q<5;q++){
          const u=(t*1.7+q/5)%1, yy = mouth+(surfY-mouth)*u;
          ctx.fillStyle=`rgba(255,255,255,${.45*(1-u*.55)})`;
          ctx.fillRect(x-sw*.17, yy, sw*.34, Math.max(2, sw*.45));
        }
        ctx.fillStyle='rgba(255,255,255,.55)';
        for(let q=0;q<4;q++){
          const u=(t*2.2+q*.27)%1;
          ctx.beginPath(); ctx.arc(x+(q%2?1:-1)*u*sw*2.6, surfY-Math.sin(u*Math.PI)*7, Math.max(.6,1.8*(1-u)), 0, 6.3); ctx.fill();
        }
        ctx.restore();
      }
    }
    if(inc.type==='deposit'){
      const cw = Math.min(44*s, slot*.28), ch = 46*s, cxx = x - 30*s - cw;
      disp.caps[i] += ((st.caps[i]||0)/D.capMax[i] - disp.caps[i])*k;
      tank(cxx, shelfY-ch, cw, ch, disp.caps[i], 'C'+i, i*7+2, true, false, 1.5);
      text(fmt(st.caps[i]||0), cxx+cw/2, shelfY-ch-22, Math.max(9,10*s), '#9fe8dc');
    }
    if(pass) suited(x, shelfY, s, i*1.7, acc>0, 1.4+3.4*Math.sqrt(clamp(acc/maxFlow,0,1)), psI[i]);
    else worker(x, shelfY, s, 2.2+6*Math.sqrt(clamp(flows[i]/maxFlow,0,1)), i*2.3, psI[i]);
    if(wd>0 && ripples.length<90 && Math.random()<.18) ripples.push({key:'L',x:x+(Math.random()-.5)*wd,r:2,life:.8});
    const lx2 = sx(i), ly = shelfY - 92*s - 22;
    text(inc.name, lx2, ly, clamp(12*s+2,10,13), pass?'#cfe0f5':'#d6f1e3');
    const wideL = slot > 185, dep = inc.type==='deposit';
    text('+'+fmt(acc)+T('mo') + (wideL && dep ? ' · '+inc.rate+T('ratePa') : '')
       + (inc.reinvest&&dep?T('toCap'):''), lx2, ly+14, clamp(11*s+2,9,12), pass?'#9fd8ff':'#8cf0bb');
    if(dep && !wideL) text(inc.rate+T('ratePa'), lx2, ly+26, clamp(10*s+1,8.5,11), '#7fbfd8');
  });

  /* постійні витрати: діра в баку */
  if(fix>0){
    const ex = lakeX0+lakeW-6, hy = lakeY1-lakeH*.12, lx = Math.min(W-34, lakeX0+lakeW+W*.17), dx = lx-ex, dy = gy-hy;
    const strength = 1, wd = 1.8 + wOf(fix)*.72;
    const gr=ctx.createLinearGradient(0,gy-2,0,gy+10); gr.addColorStop(0,'#55636f'); gr.addColorStop(1,'#1a232c');
    rr(lx-46,gy-2,92,11,3); ctx.fillStyle=gr; ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,.6)'; ctx.lineWidth=1.5; ctx.beginPath();
    for(let k=1;k<9;k++){ ctx.moveTo(lx-46+k*10.2,gy); ctx.lineTo(lx-46+k*10.2,gy+8); } ctx.stroke();
    if(strength>.02){
      const px2=u=>ex+dx*Math.pow(u,.62), py2=u=>hy+dy*u*u;
      const path=()=>{ ctx.beginPath(); for(let k=0;k<=40;k++){ const u=k/40; k?ctx.lineTo(px2(u),py2(u)):ctx.moveTo(ex,hy); } };
      ctx.globalAlpha=strength; ctx.lineCap='round';
      path(); ctx.setLineDash([]); ctx.strokeStyle='rgba(110,185,232,.85)'; ctx.lineWidth=wd; ctx.stroke();
      path(); ctx.strokeStyle='rgba(190,232,255,.75)'; ctx.lineWidth=wd*.45; ctx.stroke();
      path(); ctx.setLineDash([3,11]); ctx.lineDashOffset=-t*110; ctx.strokeStyle='rgba(255,255,255,.7)'; ctx.lineWidth=Math.max(1.2,wd*.25); ctx.stroke(); ctx.setLineDash([]);
      for(let k=0;k<Math.round(6+wd);k++){
        const u=(hash(k)+t*.9)%1;
        ctx.fillStyle=`rgba(210,238,255,${(.7-.4*u)*clamp(wd/6,.45,1)})`; ctx.beginPath();
        ctx.arc(px2(u)+(hash(k*2+1)-.5)*wd*(1+u*3), py2(u)+(hash(k*3+2)-.5)*wd*(1+u*3), 1+hash(k+11)*1.6,0,6.3); ctx.fill();
      }
      ctx.globalAlpha=1;
      if(sparks.length<150 && Math.random()<strength)
        sparks.push({x:lx+(Math.random()-.5)*wd, y:gy-2, vx:(Math.random()-.5)*2.4, vy:-1-Math.random()*2.4, l:1, col:'200,235,255'});
      ctx.fillStyle=`rgba(150,205,240,${.35*strength})`; ctx.beginPath(); ctx.ellipse(lx,gy-1,24+wd,3,0,0,6.3); ctx.fill();
    }
    ctx.strokeStyle='rgba(255,255,255,.4)'; ctx.lineWidth=1; ctx.beginPath();
    [[-.9,15],[-.2,18],[.7,13],[2.3,16],[3.1,19],[4.2,12]].forEach(a=>{ ctx.moveTo(ex,hy); ctx.lineTo(ex+Math.cos(a[0]*1.3)*a[1], hy+Math.sin(a[0]*1.3)*a[1]); }); ctx.stroke();
    ctx.fillStyle='#04070a'; ctx.beginPath(); ctx.arc(ex,hy,6,0,6.3); ctx.fill(); ctx.strokeStyle='#8d9eac'; ctx.lineWidth=2; ctx.stroke();
    const fs = clamp(W/92, 9.5, 12), mp = Math.min(W - fs*8, ex+dx*.62);
    text(T('fixedOut')+fmt(fix)+T('mo'), mp, hy-44, fs, '#ffc9c9','center',true);
    const fk = inflAt(S.m);
    S.fixed.slice(0,4).forEach((f,k)=> text('−'+fmt((+f.amt||0)*fk)+'  '+f.name, mp, hy-30+k*13, fs-1.5, '#ff9d9d'));
    if(S.m>0 && fk>1.005) text(LANG==='en' ? `today: −${fmt(sum(S.fixed))}/mo · ×${fk.toFixed(2)} inflation` : `сьогодні: −${fmt(sum(S.fixed))}/міс · ×${fk.toFixed(2)} інфляція`, mp, hy-30+Math.min(4,S.fixed.length)*13+2, fs-2, '#c9a3a3');
  }

  /* проєкти */
  while(disp.tanks.length<np) disp.tanks.push(0); disp.tanks.length = np;
  while(grownWas.length<np) grownWas.push(false); grownWas.length = np;
  S.projects.forEach((p,i)=>{
    const cx = cxOf(i), cap = D.spentMax[i], spent = st.spent[i], over = spent>cap+.5;
    const grown = D.payback[i]>=0 && S.m>=D.payback[i];
    disp.tanks[i] += (spent/cap - disp.tanks[i])*k;
    if(pcost[i]>0) flange(cx, tankY0-1, wOf(pcost[i])+16);
    tank(cx-tw/2, tankY0, tw, tankH, disp.tanks[i], i, i*13+3, grown?'gold':true, over, 2.5, true);
    if(grown){
      medal(cx+tw/2-13, tankY0+15, 10);
      // всмоктувальна труба з бака в насос
      const hp2 = hs*psP[i], sy2 = gy - 21*hp2, hx2 = hpx(i);
      ctx.lineCap='butt';
      ctx.strokeStyle='#b4c5d3'; ctx.lineWidth=11*hp2;
      ctx.beginPath(); ctx.moveTo(cx+tw/2-3, sy2); ctx.lineTo(hx2-14*hp2, sy2); ctx.stroke();
      ctx.strokeStyle='#1f2d3a'; ctx.lineWidth=7.5*hp2;
      ctx.beginPath(); ctx.moveTo(cx+tw/2-3, sy2); ctx.lineTo(hx2-14*hp2, sy2); ctx.stroke();
      ctx.strokeStyle='#c69019'; ctx.lineWidth=4.5*hp2;
      ctx.beginPath(); ctx.moveTo(cx+tw/2-3, sy2); ctx.lineTo(hx2-14*hp2, sy2); ctx.stroke();
      ctx.setLineDash([3*hp2,9*hp2]); ctx.lineDashOffset=-t*40;
      ctx.strokeStyle='rgba(255,230,150,.75)'; ctx.lineWidth=1.6*hp2;
      ctx.beginPath(); ctx.moveTo(cx+tw/2-3, sy2); ctx.lineTo(hx2-14*hp2, sy2); ctx.stroke(); ctx.setLineDash([]);
      epump(hx2, gy, hp2, true);
      suitMan(hx2 + 40*hp2 + 18*hs, gy, hs, i*2.1);
      if(!grownWas[i]) for(let q=0;q<30;q++)
        sparks.push({x:cx+(Math.random()-.5)*tw, y:tankY0+4, vx:(Math.random()-.5)*2.4, vy:-1.4-Math.random()*2.4,
                     l:1, fade:.015, col:'255,214,110'});
    }
    grownWas[i] = grown;
    text(p.name+(grown?' ★':''), cx, gy+18, clamp(W/80,11,13), grown?'#ffd98a':'#fff','center',true);
    text(fmt(spent)+' / '+fmt(cap), cx, gy+31, 11, grown?'#e6d9b8':(over?'#ffb4a0':'#c9d8e6'));
    let ly2 = gy+44;
    const dbt = (st.debt&&st.debt[i])||0;
    if(st.inter[i]>0.5 || dbt>0.5){
      const parts = [];
      if(st.inter[i]>0.5) parts.push('% '+fmt(st.inter[i]));
      if(dbt>0.5) parts.push(T('debtL')+fmt(dbt));
      text(parts.join(' · '), cx, ly2, 10, dbt>0.5?'#ffb4a0':'#f6cd62'); ly2+=13;
    }
    if(grown){
      text(T('paidBack')+label(D.payback[i]), cx, ly2, 10, '#ffd98a'); ly2+=12;
      text(T('profit')+'+'+fmt(st.earned[i]-st.spent[i]), cx, ly2, 10, '#7fe0ae');
    } else if(st.earned[i]>0) text(T('returned')+fmt(st.earned[i]), cx, ly2, 10, '#7fe0ae');
    if(pcost[i]>0) text('−'+fmt(pcost[i])+T('mo'), cx+wOf(pcost[i])/2+12, tankY0-30, 10.5, '#f6cd62','left');
    if(pret[i]>0){
      if(grown) text('+'+fmt(pret[i])+T('mo'), hpx(i)+wOf(pret[i])/2+12, hOutOf(i)-46*hs, 10.5, '#ffd98a','left');
      else text('+'+fmt(pret[i])+T('mo'), cx+tw*.34+wOf(pret[i])/2+10, tankY0-34, 10.5, '#7fe0ae','left');
    }
  });

  /* разові витрати */
  while(pending.length){
    const q = pending.pop(), cx = cxOf(q.i), k = Math.min(18, 5+Math.round(q.amt/300));
    for(let j=0;j<k;j++) drops.push({x:cx+(Math.random()-.5)*tw*.45, y:tankY0-60-Math.random()*40, vy:1+Math.random()*2, r:2.5+Math.random()*3, key:q.i});
    labels.push({x:cx, y:tankY0-26, txt:'−'+fmt(q.amt), life:1, col:'#ffe08a'});
  }
  /* разові доходи */
  while(pendInc.length){
    const q = pendInc.pop();
    clouds.push({x:lakeX0+lakeW*(.2+.6*Math.random()), y:Math.max(40, lakeY0-Hh*.1), t0:t, amt:q.amt, name:q.name});
  }
  for(let i=clouds.length-1;i>=0;i--){
    const cl=clouds[i], age=t-cl.t0, dur=3;
    if(age>dur){ clouds.splice(i,1); continue; }
    cloud(cl.x, cl.y, Math.min(1, age/.4, (dur-age)/.5));
    if(age<dur-.6) for(let k=0;k<4;k++) drops.push({x:clamp(cl.x+(Math.random()-.5)*70, lakeX0+8, lakeX0+lakeW-8), y:cl.y+24, vy:8+Math.random()*3, r:1, key:'L', rain:true});
    text('+'+fmt(cl.amt)+' '+cl.name, cl.x, cl.y-34-age*6, 13, '#bff0d4','center',true);
  }
  const surf = k => k==='L' ? lakeY0+lakeH*(1-disp.lake) : tankY0+tankH*(1-(disp.tanks[k]||0));
  for(let i=drops.length-1;i>=0;i--){
    const d=drops[i]; if(!d.rain) d.vy+=.25; d.y+=d.vy;
    if(d.rain){ ctx.strokeStyle='rgba(190,228,255,.75)'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(d.x,d.y-9); ctx.lineTo(d.x,d.y); ctx.stroke(); }
    else { ctx.fillStyle='rgba(205,235,255,.92)'; ctx.beginPath(); ctx.ellipse(d.x,d.y,d.r*.7,d.r*1.25,0,0,6.3); ctx.fill(); }
    if(d.y>=surf(d.key)){ if(!d.rain || Math.random()<.3) ripples.push({key:d.key,x:d.x,r:2,life:1}); drops.splice(i,1); }
  }
  for(let i=sparks.length-1;i>=0;i--){
    const d=sparks[i]; d.vy += (d.g===undefined?.1:d.g); d.x+=d.vx; d.y+=d.vy; d.l-=(d.fade||.035);
    if(d.smoke){
      d.r += d.gr; d.vx *= .99;
      ctx.fillStyle=`rgba(${d.col},${Math.max(0,d.l)*.34})`;
      ctx.beginPath(); ctx.arc(d.x,d.y,d.r,0,6.3); ctx.fill();
    } else {
      ctx.fillStyle=`rgba(${d.col||'200,235,255'},${Math.max(0,d.l)})`;
      ctx.beginPath(); ctx.arc(d.x,d.y,1.7,0,6.3); ctx.fill();
    }
    if(d.l<=0) sparks.splice(i,1);
  }
  for(let i=labels.length-1;i>=0;i--){
    const l=labels[i]; l.y-=.5; l.life-=.012;
    ctx.globalAlpha=Math.max(0,l.life); text(l.txt,l.x,l.y,14,l.col,'center',true); ctx.globalAlpha=1;
    if(l.life<=0) labels.splice(i,1);
  }
  for(let i=ripples.length-1;i>=0;i--) if(ripples[i].life<=0) ripples.splice(i,1);

  /* підсумок */
  const inTot = flows.reduce((a,b)=>a+b,0), prTot = pcost.reduce((a,b)=>a+b,0);
  const retTot = pret.reduce((a,b)=>a+b,0), net = inTot+retTot-fix-prTot;
  const passTot = pret.reduce((a,b,i)=> a + (D.payback[i]>=0 && S.m>=D.payback[i] ? b : 0), 0);
  const recTot = retTot - passTot;
  const capTot = st.caps.reduce((a,b)=>a+b,0);
  let goalTxt = '';
  if(D.goalAmt>0){
    const nm = S.goal.name ? esc(S.goal.name)+': ' : '';
    if(st.bal>=D.goalAmt) goalTxt = `<span>${nm}${T('gReached')}<b style="color:#7fe0ae">${label(D.goalMonth)}</b></span>`;
    else {
      const pct = Math.round(clamp(st.bal/D.goalAmt,0,1)*100);
      const when = D.goalMonth>0 ? ` · ${T('gWhen')} ${label(D.goalMonth)}` : ` · ${T('gNever')}`;
      goalTxt = `<span>${nm}${T('gProgress')}<b style="color:#ffd166">${pct}%${T('gOf')}${fmt(D.goalAmt)}</b>${when}</span>`;
    }
  }
  const negTxt = D.negs.length ? `<span style="color:#ff9d9d">${T('negAt')}<b style="color:#ff9d9d">${label(D.negs[0])}</b></span>` : '';
  const html = `<span>${label(S.m)}</span>${negTxt}${goalTxt}
    <span>${T('sIncome')}: <b style="color:#7fe0ae">+${fmt(inTot)}</b>${T('mo')}</span>
    <span>${T('sFixed')}: <b style="color:#ff9d9d">−${fmt(fix)}</b>${T('mo')}</span>
    <span>${T('sProjects')}: <b style="color:#f2c14e">−${fmt(prTot)}</b>${T('mo')}</span>
    ${recTot>0?`<span>${T('sRecoup')}: <b style="color:#7fe0ae">+${fmt(recTot)}</b>${T('mo')}</span>`:''}
    ${passTot>0?`<span>★ ${T('sPassive')}: <b style="color:#ffd98a">+${fmt(passTot)}</b>${T('mo')}</span>`:''}
    <span>${T('sNet')}: <b style="color:${net>=0?'#7fe0ae':'#ff9d9d'}">${net>=0?'+':''}${fmt(net)}</b>${T('mo')}</span>
    ${+S.inflation>0?`<span>${T('sInfl')}: <b style="color:#ffce6e">${S.inflation}%</b> · ${T('today')}<b style="color:#ffce6e">${fmt(st.real)}</b></span>`:''}
    ${capTot>0?`<span>${T('sCapital')}: <b style="color:#9fe8dc">${fmt(capTot)}</b></span>`:''}
    <span>${T('sOnce')}: <b style="color:#9fd8ff">+${fmt(st.oi)}</b></span>
    <span>${T('sInProj')}: <b>${fmt(st.spent.reduce((a,b)=>a+b,0))}</b></span>
    ${st.paid>0?`<span>${T('sPaid')}: <b style="color:#f6cd62">${fmt(st.paid)}</b></span>`:''}`;
  if(html!==lastStats){ $('#stats').innerHTML = html; lastStats = html; }
}

function renderFlags(){
  document.querySelectorAll('.flag').forEach(b=>b.classList.toggle('on', b.dataset.lang===LANG));
  { const gb = document.getElementById('gearBtn'); if(gb){ gb.title = LANG==='en' ? 'Settings' : 'Налаштування'; gb.setAttribute('aria-label', gb.title); } }
  $('#speedlbl').textContent = T('speed');
  $('#prev').title = T('stPrev'); $('#next').title = T('stNext');
  $('#play').textContent = playing ? T('pause') : T('play');
  $('#mon').textContent = label(S.m);
  document.title = T('app');
}
document.querySelectorAll('.flag').forEach(b=>b.addEventListener('click', ()=>{
  const l = b.dataset.lang; if(l===LANG) return;
  const wasPristine = S.pristine, m = S.m;
  LANG = l; S.lang = l;
  if(wasPristine){ S = demo(); S.lang = l; S.m = clamp(m,0,months()); slider.max = months(); }
  dirty = true; lastStats=''; save(); renderPanel(); renderFlags(); renderTabs(); if(TAB==='stmt') renderStmt();
}));

$('#iofile').addEventListener('change', e=>{
  const f = e.target.files && e.target.files[0]; if(!f) return;
  const r = new FileReader();
  r.onload = () => importText(String(r.result));
  r.onerror = () => ioMsg(T('ioBad'));
  r.readAsText(f);
});

/* ---------- вкладка «Витрати»: стейтменти ---------- */
const SL = {
 uk:{tRiver:'Річка', tStmt:'Витрати', title:'Витрати й доходи', sub:'Усі транзакції з банківських виписок CIBC: чекінг, кредитка, ощадний і TFSA.',
  allM:'Усі місяці', allA:'Усі', allC:'Усі категорії', search:'Пошук: магазин, людина…', showTr:'показувати перекази між своїми рахунками',
  kIn:'Доходи', kOut:'Витрати', kNet:'Різниця', kAvg:'Витрати в середньому', kN:'Транзакцій', perMo:'за місяць', fullM:n=>`за останні ${n} міс.`,
  kInS:'зарплата, перекази від людей, відсотки', kOutS:'без переказів між своїми рахунками', kNetS:'доходи мінус витрати', kNS:'у вибірці',
  cMonth:'Витрати по місяцях', cMonthH:'Стовпчик = місяць, кольори = категорії. Натисни на стовпчик, щоб відкрити місяць.',
  cFlow:'Доходи і витрати', cFlowH:'Скільки прийшло і скільки пішло щомісяця.',
  cCat:'Куди йдуть гроші', cCatH:'Натисни на категорію, щоб відфільтрувати історію.',
  cBal:'Залишки на рахунках', cBalH:'Чекінг і ощадний на кінець місяця, інвестиційні рахунки (TFSA, FHSA, GIC) на кінець кварталу.',
  cTop:'Де витрачаєш найбільше', cTopH:'Магазини й отримувачі за сумою.',
  hist:'Історія операцій', date:'Дата', acct:'Рахунок', desc:'Опис', cat:'Категорія', amt:'Сума',
  more:n=>`Показати ще (${n})`, shown:(a,b)=>`Показано ${a} з ${b}`, sumL:'Разом: ', none:'Нічого не знайдено. Зміни фільтри.',
  other:'Інше', inc:'Доходи', out:'Витрати', chq:'Чекінг', sav:'Ощадний', tfsa:'TFSA',
  apply:'Перенести середні в модель «Річка»', applySure:'Так, замінити доходи, постійні витрати і баланс', applyCancel:'Скасувати',
  applyHint:'Зарплата, постійні витрати і стартовий баланс у «Річці» заміняться середніми з виписок. Проєкти й ціль лишаться.',
  applied:'Готово: модель оновлено з виписок.', salary:'Зарплата (з виписок)', loading:'Завантажую виписки…', loadErr:'Не вдалося завантажити дані виписок.',
  period:(a,b)=>`Період: ${a} — ${b}`, total:'Разом',
  orig:'з виписки', newCat:'+ Нова категорія…', ncPh:'Назва категорії', kOutK:'Рахувати як витрату', kInK:'Рахувати як дохід', kSkipK:'Не рахувати', kAssetK:'Купівля майна (не витрата)', kInhK:'Рахувати як у виписці',
  dupSrc:'Ця категорія вже рахується в іншому рядку, тож витрати порахуються двічі. Видали один із рядків.',
  loanSrc:'платіж з виписок', loanTermH:'Термін рахується сам: за скільки місяців такий платіж погасить суму кредиту.',
  srcT:'Взяти суму з категорії у виписках (середнє за місяць)', pickSrc:'Вибери категорію з виписок…', fromSt:'з виписок', avgN:n=>`середнє за ${n} міс.`, loanCon:'платіж за договором', loanSt:'у виписках', loanCt:'за договором', loanOk:'збігається', loanDiff:d=>`різниця ${d}/міс — перевір суму, % або термін`, toStmt:'не знаю терміну — рахувати його з платежу у виписках', toCon:'знаю умови договору — рахувати платіж з суми, % і терміну', dropFix:'прибрати з постійних витрат', yrSum:'сума за останні 12 міс. виписок', unlinkT:'Відв’язати: сума лишиться, але більше не оновлюватиметься',
  place:'Місце', allP:'Усі місця', cPlace:'Витрати за місцем', cPlaceH:'Місто береться з опису покупки. Натисни на стовпчик, щоб відфільтрувати.',
  selPlace:'Змінити місце…', plT:'Натисни, щоб змінити місце', plEdT:'Місце змінено вручну',
  selN:n=>`Вибрано: ${n}`, selMove:'Перенести в…', selClear:'Зняти вибір', selAllT:'Вибрати всі показані',
  emptyCust:'Тут ще немає платежів. Вибери «Усі категорії», знайди потрібні платежі пошуком, постав біля них галочки і натисни «Перенести в…». Платіж переходить у нову категорію, а не копіюється, тож нічого не рахується двічі.',
  myCats:'Мої категорії:', rules:'Правила:', addCat:'+ Нова категорія', delQ:'Видалити?', noteT:'Додати або змінити примітку', notePh:'Примітка до платежу… (Enter — зберегти, Esc — скасувати)',
  catT:'Натисни, щоб змінити категорію', edT:o=>`Змінено вручну. У виписці: ${o}`,
  bulkQ:(c,m,n)=>`Призначити «${c}» усім операціям «${m}»? Ще ${n} шт., і нові виписки теж.`, bulkYes:'Так, усім', bulkNo:'Лише цю',
  nowTot:'Разом зараз',
  pieT:'На що йдуть гроші по роках', pieH:'Частка кожної категорії у витратах року. Натисни на шматок, щоб відкрити цю категорію за цей рік.',
  rulesH:'Правила: куди автоматично йдуть платежі цього отримувача, і зараз, і з нових виписок. ✍ — правило, яке ти створив сам кнопкою «Так, усім»; решта вивчені з твоїх правок. ✕ — видалити.',
  auto:'авто', autoT:'Правило створене з твоїх правок: усі платежі цього отримувача ти переніс у цю категорію. Видали ✕, якщо не потрібне.',
  allY:'Усі роки', allMY:y=>`Увесь ${y} рік`, yearM:(n,y)=>`за ${n} міс. ${y} року`,
  yStats:'Статистика по роках', yStatsH:'Натисни на рік, щоб відфільтрувати все за цей рік. Жовті позначки — за рік є не всі місяці цього рахунку, тож суми менші за реальні.',
  yY:'Рік', yAsset:'Купівля майна', yAvg:'Витрати / міс', ySave:'Заощаджено', yTop:'Найбільші витрати', yData:'Є даних, міс.',
  impBtn:'Додати виписку (PDF)', impBusy:'⏳ Читаю PDF…', impRes:(n,d)=>`додано <b>${n}</b> нових транзакцій${d?`, ${d} вже були — пропущено`:''}`,
  impUndo:'скасувати цей імпорт', impUndone:'Імпорт скасовано.', impNoLib:'PDF-імпорт працює лише в розширенні Chrome.',
  impTfsa:'виписки TFSA поки не підтримуються', impUnknown:'не схоже на виписку CIBC (чекінг, ощадний чи кредитка)', impFail:'не вдалося прочитати файл',
  syncLocal:'Зміни шифруються на пристрої і синхронізуються.', syncWait:'Підключаюсь до сховища…', syncSlow:'Сховище поки не відповідає. Зміни можуть бути неактуальні.',
  syncCloud:'Зміни зберігаються автоматично й доступні на всіх пристроях.', syncErr:'Не вдалося зберегти останню зміну. Онови сторінку й спробуй ще раз.', syncFull:'Сховище заповнене: нові зміни не зберігаються.'},
 en:{tRiver:'River', tStmt:'Spending', title:'Spending and income', sub:'Every transaction from your CIBC statements: chequing, credit card, savings and TFSA.',
  allM:'All months', allA:'All', allC:'All categories', search:'Search: store, person…', showTr:'show transfers between own accounts',
  kIn:'Income', kOut:'Spending', kNet:'Difference', kAvg:'Average spending', kN:'Transactions', perMo:'per month', fullM:n=>`over the last ${n} months`,
  kInS:'pay, transfers from people, interest', kOutS:'excluding own-account transfers', kNetS:'income minus spending', kNS:'in selection',
  cMonth:'Spending by month', cMonthH:'Each bar is a month, colours are categories. Click a bar to open that month.',
  cFlow:'Income and spending', cFlowH:'How much came in and went out each month.',
  cCat:'Where the money goes', cCatH:'Click a category to filter the history.',
  cBal:'Account balances', cBalH:'Chequing and savings at month end, investment accounts (TFSA, FHSA, GIC) at quarter end.',
  cTop:'Where you spend most', cTopH:'Stores and payees by total.',
  hist:'Transaction history', date:'Date', acct:'Account', desc:'Description', cat:'Category', amt:'Amount',
  more:n=>`Show more (${n})`, shown:(a,b)=>`Showing ${a} of ${b}`, sumL:'Total: ', none:'Nothing found. Change the filters.',
  other:'Other', inc:'Income', out:'Spending', chq:'Chequing', sav:'Savings', tfsa:'TFSA',
  apply:'Copy averages into the River model', applySure:'Yes, replace income, fixed expenses and balance', applyCancel:'Cancel',
  applyHint:'Salary, fixed expenses and starting balance in the River are replaced with averages from the statements. Projects and goal stay.',
  applied:'Done: the model now uses your statements.', salary:'Salary (from statements)', loading:'Loading statements…', loadErr:'Could not load the statement data.',
  period:(a,b)=>`Period: ${a} — ${b}`, total:'Total',
  orig:'from statement', newCat:'+ New category…', ncPh:'Category name', kOutK:'Count as spending', kInK:'Count as income', kSkipK:"Don't count", kAssetK:'Asset purchase (not spending)', kInhK:'Count as in statement',
  dupSrc:'This category is already counted in another row, so the spending is counted twice. Delete one of the rows.',
  loanSrc:'payment from statements', loanTermH:'The term is calculated: how many months this payment needs to pay off the loan amount.',
  srcT:'Take the amount from a statement category (monthly average)', pickSrc:'Pick a statement category…', fromSt:'from statements', avgN:n=>`${n}-month average`, loanCon:'payment per contract', loanSt:'in statements', loanCt:'per contract', loanOk:'matches', loanDiff:d=>`difference ${d}/mo — check amount, rate or term`, toStmt:"don't know the term — compute it from the statement payment", toCon:'know the contract — compute the payment from amount, rate and term', dropFix:'remove from fixed expenses', yrSum:'total over the last 12 months of statements', unlinkT:'Unlink: the amount stays but stops updating',
  place:'Place', allP:'All places', cPlace:'Spending by place', cPlaceH:'The city comes from the purchase description. Click a bar to filter.',
  selPlace:'Change place…', plT:'Click to change the place', plEdT:'Place changed by hand',
  selN:n=>`Selected: ${n}`, selMove:'Move to…', selClear:'Clear selection', selAllT:'Select all shown',
  emptyCust:'No payments here yet. Pick "All categories", find payments with search, tick them and press "Move to…". A payment moves to the new category, it is not copied, so nothing is counted twice.',
  myCats:'My categories:', rules:'Rules:', addCat:'+ New category', delQ:'Delete?', noteT:'Add or edit a note', notePh:'Payment note… (Enter to save, Esc to cancel)',
  catT:'Click to change the category', edT:o=>`Changed by hand. Statement: ${o}`,
  bulkQ:(c,m,n)=>`Set «${c}» for every «${m}» transaction? ${n} more, plus future statements.`, bulkYes:'Yes, all', bulkNo:'Just this one',
  nowTot:'Total now',
  pieT:'Where the money goes, by year', pieH:"Each category's share of the year's spending. Click a slice to open that category for that year.",
  rulesH:'Rules: where payments of this merchant go automatically, now and in new statements. ✍ — a rule you made with «Yes, all»; the rest were learned from your edits. ✕ — delete.',
  auto:'auto', autoT:'Rule learned from your edits: you moved every payment of this merchant to this category. Delete ✕ if not needed.',
  allY:'All years', allMY:y=>`All of ${y}`, yearM:(n,y)=>`over ${n} mo of ${y}`,
  yStats:'Year by year', yStatsH:'Click a year to filter everything to it. Yellow tags mean some months of that account are missing, so totals are lower than real.',
  yY:'Year', yAsset:'Assets bought', yAvg:'Spending / mo', ySave:'Saved', yTop:'Biggest spending', yData:'Data, months',
  impBtn:'Add statement (PDF)', impBusy:'⏳ Reading PDF…', impRes:(n,d)=>`added <b>${n}</b> new transactions${d?`, ${d} already there — skipped`:''}`,
  impUndo:'undo this import', impUndone:'Import undone.', impNoLib:'PDF import works only in the Chrome extension.',
  impTfsa:'TFSA statements are not supported yet', impUnknown:"doesn't look like a CIBC statement (chequing, savings or credit card)", impFail:"couldn't read the file",
  syncLocal:'Changes are encrypted on this device and synced.', syncWait:'Connecting to storage…', syncSlow:'Storage is not answering yet. Changes may be out of date.',
  syncCloud:'Changes save automatically and show on every device.', syncErr:'The last change could not be saved. Reload and try again.', syncFull:'Storage is full: new changes are not saved.'}
};
const ST = (k,...a) => { const v = (SL[LANG]||SL.uk)[k] ?? SL.uk[k] ?? k; return typeof v==='function' ? v(...a) : v; };
const ACCN = {chq:{uk:'Чекінг',en:'Chequing'}, cc:{uk:'Кредитка',en:'Credit card'}, sav:{uk:'Ощадний',en:'Savings'}, tfsa:{uk:'TFSA',en:'TFSA'}};
const CATN = {
  income:{uk:'Зарплата й дохід',en:'Pay & income'}, housing:{uk:'Житло й іпотека',en:'Housing & mortgage'}, utilities:{uk:'Комунальні',en:'Utilities'},
  insurance:{uk:'Страхування',en:'Insurance'}, groceries:{uk:'Продукти',en:'Groceries'}, restaurants:{uk:'Кафе й ресторани',en:'Restaurants'},
  transport:{uk:'Авто й пальне',en:'Car & fuel'}, shopping:{uk:'Покупки',en:'Shopping'}, health:{uk:"Здоров'я",en:'Health'},
  subscriptions:{uk:"Підписки й зв'язок",en:'Subscriptions & phone'}, entertainment:{uk:'Розваги',en:'Entertainment'}, travel:{uk:'Подорожі',en:'Travel'},
  fees:{uk:'Комісії й відсотки',en:'Fees & interest'}, taxes:{uk:'Податки',en:'Taxes'}, people:{uk:'Перекази людям',en:'Transfers to people'},
  cash:{uk:'Готівка',en:'Cash'}, transfer:{uk:'Між своїми рахунками',en:'Own-account transfers'}, investment:{uk:'Інвестиції',en:'Investments'},
  interest_income:{uk:'Відсотки на залишок',en:'Interest earned'}, rent_income:{uk:'Дохід від оренди',en:'Rental income'}, rent:{uk:'Оренда житла',en:'Rent'}, house_down:{uk:'Будинок — перший внесок',en:'House down payment'}, car_buy:{uk:'Машина — покупка',en:'Car purchase'}, other:{uk:'Інше',en:'Other'}};
// правки користувача: edits/<txId> {cat?, note?}, rules/<merchantId> {merchant, cat}, cats/<id> {name, kind}
const M = {edits:{}, rules:{}, cats:{}};
const catName = c => M.cats[c] ? (M.cats[c].name || c) : ((CATN[c]||{})[LANG] || (CATN[c]||{}).uk || c);
const accName = a => (ACCN[a]||{})[LANG] || a;
const SKIP = new Set(['transfer','investment']);
const INC = new Set(['income','interest_income','rent_income','people']);
// купівля майна (будинок, машина): видно в історії, але це не витрата і не дохід — гроші перейшли в річ
const ASSET = new Set(['house_down','car_buy']);
const kindBuiltin = (cat, amt) => SKIP.has(cat) ? 'skip' : ASSET.has(cat) ? 'asset' : (amt>0 && INC.has(cat)) ? 'in' : 'out';
// своя категорія за замовчуванням лише сортує: платіж рахується так само, як за категорією з виписки
const kindOf = t => { const u = M.cats[t.cat];
  if(!u) return kindBuiltin(t.cat, t.amt);
  if(u.kind==='skip') return 'skip';
  if(u.kind==='asset') return 'asset';
  if(u.kind==='in') return t.amt>0 ? 'in' : 'out';
  if(u.kind==='out') return 'out';
  return kindBuiltin(t.cat0, t.amt); };
const PLACES = ['leth','cal','other'];
const PLN = {leth:{uk:'Летбрідж',en:'Lethbridge'}, cal:{uk:'Калгарі',en:'Calgary'}, other:{uk:'Інше',en:'Other'}};
const PLC = {leth:'#338ced', cal:'#e76624', other:'#5d7389'};
const plName = p => (PLN[p]||PLN.other)[LANG] || PLN[p].uk;
const placeOf = desc => /lethbridge/i.test(desc) ? 'leth' : /calgary/i.test(desc) ? 'cal' : 'other';
const catOk = c => !!(c && (CATN[c] || M.cats[c]));
const allCats = () => [...Object.keys(CATN), ...Object.keys(M.cats)].sort((a,b)=>catName(a).localeCompare(catName(b), loc()));
const merchant = desc => desc.replace(/\s*#?\d{2,}.*$/,'').trim() || desc;
function h36(s){ let a = 0x811c9dc5, b = 5381; for(let i=0;i<s.length;i++){ const c = s.charCodeAt(i); a = Math.imul(a^c, 16777619)>>>0; b = (Math.imul(b,33)+c)>>>0; } return a.toString(36)+b.toString(36); }
const PAL = ['#338ced','#e76624','#00a888','#d28e05','#e24d8b','#0aac23','#9887ef'];
const OTHER_COL = '#5d7389';
const loc = () => LANG==='en' ? 'en-CA' : 'uk-UA';
const money = (n, d) => (n<0?'−':'') + Math.abs(n).toLocaleString(loc(), {minimumFractionDigits:d?2:0, maximumFractionDigits:d?2:0}) + ' $';
const mKey = d => d.slice(0,7);
const mLabel = (k, long) => SET.numDates ? (long ? k.slice(5,7)+'.'+k.slice(0,4) : k.slice(5,7)+'.'+k.slice(2,4))
  : new Date(+k.slice(0,4), +k.slice(5,7)-1, 1).toLocaleDateString(loc(), long ? {month:'long', year:'numeric'} : {month:'short', year:'2-digit'});
const dLabel = d => SET.numDates ? d.slice(8,10)+'.'+d.slice(5,7)+'.'+d.slice(0,4)
  : new Date(+d.slice(0,4), +d.slice(5,7)-1, +d.slice(8,10)).toLocaleDateString(loc(), {day:'numeric', month:'short', year:'numeric'});
function setPopHtml(){
  const en = LANG==='en', ex = '2026-03-14';
  const seg = (k, opts) => `<div class="seg">${opts.map(([v,l])=>`<button data-set="${k}" data-v="${v}" class="${String(SET[k])===String(v)?'on':''}">${l}</button>`).join('')}</div>`;
  const prev = SET.numDates;
  SET.numDates = false; const a = dLabel(ex)+' · '+mLabel('2026-03',true); SET.numDates = true; const b = dLabel(ex)+' · '+mLabel('2026-03',true); SET.numDates = prev;
  return `<h4>${en?'Settings':'Налаштування'}</h4>
    <div class="opt"><span>${en?'Dates':'Дати'}</span>
      ${seg('numDates', [[false, en?'Month names':'Назви місяців'], [true, en?'Numbers only':'Лише цифри']])}
      <span class="ex">${en?'Example':'Приклад'}: ${esc(prev ? b : a)}</span></div>`;
}
{ const btn = document.getElementById('gearBtn'), pop = document.getElementById('setPop');
  const open = v => { pop.hidden = !v; btn.setAttribute('aria-expanded', v); if(v) pop.innerHTML = setPopHtml(); };
  btn.title = LANG==='en' ? 'Settings' : 'Налаштування'; btn.setAttribute('aria-label', btn.title);
  btn.addEventListener('click', e=>{ e.stopPropagation(); open(pop.hidden); });
  pop.addEventListener('click', e=>{ e.stopPropagation(); const b = e.target.closest('[data-set]'); if(!b) return;
    const k = b.dataset.set, v = b.dataset.v; SET[k] = v==='true' ? true : v==='false' ? false : v; setSave();
    pop.innerHTML = setPopHtml(); if(TAB==='stmt' && SD) renderStmt();
    renderPanel(); $('#mon').textContent = label(S.m); fresh = true; if(typeof lastStats!=='undefined') lastStats = ''; });
  document.addEventListener('click', ()=>{ if(!pop.hidden) open(false); });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape' && !pop.hidden){ open(false); btn.focus(); } });
}

let TAB = 'river'; try{ TAB = VS.getItem('river-tab') === 'stmt' ? 'stmt' : 'river'; }catch(e){}
let SD = null, SD_ERR = false, SD_LOADING = false, applyArm = false, applyMsg = '';
const CH = {};
const F = {year:'all', month:'all', acct:'all', place:'all', cat:'all', q:'', showTr:false, sort:'d', dir:-1, limit:150};

/* ---------- імпорт PDF-виписок CIBC (працює в розширенні, де є pdf.js) ---------- */
const IKEY = 'river-imported-v1';
let IMP = {tx:[], bal:{chq:[], sav:[]}, files:[]}, IMP_MSG = null, IMP_BUSY = false;
try{ const o = JSON.parse(VS.getItem(IKEY)||'null'); if(o && Array.isArray(o.tx)) IMP = {tx:o.tx, bal:o.bal||{chq:[],sav:[]}, files:o.files||[]}; }catch(e){}
function impSave(){ try{ VS.setItem(IKEY, JSON.stringify(IMP)); }catch(e){} }
const dayN = s => Math.round(Date.parse(s+'T00:00:00Z')/864e5);
// той самий платіж: рахунок, дата і сума до цента (дата у виписці й у даних — та сама, дата операції)
function sameTx(a, b){ return a.a===b.a && a.d===b.d && Math.round(a.amt*100)===Math.round(b.amt*100); }
function mergeImported(j){
  if(!IMP.tx.length && !IMP.files.length) return;
  const base = j.tx.slice(), used = new Set();
  IMP.tx.forEach(t=>{
    const k = base.findIndex((b,i)=>!used.has(i) && sameTx(b,t));
    if(k>=0){ used.add(k); return; }          // уже є в statements.json — не дублювати
    j.tx.push({d:t.d, a:t.a, desc:t.desc, amt:t.amt, cat:t.cat, imp:t.b});
  });
  j.tx.sort((x,y)=> x.d<y.d ? -1 : x.d>y.d ? 1 : 0);
  ['chq','sav'].forEach(a=>{ const have = new Set((j.bal[a]||[]).map(x=>x.month));
    (IMP.bal[a]||[]).forEach(x=>{ if(!have.has(x.month)){ (j.bal[a] = j.bal[a]||[]).push(x); } });
    if(j.bal[a]) j.bal[a].sort((x,y)=>x.month<y.month?-1:1); });
}
const MONS = {jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12,january:1,february:2,march:3,april:4,june:6,july:7,august:8,september:9,october:10,november:11,december:12};
const MON_RE = '(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)';
const pad2 = n => String(n).padStart(2,'0');
const money2 = s => Math.round(parseFloat(String(s).replace(/[$,]/g,''))*100)/100;
const titleCase = s => String(s||'').toLowerCase().replace(/\s+/g,' ').trim().replace(/(^|[\s\-\/(&+])([a-zà-ÿ])/g, (m,a,b)=>a+b.toUpperCase());
const CITIES = ['Lethbridge','Calgary','Coaldale','Taber','Claresholm','Nanton','Medicine Hat','Fort Macleod','Pincher Creek','Raymond','Picture Butte','Cardston','Waterton','Okotoks','High River','Airdrie','Cochrane','Canmore','Banff','Lake Louise','Red Deer','Edmonton','Blackfalds','Castor','Rocky View','Hope','Revelstoke','Victoria','Kamloops','Abbotsford','Sooke','Christina Lake','Creston','Jaffray','Princeton','Langley','Delta','Saanichton','Port Renfrew','Vancouver','Kelowna','Cranbrook','Fernie'];
// мої магазини: шаблон у сирому описі → назва як у даних, категорія, чи дописувати місто
const MERCH = [
 [/CASHIERS/, 'Cashiers - City (debit purchase)', 'housing', false], [/RCSS|SUPERSTORE/, 'Real Canadian Superstore', 'groceries'],
 [/CAVENDISH/, 'Cavendish Farms Centre', 'entertainment'], [/UNITY ?EVENT/, 'UnityEvent Moto Alberta', 'entertainment', false],
 [/RAY'?S NF|\bNF \d|NO ?FRILLS/, 'No Frills', 'groceries'], [/COASTAL CELEBRATION/, 'BC Ferries Coastal Celebration', 'restaurants', false],
 [/\bBCF\b|BC FERRIES/, 'BC Ferries', 'transport', false], [/AUTOMATED PERMIT|PARKING PERMIT/, 'Parking Permit', 'transport'],
 [/WASTE AND RECYCLING|LETHBRIDGE WASTE/, 'Lethbridge Waste and Recycling', 'housing', false],
 [/ENTRANCE GATE|PARK ENTRANCE/, 'Park Entrance Gate', 'travel'],
 [/SAFEWAY/, 'Safeway', 'groceries'], [/BEST BUY/, 'Best Buy', 'shopping'], [/VISIONS/, 'Visions Electronics', 'shopping'], [/TRANSIT/, 'Calgary Transit', 'transport', false],
 [/MILL ?TIRE/, 'Milltire', 'transport'], [/TELEGRA/, 'Telegram', 'subscriptions', false], [/CONSULATE/, 'Consulate', 'other', false],
 [/WAL-?MART|WALMART/, 'Walmart Supercenter', 'groceries'], [/HOME DEPOT/, 'The Home Depot', 'shopping'],
 [/GONZO/, "Gonzo's Esso", 'transport'], [/CIRCLE K/, 'Esso Circle K', 'transport'], [/HUSKY/, 'Esso/Husky', 'transport'],
 [/PETRO-?CAN/, 'Petro-Canada', 'transport'], [/\bSHELL\b/, 'Shell', 'transport'], [/CHEVRON/, 'Chevron', 'transport'],
 [/GAS KING/, 'Gas King', 'transport'], [/SOUTH COUNTRY CO-?OP/, 'South Country Co-op', 'transport'], [/CO-?OP GAS/, 'Co-op Gas Bar', 'transport'],
 [/TEMPO/, 'Tempo', 'transport'], [/\bESSO\b/, 'Esso', 'transport'], [/MAC'?S CONV/, "Mac's Convenience", 'transport'],
 [/CANADIAN TIRE/, 'Canadian Tire', 'shopping'], [/PRINCESS AUTO/, 'Princess Auto', 'shopping'], [/\bRONA/, 'RONA+', 'shopping'],
 [/DOLLARAMA/, 'Dollarama', 'shopping'], [/DOLLAR TREE/, 'Dollar Tree', 'shopping'], [/LOGIC LUMBER/, 'Logic Lumber', 'shopping'],
 [/LOWE'?S/, "Lowe's", 'shopping'], [/STAPLES/, 'Staples', 'shopping'], [/WOLSELEY/, 'Wolseley Canada', 'shopping'], [/GESCAN/, 'Gescan', 'shopping'],
 [/DIGI-?KEY/, 'Digi-Key', 'shopping', false], [/ALIEXPRESS/, 'AliExpress', 'shopping', false], [/SPORT ?CHEK/, 'Sport Chek', 'shopping'],
 [/VALUE VILLAGE/, 'Value Village', 'shopping'], [/\bZARA\b/, 'Zara', 'shopping'], [/MOUNTAIN WAREHOUSE/, 'Mountain Warehouse', 'shopping'],
 [/RED WING/, 'Red Wing Shoes', 'shopping'], [/MARKSMAN/, 'Marksman Guns and Sports', 'shopping'], [/LIQUOR/, 'Liquor', 'shopping'],
 [/7-?ELEVEN/, '7-Eleven', 'shopping'], [/FINESSE/, 'Finesse Flowers', 'shopping', false],
 [/PRIME MEMBER|AMAZON\.CA PRIME|AMAZON PRIME/, 'Amazon Prime Membership', 'subscriptions', false],
 [/AMZN|AMAZON/, 'Amazon.ca Marketplace', 'shopping', false],
 [/\bATCO\b/, 'ATCO Energy', 'utilities', false], [/\bSHAW\b/, 'Shaw Cablesystems', 'subscriptions', false],
 [/FREEDOM MOBILE/, 'Freedom Mobile', 'subscriptions', false], [/\bFIDO\b/, 'Fido Mobile', 'subscriptions', false],
 [/TIM HORTONS/, 'Tim Hortons', 'restaurants'], [/MCDONALD/, "McDonald's", 'restaurants'], [/BOSTON PIZZA/, 'Boston Pizza', 'restaurants'],
 [/DONO SUSHI/, 'Dono Sushi', 'restaurants'], [/MIMI'?S/, "Mimi's Buffet", 'restaurants'], [/VIA CIBO/, 'Via Cibo', 'restaurants'],
 [/WENDY/, "Wendy's", 'restaurants'], [/\bA ?& ?W\b/, 'A&W', 'restaurants'], [/DAIRY QUEEN/, 'Dairy Queen', 'restaurants'],
 [/DENNY/, "Denny's", 'restaurants'], [/POPEYES/, 'Popeyes', 'restaurants'], [/EDO JAPAN/, 'Edo Japan', 'restaurants'],
 [/SKIPTHEDISHES|SKIP THE DISHES/, 'SkipTheDishes', 'restaurants', false], [/UBER ?EATS/, 'Uber Eats', 'restaurants', false],
 [/LASTIVKA/, 'Lastivka Ukrainian Market', 'groceries'], [/POLCAN/, 'Polcan Meat Products', 'groceries'], [/SOBEYS/, 'Sobeys', 'groceries'],
 [/SAVE[- ]?ON[- ]?FOODS/, 'Save-On-Foods', 'groceries'],
 [/T ?& ?T SUPER/, 'T&T Supermarket', 'groceries'], [/KALYNA/, 'Kalyna Store', 'groceries'], [/LAVIN/, 'D&J Lavin Food Service', 'groceries'],
 [/COALDALE BAKERY/, 'Coaldale Bakery', 'groceries', false],
 [/SHOPPERS DRUG/, 'Shoppers Drug Mart', 'health'], [/PHARMACY|DRUG MART|REXALL|LONDON DRUGS/, 'Pharmacy', 'health'],
 [/CINEPLEX/, 'Cineplex', 'entertainment'], [/FAMOUS PLAYER/, 'Famous Players', 'entertainment'], [/EVENTBRITE/, 'Eventbrite', 'entertainment', false],
 [/TICKETMASTER/, 'Ticketmaster', 'entertainment', false], [/GOOGLE \*?PLAY/, 'Google Play', 'entertainment', false], [/BOWLING/, 'Bowling', 'entertainment'],
 [/LETHBRIDGE WASTE/, 'Lethbridge Waste and Recycling', 'housing', false], [/PLANNING ?& ?DESIGN/, 'Planning & Design', 'housing'],
 [/ROTO-?ROOTER/, 'Roto-Rooter', 'housing'],
 [/HONDA/, 'Honda Centre', 'transport'], [/KAL TIRE/, 'Kal Tire', 'transport'], [/POWERSPORTS|CYCLE WORLD/, 'Powersports', 'transport'],
 [/SMARTWASH|CAR WASH/, 'Car Wash', 'transport'], [/PARKING|IMPARK|INDIGO PARK/, 'Parking', 'transport'], [/VEHICLE LICENS/, 'Vehicle Licensing', 'transport'],
 [/MCKILLOP/, 'McKillop Registry', 'transport', false], [/REGISTRY/, 'Registry Services', 'other'], [/\bUBER\b/, 'Uber Trip', 'transport', false],
 [/BC FERRIES/, 'BC Ferries', 'transport', false], [/BARBER/, 'Barbershop', 'other'], [/INTACT/, 'Intact Insurance', 'insurance', false],
 [/WAWANESA/, 'Wawanesa Insurance', 'insurance', false], [/CO-?OPERATORS/, 'Cooperators General Insurance', 'insurance', false],
 [/IMMIGRATION/, 'Immigration Canada Online', 'other', false], [/XOOM/, 'Xoom money transfer', 'people', false], [/PAYPAL/, 'PayPal', 'cash', false],
 [/CAMPGROUND|PARKS\b|PARK ENTRANCE/, 'Parks', 'travel'], [/CITY OF LETHBRIDGE|THE CITY OF LETHBRIDGE/, 'City of Lethbridge', 'utilities', false],
 [/SUSHI|PIZZA|RESTAURANT|GRILL|\bPUB\b|BISTRO|DINER|BURGER|CAFE|COFFEE|BAKERY|EATERY|HOTPOT|BBQ/, null, 'restaurants']
];
// «Spend Categories» CIBC — запасний варіант, якщо магазину немає в словнику
const SPEND = [['Retail and Grocery','shopping'],['Restaurants','restaurants'],['Transportation','transport'],['Hotel, Entertainment and Recreation','entertainment'],
 ['Home and Office Improvement','shopping'],['Personal and Household Expenses','other'],['Professional and Financial Services','other'],['Health and Education','health'],
 ['Cash Advances, Balance Transfers, CIBC GMT','cash'],['Cash Advances, Balance Transfers, CIBC','cash'],['Cash Advances, Balance Transfers','cash'],['Other Transactions','other']];
function cityOf(raw){
  const U = raw.toUpperCase();
  for(const c of CITIES){ if(new RegExp('(?<![A-Z])'+c.toUpperCase()+'(?![A-Z])').test(U)) return c; }
  const m = raw.match(/([A-Za-z][A-Za-z .'-]{2,}?)\s+(AB|BC|SK|MB|ON|QC|NB|NS|PE|NL|YT|NT|NU)$/);
  if(m && !/\d/.test(m[1]) && m[1].trim().split(' ').length<=2) return titleCase(m[1]);
  return '';
}
/* особисті налаштування розбору (імена, рахунки, роботодавець…) — НЕ в коді:
   у розширенні з локального personal.js, у веб-версії — із зашифрованого сховища */
const PCFG = (typeof window!=='undefined' && window.RIVER_PCFG) || {};
const pRe = s => { try{ return s ? new RegExp(s) : null; }catch(e){ return null; } };
const PMERCH = (PCFG.merch||[]).map(m=>[pRe(m[0]), m[1], m[2], m[3]===false ? false : undefined]).filter(m=>m[0]);
const P_EMPLOYER = pRe(PCFG.employerRe), P_SELF = pRe(PCFG.selfRe);
function merchOf(raw){ const U = raw.toUpperCase(); for(const r of PMERCH){ if(r[0].test(U)) return r; } for(const r of MERCH){ if(r[0].test(U)) return r; } return null; }
// сирий опис картки → назва як у моїх даних + категорія
function ccClean(raw, spendCat){
  if(/CITY OF LETHBRIDGE/i.test(raw) && spendCat==='Transportation') return {desc:'City of Lethbridge Parking', cat:'transport'};
  if(/CITY OF LETHBRIDGE/i.test(raw) && spendCat==='Restaurants') return {desc:'City of Lethbridge Concession', cat:'restaurants'};
  const r = merchOf(raw), city = cityOf(raw);
  if(r && r[1]) return {desc: r[1] + (r[3]!==false && city && !r[1].includes(city) ? ' '+city : ''), cat: r[2]};
  let name = raw.replace(/\s+(AB|BC|SK|MB|ON|QC|NB|NS|PE|NL)$/,'').replace(/\b\d{3}-\d{3}-\d{4}\b/g,'').replace(/#\s?\d+/g,'')
    .replace(/\*[A-Z0-9]{6,}/g,'').replace(/\b(SQ|TST|DKC|CKO)\s?\*/g,'').replace(/\b\d{3,}\b/g,'');
  if(city) name = name.replace(new RegExp(city,'i'),'');
  name = titleCase(name.replace(/[*]/g,' ')).replace(/\s+/g,' ').trim();
  const sc = (SPEND.find(s=>s[0]===spendCat)||[])[1];
  return {desc: (name || titleCase(raw)) + (city ? ' '+city : ''), cat: r ? r[2] : (sc || 'other')};
}
// pdf → рядки тексту (групування за y, сортування за x)
async function pdfLines(buf){
  if(!pdfjsLib.GlobalWorkerOptions.workerSrc) pdfjsLib.GlobalWorkerOptions.workerSrc = 'pdf.worker.min.js';
  const doc = await pdfjsLib.getDocument({data: buf, isEvalSupported: false}).promise, out = [];
  for(let p=1; p<=doc.numPages; p++){
    const tc = await (await doc.getPage(p)).getTextContent(), rows = [];
    tc.items.forEach(it=>{ if(!it.str || !it.str.trim()) return;
      const x = it.transform[4], y = it.transform[5];
      let r = rows.find(r=>Math.abs(r.y-y) < 2.5); if(!r){ r = {y, it:[]}; rows.push(r); }
      r.it.push({x, w:it.width||0, s:it.str}); });
    rows.sort((a,b)=>b.y-a.y);
    rows.forEach(r=>{ r.it.sort((a,b)=>a.x-b.x); let s = '', end = -1e9;
      r.it.forEach(i=>{ s += (s && i.x - end > 1.2 ? ' ' : '') + i.s; end = i.x + i.w; });
      out.push(s.replace(/\s+/g,' ').trim()); });
  }
  return out;
}
const ACCT_MAP = PCFG.accounts || {};
// чекінг / ощадний
function parseBank(L){
  const txt = L.join('\n');
  const acc = (txt.match(/\b(\d{2}-\d{5})\b/)||[])[1] || '';
  const a = ACCT_MAP[acc] || (/\bINTEREST\b/.test(txt) && !/\bPAY\b/.test(txt) ? 'sav' : 'chq');
  const pm = txt.match(new RegExp('For '+MON_RE+' (\\d{1,2})(?:, (\\d{4}))? to '+MON_RE+' (\\d{1,2}), (\\d{4})'));
  if(!pm) throw new Error('period');
  const m0 = MONS[pm[1].toLowerCase()], y1 = +pm[6], m1 = MONS[pm[4].toLowerCase()], y0 = pm[3] ? +pm[3] : (m0>m1 ? y1-1 : y1);
  const ymd = (mon, d) => { const m = MONS[mon.toLowerCase()]; const y = (m0>m1 && m>=m0) ? y0 : y1; return y+'-'+pad2(m)+'-'+pad2(+d); };
  const tx = []; let on = false, date = null, bal = null, open = null, close = null, cur = null;
  const lead = new RegExp('^'+MON_RE+' (\\d{1,2})\\b\\s*');
  const flush = () => { if(cur){ tx.push(cur); cur = null; } };
  L.forEach(line=>{
    if(/^Date Description Withdrawals/.test(line)){ on = true; return; }
    if(!on) return;
    if(/^\(continued|^Important:|^Page \d|^10774E|^Transaction details|^CIBC Account Statement/.test(line)){ flush(); if(/^Important:/.test(line)) on = false; return; }
    let s = line; const dm = s.match(lead);
    if(dm){ date = ymd(dm[1], dm[2]); s = s.slice(dm[0].length); }
    const ob = s.match(/^(Opening balance|Balance forward)\s+\$?(-?[\d,]+\.\d{2})$/);
    if(ob){ flush(); bal = money2(ob[2]); if(ob[1]==='Opening balance') open = bal; return; }
    const cb = s.match(/^Closing balance\s+\$?(-?[\d,]+\.\d{2})$/);
    if(cb){ flush(); close = money2(cb[1]); on = false; return; }
    const am = s.match(/^(.*?)\s*(-?[\d,]+\.\d{2})\s+(-?[\d,]+\.\d{2})$/);
    if(am){ flush(); const nb = money2(am[3]), v = money2(am[2]);
      const amt = bal===null ? -v : Math.round((nb - bal)*100)/100; bal = nb;
      cur = {d:date, a, lines:[am[1].trim()], amt, v}; return; }
    if(cur && s) cur.lines.push(s);
  });
  flush();
  const month = y1+'-'+pad2(m1);
  return {a, tx: tx.map(t=>bankClean(t)), bal: (open!==null && close!==null) ? {month, open, close} : null};
}
function bankClean(t){
  const head = t.lines[0].replace(/\s+\d{6,}$/,'').trim().toUpperCase();
  const rest = t.lines.slice(1).filter(l=>!/^\d{6,}$/.test(l.trim()));
  const raw = (head+' '+rest.join(' ')).trim(), R = raw.toUpperCase();
  let desc, cat;
  const ALIAS = PCFG.aliases || {};
  if(/^E-TRANSFER/.test(head)){
    const nm = (rest[0]||'').trim();
    desc = 'E-transfer ' + (/^one-time contact/i.test(nm) ? 'one-time contact' : ALIAS[nm.toUpperCase().replace(/\s/g,'')] || titleCase(nm));
    // особисті правила для переказів: [шаблон, категорія, 'in'|'out'|'' — лише вхідні / вихідні]
    const pr = (PCFG.people||[]).find(p=>{ const re = pRe(p[0]); return re && re.test(R) && (!p[2] || (p[2]==='in' ? t.amt>0 : t.amt<0)); });
    cat = pr ? pr[1] : /GOVERNMENT|CANADA|ALBERTA/.test(R) && t.amt>0 ? 'income' : 'people';
  } else if(/^PAY\b/.test(head)){
    desc = (P_EMPLOYER && P_EMPLOYER.test(R)) ? (PCFG.employerPay || 'Salary pay')
      : titleCase((rest[0]||'').replace(/\bCPT\b/i,'').replace(/\.\s*$/,'').replace(/\./g,'')).replace(/\s+/g,' ').trim() + ' pay';
    cat = 'income';
  } else if(/^DEPOSIT\b/.test(head) && /TPS|GST|CARBON|CANADA|CCB|CAIP/.test(R) && !/TAX REFUND|IMP[OÔ]T/.test(R)){
    desc = /TPS|GST/.test(R) ? 'GST/HST credit' : /CARBON|CAIP/.test(R) ? 'Canada Carbon Rebate' : 'Government of Canada deposit'; cat = 'income';
  } else if(/GLOBAL MONEY TRANSFER/.test(R)){
    const cur = (R.match(/\d[\d.,]*\s+([A-Z]{3})\s*@/)||[])[1]; desc = 'Global Money Transfer' + (cur ? ' ('+cur+')' : ''); cat = 'people';
  } else if(/^WIRE TRANSFER/.test(head) || /^WIRE TRANSFER/.test(R)){
    const cur = (R.match(/\d[\d.,]*\s+([A-Z]{3})\s*@/)||[])[1]; desc = 'Wire transfer' + (t.amt>0?' in':' out') + (cur ? ' ('+cur+')' : '');
    cat = (P_SELF && P_SELF.test(R)) ? 'transfer' : (t.amt>0 ? 'income' : 'people');
  } else if(/^ATM DEPOSIT|^DEPOSIT\b.*\b(IBB|BKNG|BANKING)/.test(R)){
    desc = 'Cash deposit (ATM)'; cat = 'transfer';   // свої гроші з кишені на рахунок — не дохід і не «мінус витрати»
  } else if(/CIBC SECURITIES/.test(R)){ desc = 'CIBC Securities (investment)'; cat = 'investment';
  } else if(/^CORRECTION/.test(head)){ desc = 'Correction'+(/IBB|BRANCH/.test(R)?' (in-branch withdrawal)':''); cat = /IBB|BRANCH/.test(R) ? 'cash' : 'other';
  } else if(/^CREDIT MEMO/.test(head)){ desc = 'Credit memo (fee refund)'; cat = 'fees';
  } else if(/^MDSE RETURN|RETURN\b/.test(head)){
    const payee = rest.join(' ') || head.replace(/^MDSE RETURN\s*/,''), r = merchOf(payee);
    desc = (r && r[1] ? r[1] : titleCase(payee)) + ' (refund)'; cat = r ? r[2] : 'other';
  } else if(/^INTERNET TRANSFER|^TRANSFER/.test(head)){
    const card = R.match(/TO CARD \d{4}\*+(\d{4})/);
    desc = card ? 'Credit card payment (card '+card[1]+')' : (t.amt<0 ? 'Internet transfer out' : 'Internet transfer in'); cat = 'transfer';
  } else if(/^ATM WITHDRAWAL|WITHDRAWAL/.test(head)){
    const loc = (rest[0] || head.replace(/^(ATM )?WITHDRAWAL\s*(IBB)?\s*/,'')).replace(/\bIBB\b/,'');
    desc = (/^ATM/.test(head)?'ATM withdrawal ':'In-branch withdrawal ') + titleCase(loc.replace(/\bBanking Cent(re|er)\b.*$/i,'').replace(/\b[0-9A-Z]{4}$/,'')).trim(); cat = 'cash';
  } else if(/^SERVICE CHARGE/.test(head)){ desc = /MONTHLY/.test(R) ? 'Service charge monthly fee' : 'Service charge'; cat = 'fees';
  } else if(/OVERDRAFT/.test(head)){ desc = /INTEREST/.test(R) ? 'Overdraft interest' : 'Overdraft fee'; cat = 'fees';
  } else if(/^INTEREST|BONUS|SMART INTEREST/.test(head)){ desc = /BONUS|SMART/.test(R) ? 'Smart interest bonus' : 'Interest'; cat = 'interest_income';
  } else if(/TAX REFUND|IMP[OÔ]T/.test(R)){ desc = 'CRA tax refund'; cat = t.amt>0 ? 'income' : 'taxes';
  } else if(/\bFEES?\b/.test(head)){ desc = /IBB|BRANCH/.test(R) ? 'In-branch withdrawal fee' : titleCase(head.replace(/^MEMO\s*-\s*/,'')); cat = 'fees';
  } else {
    const payee = rest.join(' ') || head.replace(/^(RETAIL PURCHASE|VISA DEBIT PURCHASE|VISA DEBIT|POINT OF SALE PURCHASE|DEBIT PURCHASE)\s*/,''), r = merchOf(payee) || merchOf(raw);
    desc = r && r[1] ? r[1] : titleCase(payee.replace(/\b\d{6,}\b/g,'').replace(/#\s?\d+/g,'')).trim();
    if(/VISA DEBIT|DEBIT PURCHASE|POINT OF SALE|PURCHASE/.test(head) && !(r && r[1])) desc += ' (debit purchase)';
    cat = r ? r[2] : 'other';
  }
  if(/\bCRA\b|CANADA REVENUE|RECEIVER GENERAL/.test(R)) cat = t.amt<0 ? 'taxes' : 'income';
  return {d:t.d, a:t.a, desc, amt:t.amt, cat, raw};
}
// кредитка
function parseCC(L){
  const txt = L.join('\n');
  const pm = txt.match(/([A-Z][a-z]+) (\d{1,2}),? (?:(\d{4}) )?to ([A-Z][a-z]+) (\d{1,2}), (\d{4})/);
  if(!pm) throw new Error('period');
  const y1 = +pm[6], m1 = MONS[pm[4].toLowerCase()];
  const ymd = (mon, d) => { const m = MONS[mon.toLowerCase()]; return (m > m1 ? y1-1 : y1)+'-'+pad2(m)+'-'+pad2(+d); };
  const re = new RegExp('^'+MON_RE+' (\\d{1,2}) '+MON_RE+' (\\d{1,2}) (.+?) (-?[\\d,]+\\.\\d{2})$');
  const tx = []; let sec = '';
  const start = new RegExp(MON_RE+' \\d{1,2} '+MON_RE+' \\d{1,2} ');
  L.forEach(line=>{
    const k = line.search(start); if(k>0) line = line.slice(k);   // штрихкод збоку сторінки прилипає до рядка
    if(/^Your payments/.test(line)) sec = 'pay'; else if(/^Your interest/.test(line)) sec = 'int';
    else if(/^Your fees/.test(line)) sec = 'fee'; else if(/^Your new charges and credits/.test(line)) sec = 'chg';
    const m = line.match(re); if(!m || !sec) return;
    let raw = m[5].replace(/[^\x20-\x7E]/g,' ').replace(/\s+/g,' ').trim(), spend = '';
    for(const s of SPEND){ if(raw.endsWith(' '+s[0])){ spend = s[0]; raw = raw.slice(0, -s[0].length).trim(); break; } }
    const v = money2(m[6]), d = ymd(m[1], m[2]);
    let o;
    if(sec==='pay') o = {desc:'Payment Thank You', cat:'transfer', amt:Math.abs(v)};
    else if(sec==='int'){ raw = raw.replace(/\s+\d+(\.\d+)?%$/,''); o = {desc:'Interest - '+titleCase(raw), cat:'fees', amt:-v}; }
    else if(sec==='fee') o = {desc:/ANNUAL/i.test(raw)?'CIBC Annual Fee':/CASH ADVANCE/i.test(raw)?'Cash Advance Fee':titleCase(raw), cat:'fees', amt:-v};
    else if(/CASHBACK|CASH BACK|REMISE EN ARGENT/i.test(raw)) o = {desc:'CIBC Cash Back Redemption', cat:'income', amt:-v};
    else if(/\bFEE\b/i.test(raw)) o = {desc:/ANNUAL/i.test(raw)?'CIBC Annual Fee':/CASH ADV/i.test(raw)?'Cash Advance Fee':titleCase(raw), cat:'fees', amt:-v};
    else if(/CASH ADVANCE|AVANCE DE FONDS/i.test(raw) && !/PAYPAL|XOOM/i.test(raw)) o = {desc:'Cash Advance', cat:'cash', amt:-v};
    else { const c = ccClean(raw, spend); o = {desc: c.desc + (v<0 ? ' (refund)' : ''), cat:c.cat, amt:-v}; }
    tx.push({d, a:'cc', desc:o.desc, amt:Math.round(o.amt*100)/100, cat:o.cat, raw:raw+(spend?' | '+spend:'')});
  });
  return {a:'cc', tx, bal:null};
}
async function importPdfs(files){
  if(typeof pdfjsLib==='undefined'){ IMP_MSG = {err: ST('impNoLib')}; renderStmt(); return; }
  IMP_BUSY = true; IMP_MSG = null; renderStmt();
  const res = [], known = SD ? SD.tx.map(t=>({d:t.d, a:t.a, amt:t.amt})) : [];
  for(const f of files){
    try{
      const L = await pdfLines(new Uint8Array(await f.arrayBuffer())), txt = L.join('\n');
      let r;
      if(/TFSA|Investment Statement|Portfolio/i.test(txt) && !/Transaction details/.test(txt)) { res.push({name:f.name, skip:ST('impTfsa')}); continue; }
      if(/Your new charges and credits|Dividend .*Visa|Your account at a glance/.test(txt)) r = parseCC(L);
      else if(/Transaction details/.test(txt)) r = parseBank(L);
      else { res.push({name:f.name, skip:ST('impUnknown')}); continue; }
      const b = 'b'+Date.now().toString(36)+res.length, used = new Set();
      const all = known.concat(IMP.tx);
      let added = 0, dup = 0;
      r.tx.forEach(t=>{
        if(!t.d){ return; }
        const k = all.findIndex((x,i)=>!used.has(i) && sameTx(x,t));
        if(k>=0){ used.add(k); dup++; return; }
        IMP.tx.push({...t, b}); added++;
      });
      if(r.bal){ const arr = IMP.bal[r.a] = IMP.bal[r.a]||[]; const i = arr.findIndex(x=>x.month===r.bal.month); if(i>=0) arr[i] = r.bal; else arr.push(r.bal); }
      IMP.files.push({b, name:f.name, at:new Date().toISOString(), a:r.a, added, dup});
      res.push({name:f.name, a:r.a, added, dup, b, n:r.tx.length});
    }catch(e){ res.push({name:f.name, skip:ST('impFail')}); }
  }
  impSave(); IMP_BUSY = false; IMP_MSG = {res};
  SD = null; loadStmt();
}
function impUndo(b){
  IMP.tx = IMP.tx.filter(t=>t.b!==b); IMP.files = IMP.files.filter(f=>f.b!==b);
  impSave(); IMP_MSG = {undone:true}; SD = null; loadStmt();
}
function impHtml(){
  const fileBtn = `<button class="chip imp" data-sact="impPick"${IMP_BUSY?' disabled':''}>${IMP_BUSY?ST('impBusy'):'📄 '+ST('impBtn')}</button>`;
  let msg = '';
  if(IMP_MSG && IMP_MSG.err) msg = `<div class="impmsg bad">${esc(IMP_MSG.err)}</div>`;
  else if(IMP_MSG && IMP_MSG.undone) msg = `<div class="impmsg">${ST('impUndone')}</div>`;
  else if(IMP_MSG && IMP_MSG.res) msg = `<div class="impmsg">${IMP_MSG.res.map(r=> r.skip
      ? `<div>⚠ <b>${esc(r.name)}</b> — ${esc(r.skip)}</div>`
      : `<div>✓ <b>${esc(r.name)}</b> (${accName(r.a)}): ${ST('impRes', r.added, r.dup)}${r.added?` <button class="lnkb" data-sact="impUndo" data-b="${r.b}">${ST('impUndo')}</button>`:''}</div>`).join('')}
      <button class="lnkb" data-sact="impClose">OK</button></div>`;
  return fileBtn + msg;
}
function loadStmt(){
  if(SD || SD_LOADING) return;
  SD_LOADING = true;
  Promise.resolve(JSON.parse(JSON.stringify(window.RIVER_BASE || {tx:[], bal:{}}))).then(j=>{
    mergeImported(j);
    const seen = {};
    j.tx.forEach((t,i)=>{ t.i = i; t.m = mKey(t.d); t.cat0 = t.cat; t.place0 = placeOf(t.desc); t.fresh = !!t.nb;
      const base = [t.d, t.a, t.amt, t.desc].join('|'); seen[base] = (seen[base]||0) + 1;
      t.id = 't' + h36(base + '|' + seen[base]); t.mk = 'm' + h36(merchant(t.desc).toLowerCase()); });
    j.months = [...new Set(j.tx.map(t=>t.m))].sort();
    j.years = [...new Set(j.months.map(m=>m.slice(0,4)))].sort();
    j.full = j.months.slice(1, -1);
    // вікно для середніх: по кожному рахунку останні 12 міс. його даних (виписки рахунків зсунуті в часі)
    { const DAY = 864e5, dOf = s => Date.parse(s+'T00:00:00Z'), iso = x => new Date(x).toISOString().slice(0,10);
      const g0 = j.tx.reduce((a,t)=>t.d<a?t.d:a, '9999'), last = {};
      j.tx.forEach(t=>{ if(!last[t.a] || t.d > last[t.a]) last[t.a] = t.d; });
      j.win = {}; let nMax = 1;
      Object.keys(last).forEach(a=>{ const to = dOf(last[a]), yb = new Date(to); yb.setUTCFullYear(yb.getUTCFullYear()-1);
        const from = Math.max(dOf(g0), yb.getTime() + DAY);
        const n = Math.min(12, Math.max(1, Math.round((to - from + DAY)/(30.44*DAY))));
        j.win[a] = {from: iso(from), to: last[a], n}; nMax = Math.max(nMax, n); });
      j.nAvg = nMax;
      j.wt = t => { const w = j.win[t.a]; return w && t.d >= w.from && t.d <= w.to ? 1/w.n : 0; }; }
    j.col = c => { const k = j.topCats.indexOf(c); return k>=0 ? PAL[k] : OTHER_COL; };
    SD = j; applyEdits(); SD_LOADING = false;
    if(learnRules()) applyEdits();
    if(MIGRATE){ MIGRATE = false; SD.months.forEach(m=>dirtyM.add(m)); flushEdits(); }
    if(SRC_OPEN) renderPanel();
    if(TAB==='stmt') renderStmt();
  }).catch(()=>{ SD_ERR = true; SD_LOADING = false; if(TAB==='stmt') renderStmt(); });
}
const baseCat = t => { const r = M.rules[t.mk]; return r && catOk(r.cat) ? r.cat : t.cat0; };
/* правила з моїх правок: якщо всі платежі отримувача я переніс в одну категорію —
   нові платежі цього отримувача (зі старих і майбутніх виписок) підуть туди ж */
const NOLEARN_KEY = 'river-nolearn';
function noLearn(){ try{ return JSON.parse(VS.getItem(NOLEARN_KEY)||'[]'); }catch(e){ return []; } }
function learnRules(){
  if(!SD) return 0;
  const skip = noLearn(), by = {}; let n = 0;
  SD.tx.forEach(t=>{ (by[t.mk] = by[t.mk] || []).push(t); });
  Object.keys(by).forEach(mk=>{
    if(M.rules[mk] || skip.includes(mk)) return;
    const g = by[mk], ec = t => { const e = M.edits[t.id]; return e && catOk(e.cat) ? e.cat : null; };
    const ed = g.filter(ec); if(!ed.length) return;
    const c = ec(ed[0]);
    if(!ed.every(t=>ec(t)===c)) return;                       // правки отримувача суперечать одна одній
    if(!g.filter(t=>!t.imp && !t.fresh).every(t=>ec(t)===c)) return;   // не всі вже знайомі платежі перенесені
    if(ed.length < 2 && ['cash','transfer','people'].includes(ed[0].cat0)) return;      // разовий випадок, не правило
    put('rules', mk, {merchant: merchant(g[0].desc), cat: c, auto: true}); n++;
  });
  return n;
}
function applyEdits(){
  if(!SD) return;
  SD.tx.forEach(t=>{ const e = M.edits[t.id] || {};
    t.cat = catOk(e.cat) ? e.cat : baseCat(t); t.note = typeof e.note==='string' ? e.note : '';
    t.place = PLACES.includes(e.place) ? e.place : t.place0;
    t.k = kindOf(t); t.lc = (t.desc+' '+catName(t.cat)+' '+t.note).toLowerCase(); });
  // кольори прив'язані до категорії (за загальною сумою витрат), не до фільтра
  const tot = {};
  SD.tx.forEach(t=>{ if(t.k==='out') tot[t.cat] = (tot[t.cat]||0) - t.amt; });
  SD.topCats = Object.keys(tot).filter(c=>tot[c]>0).sort((a,b)=>tot[b]-tot[a]).slice(0, PAL.length);
  if(F.cat!=='all' && !catOk(F.cat)) F.cat = 'all';
  syncLinked();
}
/* сховище правок: db артефакту, або VS, якщо db недоступне */
const LKEY = 'river-edits-v1';
let DBH = null, SYNC = 'wait', UI_PENDING = false;
const wchain = {};
function localSave(){ try{ VS.setItem(LKEY, JSON.stringify(M)); }catch(e){} }
function localLoad(){ try{ const o = JSON.parse(VS.getItem(LKEY)||'{}'); ['edits','rules','cats'].forEach(c=>{ if(o[c] && typeof o[c]==='object') M[c] = o[c]; }); }catch(e){} }
function dbWrite(key, val){
  if(!DBH) return;
  wchain[key] = (wchain[key] || Promise.resolve()).then(()=>{ const r = DBH.doc(key); return val ? r.set(val) : r.delete(); })
    .catch(e=>{ SYNC = e && e.code==='quota_exceeded' ? 'full' : 'error'; syncPaint(); });
}
// правки платежів лежать у документах по місяцях (edits/2026-03 → {items:{txId:{cat,note}}}),
// щоб перенесення сотні платежів було кількома записами, а не сотнею
const dirtyM = new Set(); let flushT = 0, MIGRATE = false;
function flushEdits(){
  if(!SD) return;
  dirtyM.forEach(m=>{ const items = {};
    SD.tx.forEach(t=>{ if(t.m===m && M.edits[t.id]) items[t.id] = M.edits[t.id]; });
    dbWrite('edits/' + m, Object.keys(items).length ? {items} : null); });
  dirtyM.clear();
}
function put(c, id, val){
  if(val) M[c][id] = val; else delete M[c][id];
  localSave();
  if(!DBH) return;
  if(c==='edits'){ const t = SD && SD.tx.find(x=>x.id===id); if(!t) return; dirtyM.add(t.m); clearTimeout(flushT); flushT = setTimeout(flushEdits, 250); return; }
  dbWrite(c + '/' + id, val);
}
const editing = () => !!(NOTE_FOR || CAT_FOR || NEWCAT || PLACE_FOR);
function remoteChanged(){
  applyEdits();
  if(TAB!=='stmt' || !SD) return;
  if(editing()){ UI_PENDING = true; syncPaint(); return; }
  renderStmt();
}
function syncPaint(){ const el = $('#syncSt'); if(!el) return;
  el.textContent = ST({local:'syncLocal', wait:'syncWait', slow:'syncSlow', cloud:'syncCloud', error:'syncErr', full:'syncFull'}[SYNC]);
  el.classList.toggle('bad', SYNC==='slow' || SYNC==='error' || SYNC==='full'); }
async function initStore(){
  localLoad();
  let db = null;
  try{ db = (window.claude && window.claude.use) ? await window.claude.use('db') : null; }catch(e){ db = null; }
  if(!db){ SYNC = 'local'; remoteChanged(); return; }
  DBH = db;
  const local = {edits:{...M.edits}, rules:{...M.rules}, cats:{...M.cats}};
  const timer = setTimeout(()=>{ if(SYNC==='wait'){ SYNC = 'slow'; syncPaint(); } }, 10000);
  const firstReal = {};
  ['cats','rules','edits'].forEach(c=>{
    db.collection(c).onSnapshot(snap=>{
      const o = {};
      snap.docs.forEach(d=>{ if(!d.exists) return; const v = d.data();
        if(c==='edits') Object.assign(o, (v && v.items) || {}); else o[d.id] = v; });
      if(!snap.metadata.fromCache && !firstReal[c]){
        firstReal[c] = true; clearTimeout(timer); if(SYNC==='wait' || SYNC==='slow') SYNC = 'cloud';
        // перенести правки, зроблені раніше лише в цьому браузері
        if(snap.empty && Object.keys(local[c]).length){
          if(c==='edits'){ M.edits = local.edits; if(SD){ SD.months.forEach(m=>dirtyM.add(m)); flushEdits(); } else MIGRATE = true; }
          else Object.keys(local[c]).forEach(id=>put(c, id, local[c][id]));
          return;
        }
      }
      M[c] = o; localSave(); remoteChanged();
    }, e=>{ clearTimeout(timer); SYNC = 'error'; syncPaint(); });
  });
}
let NOTE_FOR = null, CAT_FOR = null, NEWCAT = null, BULK = null, DEL_ARM = null, PLACE_FOR = null;
let MC_OPEN = false; try{ MC_OPEN = !!VS.getItem('river-mc-open'); }catch(e){}
function setPlace(ids, p){
  SD.tx.forEach(t=>{ if(!ids.has(t.id)) return;
    const e = {...(M.edits[t.id]||{})};
    if(p===t.place0) delete e.place; else e.place = p;
    put('edits', t.id, Object.keys(e).length ? e : null); });
  PLACE_FOR = null; afterEdit(true);
}
function afterEdit(full){ applyEdits(); UI_PENDING = false; if(full) renderStmt(); else renderTable(fTx()); }
function setTxCat(id, c){
  const t = SD.tx.find(x=>x.id===id); if(!t) return;
  const e = {...(M.edits[id]||{})};
  if(c===baseCat(t)) delete e.cat; else e.cat = c;
  put('edits', id, Object.keys(e).length ? e : null);
  CAT_FOR = null; NEWCAT = null; applyEdits();
  const n = SD.tx.filter(x=>x.mk===t.mk && x.id!==id && x.cat!==c).length;
  BULK = n ? {mk:t.mk, merchant:merchant(t.desc), cat:c, n} : null;
  afterEdit(true);
}
const SEL = new Set();
function moveSel(c){
  SD.tx.forEach(t=>{ if(!SEL.has(t.id)) return;
    const e = {...(M.edits[t.id]||{})};
    if(c===baseCat(t)) delete e.cat; else e.cat = c;
    put('edits', t.id, Object.keys(e).length ? e : null); });
  SEL.clear(); BULK = null; NEWCAT = null; afterEdit(true);
}
let TBL_SHOWN = [];
function paintSel(){
  const bar = $('#selBar'); if(bar) bar.innerHTML = selBarHtml();
  const all = $('#selAll'); if(!all) return;
  const n = TBL_SHOWN.filter(id=>SEL.has(id)).length;
  all.checked = n>0 && n===TBL_SHOWN.length; all.indeterminate = n>0 && n<TBL_SHOWN.length;
}
function selBarHtml(){
  if(!SEL.size) return '';
  return `<div class="bulk"><b>${ST('selN', SEL.size)}</b>
    ${NEWCAT && NEWCAT.sel ? newCatForm() : `<select id="selMove" style="width:auto"><option value="">${ST('selMove')}</option>${allCats().map(c=>`<option value="${c}">${esc(catName(c))}</option>`).join('')}<option value="__new">${ST('newCat')}</option></select>`}
    <select id="selPlace" style="width:auto"><option value="">${ST('selPlace')}</option>${PLACES.map(p=>`<option value="${p}">${plName(p)}</option>`).join('')}</select>
    <button data-sact="selClear">${ST('selClear')}</button></div>`;
}
function saveNote(id, val){
  if(NOTE_FOR!==id) return;
  NOTE_FOR = null;
  const e = {...(M.edits[id]||{})}, v = String(val||'').trim().slice(0, 300);
  if(v) e.note = v; else delete e.note;
  if((M.edits[id]||{}).note !== e.note) put('edits', id, Object.keys(e).length ? e : null);
  afterEdit(UI_PENDING);
}
function saveNewCat(){
  const inp = $('#ncName'), kind = ($('#ncKind')||{}).value || 'inherit';
  const name = inp ? inp.value.trim().slice(0, 40) : '';
  if(!name){ if(inp) inp.focus(); return; }
  let id = allCats().find(c=>catName(c).toLowerCase()===name.toLowerCase());
  if(!id){ id = 'u' + Date.now().toString(36); put('cats', id, {name, kind}); }
  const nc = NEWCAT || {}; NEWCAT = null;
  if(nc.tx) setTxCat(nc.tx, id);
  else if(nc.sel) moveSel(id);
  else { if(nc.filter){ F.cat = id; F.limit = 150; } afterEdit(true); }
}
const newCatForm = () => `<span class="ncf"><input type="text" id="ncName" maxlength="40" placeholder="${ST('ncPh')}" aria-label="${ST('ncPh')}">
  <select id="ncKind"><option value="inherit">${ST('kInhK')}</option><option value="out">${ST('kOutK')}</option><option value="in">${ST('kInK')}</option><option value="skip">${ST('kSkipK')}</option><option value="asset">${ST('kAssetK')}</option></select>
  <button data-sact="ncSave" aria-label="OK">✓</button><button data-sact="ncCancel" aria-label="${ST('applyCancel')}">✕</button></span>`;
function myCatsHtml(){
  const kindL = k => ST(k==='in' ? 'kInK' : k==='skip' ? 'kSkipK' : k==='asset' ? 'kAssetK' : k==='out' ? 'kOutK' : 'kInhK');
  const del = (key, label) => DEL_ARM===key
    ? `<button class="arm" data-sact="delGo" data-key="${key}">${ST('delQ')}</button>`
    : `<button data-sact="delArm" data-key="${key}" aria-label="${esc(label)}">✕</button>`;
  const cats = Object.keys(M.cats).sort((a,b)=>catName(a).localeCompare(catName(b), loc()));
  const rules = Object.keys(M.rules).filter(k=>catOk(M.rules[k].cat));
  const open = MC_OPEN || !!(NEWCAT && !NEWCAT.tx) || !!DEL_ARM;
  const byCat = {}; rules.forEach(k=>{ (byCat[M.rules[k].cat] = byCat[M.rules[k].cat] || []).push(k); });
  const head = `<div class="mcbar">
    <button class="mctog" data-sact="mcTog" aria-expanded="${open}">${open?'▾':'▸'} ${ST('myCats').replace(/:\s*$/,'')} <b>${cats.length}</b> · ${ST('rules').replace(/:\s*$/,'')} <b>${rules.length}</b></button>
    ${NEWCAT && !NEWCAT.tx ? newCatForm() : `<button class="addc" data-sact="addCat">${ST('addCat')}</button>`}
    <span class="sync" id="syncSt"></span></div>`;
  if(!open) return head;
  return head + `<div class="mcbody">
    <div class="mycats">${cats.map(c=>`<span class="uchip">${esc(catName(c))}${M.cats[c].kind && M.cats[c].kind!=='inherit' ? `<span class="k">${kindL(M.cats[c].kind)}</span>` : ''}${del('cats/'+c, catName(c))}</span>`).join('')}</div>
    ${rules.length ? `<div class="hint" style="margin:8px 0 4px">${ST('rulesH')}</div>
      <div class="rgrps">${Object.keys(byCat).sort((a,b)=>byCat[b].length-byCat[a].length).map(c=>`<div class="rgrp"><span class="rcat"><i style="background:${SD.col(c)}"></i>${esc(catName(c))} <span class="dim">←</span></span>
        ${byCat[c].sort((a,b)=>M.rules[a].merchant.localeCompare(M.rules[b].merchant)).map(k=>`<span class="rchip"${M.rules[k].auto?` title="${ST('autoT')}"`:''}>${esc(M.rules[k].merchant)}${M.rules[k].auto?'':' ✍'}${del('rules/'+k, M.rules[k].merchant)}</span>`).join('')}</div>`).join('')}</div>` : ''}
  </div>`;
}
function fTx(ignore){
  const q = F.q.trim().toLowerCase(), ig = new Set([].concat(ignore||[]));
  return SD.tx.filter(t=>
    (ig.has('year') || F.year==='all' || t.m.slice(0,4)===F.year) &&
    (ig.has('month') || F.month==='all' || t.m===F.month) &&
    (F.acct==='all' || t.a===F.acct) &&
    (ig.has('place') || F.place==='all' || t.place===F.place) &&
    (ig.has('cat') || F.cat==='all' || t.cat===F.cat) &&
    (!q || t.lc.includes(q)) &&
    (F.showTr || F.cat===t.cat || t.k!=='skip'));
}
function renderTabs(){
  document.querySelectorAll('.tab').forEach(b=>{ const on = b.dataset.tab===TAB; b.classList.toggle('on', on); b.setAttribute('aria-selected', on);
    b.textContent = ST(b.dataset.tab==='river' ? 'tRiver' : 'tStmt'); });
  const st = TAB==='stmt';
  document.querySelector('.app').classList.toggle('stm', st);
  $('#rivctl').hidden = st; $('#stats').hidden = st; document.querySelector('.wrap').hidden = st; $('#stmt').hidden = !st;
}
function setTab(t){
  TAB = t; try{ VS.setItem('river-tab', t); }catch(e){}
  if(t==='stmt') pausePlay();
  renderTabs();
  if(t==='stmt'){ loadStmt(); renderStmt(); } else { fresh = true; lastStats = ''; }
}
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click', ()=>setTab(b.dataset.tab)));

function renderStmt(){
  const root = $('#stmt');
  if(!SD){ root.innerHTML = `<div class="notice">${SD_ERR ? ST('loadErr') : ST('loading')}</div>`; return; }
  const ae = document.activeElement, focusId = ae && ae.id, caret = ae && ae.selectionStart;
  const cats = [...new Set([...SD.tx.map(t=>t.cat), ...Object.keys(M.cats)])].sort((a,b)=>catName(a).localeCompare(catName(b), loc()));
  const accs = ['all','chq','cc','sav','tfsa'];
  const rows = fTx();
  const inc = rows.filter(t=>t.k==='in').reduce((a,t)=>a+t.amt,0);
  const out = -rows.filter(t=>t.k==='out').reduce((a,t)=>a+t.amt,0);
  if(F.year!=='all' && !SD.years.includes(F.year)) F.year = 'all';
  const yMonths = F.year==='all' ? SD.months : SD.months.filter(m=>m.startsWith(F.year));
  if(F.month!=='all' && !yMonths.includes(F.month)) F.month = 'all';
  const nFull = F.month!=='all' ? 1 : F.year==='all' ? SD.nAvg : yMonths.length;
  const outAvg = F.month!=='all' ? out : F.year==='all' ? -rows.filter(t=>t.k==='out').reduce((a,t)=>a+t.amt*SD.wt(t),0) : out/Math.max(1,yMonths.length);
  const perLbl = F.month!=='all' ? mLabel(F.month,true) : F.year!=='all' ? F.year : '';
  root.innerHTML = `
    <div class="shead"><h1>${ST('title')}</h1><div class="sub">${ST('sub')} ${ST('period', mLabel(SD.months[0],true), mLabel(SD.months[SD.months.length-1],true))}</div></div>
    <div class="sf">
      <select id="sfYear" aria-label="${ST('allY')}"><option value="all">${ST('allY')}</option>${SD.years.slice().reverse().map(y=>`<option value="${y}"${F.year===y?' selected':''}>${y}</option>`).join('')}</select>
      <select id="sfMonth" aria-label="${ST('allM')}"><option value="all">${F.year==='all'?ST('allM'):ST('allMY', F.year)}</option>${yMonths.slice().reverse().map(m=>`<option value="${m}"${F.month===m?' selected':''}>${mLabel(m,true)}</option>`).join('')}</select>
      <span class="chips">${accs.map(a=>`<button class="chip${F.acct===a?' on':''}" data-acct="${a}">${a==='all'?ST('allA'):accName(a)}</button>`).join('')}</span>
      <span class="chips">${['all',...PLACES].map(p=>`<button class="chip${F.place===p?' on':''}" data-place="${p}">${p==='all'?ST('allP'):plName(p)}</button>`).join('')}</span>
      <select id="sfCat" aria-label="${ST('allC')}"><option value="all">${ST('allC')}</option>${cats.map(c=>`<option value="${c}"${F.cat===c?' selected':''}>${esc(catName(c))}</option>`).join('')}<option value="__new">${ST('newCat')}</option></select>
      ${NEWCAT && NEWCAT.filter ? newCatForm() : ''}
      <input type="search" id="sfQ" placeholder="${ST('search')}" value="${esc(F.q)}">
      <label class="chk" style="margin:0"><input type="checkbox" id="sfTr"${F.showTr?' checked':''}>${ST('showTr')}</label>
    </div>
    ${typeof pdfjsLib!=='undefined' ? `<div class="impbar">${impHtml()}<input type="file" id="impFile" accept=".pdf,application/pdf" multiple hidden></div>` : ''}
    <div class="kpis">
      <div class="kpi"><div class="k">${ST('kIn')}</div><div class="v pos">+${money(inc)}</div><div class="s">${ST('kInS')}</div></div>
      <div class="kpi"><div class="k">${ST('kOut')}</div><div class="v neg">−${money(out)}</div><div class="s">${ST('kOutS')}</div></div>
      <div class="kpi"><div class="k">${ST('kNet')}</div><div class="v ${inc-out>=0?'pos':'neg'}">${inc-out>=0?'+':''}${money(inc-out)}</div><div class="s">${ST('kNetS')}</div></div>
      <div class="kpi"><div class="k">${ST('kAvg')}</div><div class="v">${money(outAvg)}</div><div class="s">${ST('perMo')}${F.month!=='all'?'':F.year==='all'?' · '+ST('fullM',nFull):' · '+ST('yearM',nFull,F.year)}</div></div>
      <div class="kpi"><div class="k">${ST('kN')}</div><div class="v">${rows.length.toLocaleString(loc())}</div><div class="s">${ST('kNS')}</div></div>
    </div>
    ${SD.years.length > 1 ? yearStatsHtml() + piesHtml() : ''}
    <div class="g2">
      <div class="pnl"><h3>${ST('cMonth')}${F.year!=='all'?' · '+F.year:''}</h3><div class="hint">${ST('cMonthH')}</div><div class="cbox tall"><canvas id="chMonth" role="img" aria-label="${ST('cMonth')}"></canvas></div></div>
      <div class="pnl"><h3>${ST('cCat')}${perLbl?' · '+perLbl:''}</h3><div class="hint">${ST('cCatH')}</div><div class="cbox tall"><canvas id="chCat" role="img" aria-label="${ST('cCat')}"></canvas></div></div>
    </div>
    <div class="g2">
      <div class="pnl"><h3>${ST('cFlow')}</h3><div class="hint">${ST('cFlowH')}</div><div class="cbox"><canvas id="chFlow" role="img" aria-label="${ST('cFlow')}"></canvas></div></div>
      <div class="pnl"><h3>${ST('cBal')}</h3><div class="hint">${ST('cBalH')}</div>${nowBalHtml()}<div class="cbox"><canvas id="chBal" role="img" aria-label="${ST('cBal')}"></canvas></div></div>
    </div>
    <div class="g2">
      <div class="pnl"><h3>${ST('cTop')}${perLbl?' · '+perLbl:''}</h3><div class="hint">${ST('cTopH')}</div><div class="cbox tall"><canvas id="chTop" role="img" aria-label="${ST('cTop')}"></canvas></div></div>
      <div class="pnl"><h3>${ST('cPlace')}${perLbl?' · '+perLbl:''}</h3><div class="hint">${ST('cPlaceH')}</div><div class="cbox tall"><canvas id="chPlace" role="img" aria-label="${ST('cPlace')}"></canvas></div></div>
    </div>
    <div class="g2">
      <div class="pnl" style="display:flex;flex-direction:column;gap:10px">
        <h3>${ST('apply')}</h3><div class="hint" style="margin:0">${ST('applyHint')}</div>
        <div id="applyPrev" class="notice"></div>
        <div class="apply">${applyArm
          ? `<button class="warn" data-sact="applyGo">${ST('applySure')}</button><button data-sact="applyNo">${ST('applyCancel')}</button>`
          : `<button data-sact="applyArm">${ST('apply')}</button>`}</div>
        ${applyMsg?`<div class="notice" style="color:#7fe0ae">${applyMsg}</div>`:''}
      </div>
      ${riverUseHtml()}
    </div>
    <div class="pnl">
      <div class="tblhead"><h3>${ST('hist')}</h3><span class="notice" id="tblInfo"></span></div>
      ${myCatsHtml()}
      ${BULK ? `<div class="bulk"><span>${esc(ST('bulkQ', catName(BULK.cat), BULK.merchant, BULK.n))}</span><button data-sact="bulkYes">${ST('bulkYes')}</button><button data-sact="bulkNo">${ST('bulkNo')}</button></div>` : ''}
      <div id="selBar"></div>
      <div class="tblwrap"><table class="tx"><thead><tr>
        <th style="width:28px;cursor:default"><input type="checkbox" id="selAll" title="${ST('selAllT')}" aria-label="${ST('selAllT')}"></th>
        ${[['d','date'],['a','acct'],['place','place'],['desc','desc'],['cat','cat'],['amt','amt']].map(([k,l])=>`<th data-sort="${k}"${k==='amt'?' class="amt"':''}>${ST(l)}${F.sort===k?(F.dir>0?' ▲':' ▼'):''}</th>`).join('')}
      </tr></thead><tbody id="txBody"></tbody></table></div>
      <div id="txMore"></div>
    </div>`;
  renderTable(rows);
  renderCharts(rows);
  renderApplyPreview();
  syncPaint();
  if(focusId){ const el = document.getElementById(focusId); if(el){ el.focus(); if(caret!=null && el.setSelectionRange) try{ el.setSelectionRange(caret, caret); }catch(e){} } }
}
function renderTable(rows){
  const key = F.sort, dir = F.dir;
  const sorted = rows.slice().sort((a,b)=>{
    let x = a[key], y = b[key];
    if(key==='a'){ x = accName(x); y = accName(y); }
    if(key==='cat'){ x = catName(x); y = catName(y); }
    if(key==='place'){ x = plName(x); y = plName(y); }
    if(typeof x==='string') return dir * x.localeCompare(y, loc()) || (b.d.localeCompare(a.d));
    return dir * (x - y);
  });
  const shown = sorted.slice(0, F.limit);
  $('#txBody').innerHTML = shown.length ? shown.map(t=>`<tr>
    <td><input type="checkbox" class="rowSel" data-id="${t.id}"${SEL.has(t.id)?' checked':''} aria-label="${esc(t.desc)}"></td>
    <td class="dt dim">${dLabel(t.d)}</td>
    <td><span class="acc">${accName(t.a)}</span></td>
    <td>${PLACE_FOR===t.id
      ? `<select id="plSel" data-id="${t.id}" aria-label="${ST('place')}" style="width:auto;padding:3px 22px 3px 6px;font-size:12.5px;background-position:calc(100% - 14px) 10px,calc(100% - 9px) 10px">${PLACES.map(p=>`<option value="${p}"${p===t.place?' selected':''}>${plName(p)}</option>`).join('')}</select>`
      : `<button class="catb" data-sact="place" data-id="${t.id}" title="${ST('plT')}"><span class="dot" style="background:${PLC[t.place]};border-radius:50%"></span>${plName(t.place)}${t.place!==t.place0?`<span class="ed" title="${ST('plEdT')}">●</span>`:''}</button>`}</td>
    <td>${esc(t.desc)}<button class="ib" data-sact="note" data-id="${t.id}" title="${ST('noteT')}" aria-label="${ST('noteT')}">✎</button>
      ${NOTE_FOR===t.id ? `<div class="noteed"><input type="text" id="noteIn" data-id="${t.id}" maxlength="300" value="${esc(t.note)}" placeholder="${ST('notePh')}"></div>`
        : t.note ? `<div class="note">${esc(t.note)}</div>` : ''}</td>
    <td>${CAT_FOR===t.id
      ? `<select id="catSel" data-id="${t.id}" aria-label="${ST('cat')}">${allCats().map(c=>`<option value="${c}"${c===t.cat?' selected':''}>${esc(catName(c))}${c===t.cat0?' · '+ST('orig'):''}</option>`).join('')}<option value="__new">${ST('newCat')}</option></select>`
      : NEWCAT && NEWCAT.tx===t.id ? newCatForm()
      : `<button class="catb" data-sact="cat" data-id="${t.id}" title="${ST('catT')}"><span class="dot" style="background:${t.k==='skip'?'transparent;border:1px solid '+OTHER_COL:SD.col(t.cat)}"></span>${esc(catName(t.cat))}${t.cat!==t.cat0?`<span class="ed" title="${esc(ST('edT', catName(t.cat0)))}">●</span>`:''}</button>`}</td>
    <td class="amt ${t.amt>0?'pos':''}">${t.amt>0?'+':''}${money(t.amt, true)}</td></tr>`).join('')
    : `<tr><td colspan="7" class="dim" style="padding:18px 8px;white-space:normal">${M.cats[F.cat] ? ST('emptyCust') : ST('none')}</td></tr>`;
  TBL_SHOWN = shown.map(t=>t.id);
  paintSel();
  const net = rows.reduce((a,t)=>a+t.amt,0);
  $('#tblInfo').innerHTML = `${ST('shown', shown.length, rows.length)} · ${ST('sumL')}<b class="${net>=0?'pos':'neg'}">${net>=0?'+':''}${money(net,true)}</b>`;
  $('#txMore').innerHTML = rows.length > F.limit ? `<button class="more" data-sact="more">${ST('more', rows.length - F.limit)}</button>` : '';
}
function chartBase(){
  Chart.defaults.color = '#8fa8c0';
  Chart.defaults.borderColor = 'rgba(143,168,192,.14)';
  Chart.defaults.font.family = 'system-ui,-apple-system,Segoe UI,sans-serif';
  Chart.defaults.font.size = 11;
}
const tipStyle = {backgroundColor:'#0c1f33', borderColor:'#22425f', borderWidth:1, titleColor:'#e8f1fa', bodyColor:'#e8f1fa', footerColor:'#e8f1fa', padding:10, boxPadding:4};
const axMoney = {ticks:{callback:v=>money(v)}, grid:{color:'rgba(143,168,192,.12)'}, border:{display:false}};
function mkChart(id, cfg){
  if(CH[id]) CH[id].destroy();
  const el = document.getElementById(id); if(!el || typeof Chart==='undefined') return;
  CH[id] = new Chart(el, cfg);
}
function renderCharts(rows){
  if(typeof Chart==='undefined') return;
  chartBase();
  const months = F.year==='all' ? SD.months : SD.months.filter(m=>m.startsWith(F.year)), base = fTx('month');
  renderYearChart();
  // 1. витрати по місяцях за категоріями
  const folded = c => SD.topCats.includes(c) ? c : '_other';
  const keys = [...SD.topCats, '_other'];
  const per = {}; keys.forEach(k=>per[k] = months.map(()=>0));
  base.forEach(t=>{ if(t.k==='out') per[folded(t.cat)][months.indexOf(t.m)] -= t.amt; });
  const dsM = keys.filter(k=>per[k].some(v=>Math.abs(v)>0.5)).map(k=>({
    label: k==='_other' ? ST('other') : catName(k), data: per[k].map(v=>Math.round(v*100)/100),
    backgroundColor: months.map(m => F.month==='all' || F.month===m ? (k==='_other'?OTHER_COL:SD.col(k)) : (k==='_other'?OTHER_COL:SD.col(k))+'55'),
    borderColor:'#10263d', borderWidth:{top:2}, borderSkipped:false, borderRadius:0, stack:'s', _k:k}));
  mkChart('chMonth', {type:'bar', data:{labels:months.map(m=>mLabel(m)), datasets:dsM},
    options:{responsive:true, maintainAspectRatio:false, animation:false, interaction:{mode:'index', intersect:false},
      scales:{x:{stacked:true, grid:{display:false}, border:{color:'#22425f'}}, y:{...axMoney, stacked:true}},
      plugins:{legend:{position:'bottom', labels:{boxWidth:10, boxHeight:10, useBorderRadius:true, borderRadius:2}},
        tooltip:{...tipStyle, itemSort:(a,b)=>b.raw-a.raw, filter:i=>Math.abs(i.raw)>0.5,
          callbacks:{label:i=>` ${i.dataset.label}: ${money(i.raw,true)}`, footer:its=>`${ST('total')}: ${money(its.reduce((a,i)=>a+i.raw,0),true)}`}}},
      onClick:(e,els)=>{ if(els.length){ const m = months[els[0].index]; F.month = F.month===m ? 'all' : m; F.limit = 150; renderStmt(); } },
      onHover:(e,els)=>{ e.native.target.style.cursor = els.length ? 'pointer' : 'default'; }}});
  // 2. категорії
  const ct = {};
  rows.forEach(t=>{ if(t.k==='out') ct[t.cat] = (ct[t.cat]||0) - t.amt; });
  const catList = Object.keys(ct).filter(c=>ct[c]>0.5).sort((a,b)=>ct[b]-ct[a]);
  mkChart('chCat', {type:'bar', data:{labels:catList.map(catName), datasets:[{data:catList.map(c=>Math.round(ct[c]*100)/100),
      backgroundColor:catList.map(c=>SD.col(c)), borderRadius:4, borderSkipped:'start', barPercentage:.78, categoryPercentage:.9}]},
    options:{indexAxis:'y', responsive:true, maintainAspectRatio:false, animation:false,
      scales:{x:{...axMoney}, y:{grid:{display:false}, border:{color:'#22425f'}, ticks:{color:'#c9d8e6'}}},
      plugins:{legend:{display:false}, tooltip:{...tipStyle, callbacks:{label:i=>{ const s = catList.reduce((a,c)=>a+ct[c],0); return ` ${money(i.raw,true)} · ${Math.round(i.raw/s*100)}%`; }}}},
      onClick:(e,els)=>{ if(els.length){ const c = catList[els[0].index]; F.cat = F.cat===c ? 'all' : c; F.limit = 150; renderStmt(); } },
      onHover:(e,els)=>{ e.native.target.style.cursor = els.length ? 'pointer' : 'default'; }}});
  // 3. доходи vs витрати
  const inM = months.map(()=>0), outM = months.map(()=>0);
  base.forEach(t=>{ const i = months.indexOf(t.m); if(t.k==='in') inM[i] += t.amt; else if(t.k==='out') outM[i] -= t.amt; });
  mkChart('chFlow', {type:'bar', data:{labels:months.map(m=>mLabel(m)), datasets:[
      {label:ST('inc'), data:inM.map(v=>Math.round(v)), backgroundColor:'#00a888', borderRadius:4, borderSkipped:'start'},
      {label:ST('out'), data:outM.map(v=>Math.round(v)), backgroundColor:'#e76624', borderRadius:4, borderSkipped:'start'}]},
    options:{responsive:true, maintainAspectRatio:false, animation:false, interaction:{mode:'index', intersect:false},
      datasets:{bar:{barPercentage:.8, categoryPercentage:.7}},
      scales:{x:{grid:{display:false}, border:{color:'#22425f'}}, y:{...axMoney, beginAtZero:true}},
      plugins:{legend:{position:'bottom', labels:{boxWidth:10, boxHeight:10}},
        tooltip:{...tipStyle, callbacks:{label:i=>` ${i.dataset.label}: ${money(i.raw)}`, footer:its=>{ const d = (its[0]?.raw||0)-(its[1]?.raw||0); return `${ST('kNet')}: ${d>=0?'+':''}${money(d)}`; }}}}}});
  // 4. залишки
  const bm = k => months.map(m=>{ const r = (SD.bal[k]||[]).find(x=>x.month===m); return r ? r.close : null; });
  const snapM = arr => months.map(m=>{ const s = (arr||[]).filter(x=>x.date.slice(0,7)===m).pop(); return s ? s.value : null; });
  const tfsa = snapM(SD.tfsa), fhsa = snapM(SD.fhsa), gic = snapM(SD.gic);
  const line = (label, data, col) => ({label, data, borderColor:col, backgroundColor:col, borderWidth:2, pointRadius:3, pointHoverRadius:5, spanGaps:true, tension:.25});
  mkChart('chBal', {type:'line', data:{labels:months.map(m=>mLabel(m)), datasets:[
      line(ST('chq'), bm('chq'), '#338ced'), line(ST('sav'), bm('sav'), '#e76624'), line(ST('tfsa'), tfsa, '#00a888'),
      ...(fhsa.some(v=>v!=null) ? [line('FHSA', fhsa, '#9887ef')] : []),
      ...(gic.some(v=>v!=null) ? [line('TFSA GIC', gic, '#f6cd62')] : [])]},
    options:{responsive:true, maintainAspectRatio:false, animation:false, interaction:{mode:'index', intersect:false},
      scales:{x:{grid:{display:false}, border:{color:'#22425f'}}, y:{...axMoney, beginAtZero:true}},
      plugins:{legend:{position:'bottom', labels:{boxWidth:10, boxHeight:10}},
        tooltip:{...tipStyle, filter:i=>i.raw!=null, callbacks:{label:i=>` ${i.dataset.label}: ${money(i.raw,true)}`}}}}});
  // 6. витрати за місцем (без фільтра місця, щоб видно було всі три)
  const pl = {leth:0, cal:0, other:0};
  fTx('place').forEach(t=>{ if(t.k==='out') pl[t.place] -= t.amt; });
  const plSum = PLACES.reduce((a,p)=>a+Math.max(0,pl[p]),0) || 1;
  mkChart('chPlace', {type:'bar', data:{labels:PLACES.map(plName), datasets:[{data:PLACES.map(p=>Math.round(pl[p]*100)/100),
      backgroundColor:PLACES.map(p=>F.place==='all'||F.place===p ? PLC[p] : PLC[p]+'55'), borderRadius:4, borderSkipped:'start', barPercentage:.7, categoryPercentage:.9}]},
    options:{responsive:true, maintainAspectRatio:false, animation:false,
      scales:{x:{grid:{display:false}, border:{color:'#22425f'}, ticks:{color:'#c9d8e6', font:{size:12}}}, y:{...axMoney, beginAtZero:true}},
      plugins:{legend:{display:false}, tooltip:{...tipStyle, callbacks:{label:i=>` ${money(i.raw,true)} · ${Math.round(Math.max(0,i.raw)/plSum*100)}%`}}},
      onClick:(e,els)=>{ if(els.length){ const p = PLACES[els[0].index]; F.place = F.place===p ? 'all' : p; F.limit = 150; renderStmt(); } },
      onHover:(e,els)=>{ e.native.target.style.cursor = els.length ? 'pointer' : 'default'; }}});
  // 5. топ отримувачів
  const mer = {}, merCat = {};
  rows.forEach(t=>{ if(t.k!=='out') return; const n = t.desc.replace(/\s*#?\d{2,}.*$/,'').trim() || t.desc; mer[n] = (mer[n]||0) - t.amt; merCat[n] = merCat[n] || t.cat; });
  const top = Object.keys(mer).filter(n=>mer[n]>0.5).sort((a,b)=>mer[b]-mer[a]).slice(0,12);
  mkChart('chTop', {type:'bar', data:{labels:top.map(n=>n.length>28?n.slice(0,27)+'…':n), datasets:[{data:top.map(n=>Math.round(mer[n]*100)/100),
      backgroundColor:top.map(n=>SD.col(merCat[n])), borderRadius:4, borderSkipped:'start', barPercentage:.78, categoryPercentage:.9}]},
    options:{indexAxis:'y', responsive:true, maintainAspectRatio:false, animation:false,
      scales:{x:{...axMoney}, y:{grid:{display:false}, border:{color:'#22425f'}, ticks:{color:'#c9d8e6'}}},
      plugins:{legend:{display:false}, tooltip:{...tipStyle, callbacks:{title:its=>top[its[0].dataIndex], label:i=>` ${money(i.raw,true)} · ${catName(merCat[top[i.dataIndex]])}`}}},
      onClick:(e,els)=>{ if(els.length){ F.q = top[els[0].index]; F.limit = 150; renderStmt(); } },
      onHover:(e,els)=>{ e.native.target.style.cursor = els.length ? 'pointer' : 'default'; }}});
}
/* статистика по роках */
function yearStats(){
  const rows = fTx(['year','month']), by = {};
  SD.years.forEach(y=>by[y] = {y, inc:0, out:0, asset:0, n:0, cat:{}, acc:{}});
  rows.forEach(t=>{ const r = by[t.m.slice(0,4)]; if(!r) return; r.n++;
    if(t.k==='in') r.inc += t.amt; else if(t.k==='asset') r.asset -= t.amt; else if(t.k==='out'){ r.out -= t.amt; r.cat[t.cat] = (r.cat[t.cat]||0) - t.amt; } });
  // покриття даними: скільки місяців є по кожному рахунку (без фільтрів)
  SD.tx.forEach(t=>{ const r = by[t.m.slice(0,4)]; if(!r) return; (r.acc[t.a] = r.acc[t.a] || new Set()).add(t.m); });
  return SD.years.map(y=>{ const r = by[y], nm = SD.months.filter(m=>m.startsWith(y)).length;
    return {...r, nm, avg: r.out/Math.max(1,nm), top: Object.keys(r.cat).sort((a,b)=>r.cat[b]-r.cat[a]).slice(0,3)}; });
}
function yearStatsHtml(){
  const ys = yearStats().slice().reverse(), en = LANG==='en';
  const SH = en ? {chq:'Chq', cc:'Card', sav:'Sav'} : {chq:'Чек', cc:'Кред', sav:'Ощ'};
  const cov = r => ['chq','cc','sav'].map(a=>{ const n = r.acc[a] ? r.acc[a].size : 0;
    return `<span class="${n<Math.min(12,r.nm)?'cv lo':'cv'}" title="${accName(a)}: ${n} ${en?'mo':'міс.'}">${SH[a]} ${n}</span>`; }).join('');
  return `<div class="pnl ystat">
    <div class="tblhead"><h3>${ST('yStats')}</h3><span class="notice">${ST('yStatsH')}</span></div>
    <div class="g2 ys2">
      <div class="tblwrap"><table class="tx ytab"><thead><tr>
        <th>${ST('yY')}</th><th class="amt">${ST('kIn')}</th><th class="amt">${ST('kOut')}</th><th class="amt">${ST('kNet')}</th><th class="amt">${ST('yAvg')}</th><th class="amt">${ST('ySave')}</th><th class="amt">${ST('yAsset')}</th><th>${ST('yTop')}</th><th>${ST('yData')}</th>
      </tr></thead><tbody>${ys.map(r=>{ const net = r.inc - r.out, sv = r.inc>0 ? Math.round(net/r.inc*100) : null;
        return `<tr class="yrow${F.year===r.y?' on':''}" data-year="${r.y}" tabindex="0">
          <td style="white-space:nowrap"><b>${r.y}</b><div class="dim" style="font-size:11px">${r.nm} ${en?'mo':'міс.'} · ${r.n} ${en?'tx':'тр.'}</div></td>
          <td class="amt pos">+${money(Math.round(r.inc))}</td><td class="amt neg">−${money(Math.round(r.out))}</td>
          <td class="amt ${net>=0?'pos':'neg'}">${net>=0?'+':'−'}${money(Math.round(Math.abs(net)))}</td>
          <td class="amt">${money(Math.round(r.avg))}</td>
          <td class="amt ${sv===null?'dim':sv>=0?'pos':'neg'}">${sv===null?'—':sv+'%'}</td>
          <td class="amt" style="color:#c4b5fd">${r.asset>0.5 ? money(Math.round(r.asset)) : '<span class="dim">—</span>'}</td>
          <td style="font-size:12px">${r.top.map(c=>`<span class="ytop"><i style="background:${SD.col(c)}"></i>${esc(catName(c))}</span>`).join('')}</td>
          <td class="ycov">${cov(r)}</td></tr>`; }).join('')}</tbody></table></div>
      <div class="cbox"><canvas id="chYear" role="img" aria-label="${ST('yStats')}"></canvas></div>
    </div></div>`;
}
/* зараз на рахунках: останні відомі залишки */
function nowBalHtml(){
  const lastB = a => { const b = (SD.bal[a]||[]).slice().sort((x,y)=>x.month<y.month?-1:1).pop(); return b ? {v:b.close, d:b.month} : null; };
  const lastS = arr => { const s = (arr||[]).slice().sort((x,y)=>x.date<y.date?-1:1).pop(); return s ? {v:s.value, d:s.date.slice(0,7)} : null; };
  const items = [[ST('chq'), lastB('chq'), '#338ced'], [ST('sav'), lastB('sav'), '#e76624'], [ST('tfsa'), lastS(SD.tfsa), '#00a888'],
    ['FHSA', lastS(SD.fhsa), '#9887ef'], ['TFSA GIC', lastS(SD.gic), '#f6cd62']].filter(x=>x[1] && x[1].v>0.5);
  const tot = items.reduce((a,x)=>a+x[1].v,0);
  return `<div class="nowbal">${items.map(([n,x,c])=>`<span class="nb" title="${esc(n)} · ${mLabel(x.d,true)}"><i style="background:${c}"></i>${esc(n)} <b>${money(Math.round(x.v))}</b></span>`).join('')}
    <span class="nb tot">${ST('nowTot')} <b>${money(Math.round(tot))}</b></span></div>`;
}
/* кругові діаграми: на що йдуть гроші в кожному році */
function pieData(){
  const rows = fTx(['year','month','cat']), by = {};
  SD.years.forEach(y=>by[y] = {});
  rows.forEach(t=>{ if(t.k!=='out') return; const y = t.m.slice(0,4); if(!by[y]) return; by[y][t.cat] = (by[y][t.cat]||0) - t.amt; });
  return SD.years.map(y=>{ const o = by[y], cats = Object.keys(o).filter(c=>o[c]>0.5).sort((a,b)=>o[b]-o[a]);
    const top = cats.slice(0,8), rest = cats.slice(8).reduce((a,c)=>a+o[c],0);
    const items = top.map(c=>({c, v:o[c]})); if(rest>0.5) items.push({c:'_rest', v:rest});
    return {y, items, total: cats.reduce((a,c)=>a+o[c],0)}; });
}
const PIE_EXTRA = ['#d95f5f','#4fb3bf','#c48bd6','#8fb34f','#d9a05f','#6f8fd9','#b37f5f','#5fd99a'];
function pieCol(c){ if(c==='_rest') return OTHER_COL; const k = SD.topCats.indexOf(c); if(k>=0) return PAL[k];
  let h = 0; for(const ch of c) h = (h*31 + ch.charCodeAt(0))>>>0; return PIE_EXTRA[h % PIE_EXTRA.length]; }
function piesHtml(){
  const ps = pieData().slice().reverse().filter(p=>p.total>0.5);
  return `<div class="pnl"><div class="tblhead"><h3>${ST('pieT')}</h3><span class="notice">${ST('pieH')}</span></div>
    <div class="pies">${ps.map(p=>`<div class="pie${F.year===p.y?' on':''}"><div class="pyr">${p.y} · <span class="neg">−${money(Math.round(p.total))}</span></div><div class="pbox"><canvas id="pie-${p.y}" role="img" aria-label="${ST('pieT')} ${p.y}"></canvas></div>
      <ul class="plist">${p.items.slice(0,5).map(i=>`<li><i style="background:${pieCol(i.c)}"></i><span>${esc(i.c==='_rest'?ST('other'):catName(i.c))}</span><b>${Math.round(i.v/p.total*100)}%</b></li>`).join('')}</ul></div>`).join('')}</div></div>`;
}
function renderPies(){
  pieData().forEach(p=>{
    if(!document.getElementById('pie-'+p.y)) return;
    mkChart('pie-'+p.y, {type:'doughnut', data:{labels:p.items.map(i=>i.c==='_rest'?ST('other'):catName(i.c)),
        datasets:[{data:p.items.map(i=>Math.round(i.v*100)/100), backgroundColor:p.items.map(i=>pieCol(i.c)), borderColor:'#10263d', borderWidth:2, hoverOffset:6}]},
      options:{responsive:true, maintainAspectRatio:false, animation:false, cutout:'58%',
        plugins:{legend:{display:false}, tooltip:{...tipStyle, callbacks:{label:i=>` ${i.label}: ${money(i.raw,true)} · ${Math.round(i.raw/p.total*100)}%`}}},
        onClick:(e,els)=>{ if(!els.length) return; const it = p.items[els[0].index]; F.year = p.y; F.month = 'all'; F.cat = it.c==='_rest' ? 'all' : it.c; F.limit = 150; renderStmt(); },
        onHover:(e,els)=>{ e.native.target.style.cursor = els.length ? 'pointer' : 'default'; }}});
  });
}
function renderYearChart(){
  renderPies();
  if(!document.getElementById('chYear')) return;
  const ys = yearStats();
  mkChart('chYear', {type:'bar', data:{labels:ys.map(r=>r.y), datasets:[
      {label:ST('inc'), data:ys.map(r=>Math.round(r.inc)), backgroundColor:ys.map(r=>F.year==='all'||F.year===r.y?'#00a888':'#00a88855'), borderRadius:4, borderSkipped:'start'},
      {label:ST('out'), data:ys.map(r=>Math.round(r.out)), backgroundColor:ys.map(r=>F.year==='all'||F.year===r.y?'#e76624':'#e7662455'), borderRadius:4, borderSkipped:'start'}]},
    options:{responsive:true, maintainAspectRatio:false, animation:false, interaction:{mode:'index', intersect:false},
      datasets:{bar:{barPercentage:.8, categoryPercentage:.7}},
      scales:{x:{grid:{display:false}, border:{color:'#22425f'}}, y:{...axMoney, beginAtZero:true}},
      plugins:{legend:{position:'bottom', labels:{boxWidth:10, boxHeight:10}},
        tooltip:{...tipStyle, callbacks:{label:i=>` ${i.dataset.label}: ${money(i.raw)}`, footer:its=>{ const d = (its[0]?.raw||0)-(its[1]?.raw||0); return `${ST('kNet')}: ${d>=0?'+':''}${money(d)}`; }}}},
      onClick:(e,els)=>{ if(els.length){ const y = ys[els[0].index].y; F.year = F.year===y ? 'all' : y; F.month = 'all'; F.limit = 150; renderStmt(); } },
      onHover:(e,els)=>{ e.native.target.style.cursor = els.length ? 'pointer' : 'default'; }}});
}
// оновити блок «Що вже є в Річці» після змін у лівій панелі (зі збереженням прокрутки)
function refreshRu(){
  const el = document.getElementById('rupnl'); if(!el || !SD) return;
  const l = el.querySelector('.rulist'), top = l ? l.scrollTop : 0;
  const t = document.createElement('div'); t.innerHTML = riverUseHtml(); const n = t.firstElementChild; if(!n) return;
  el.replaceWith(n); const l2 = n.querySelector('.rulist'); if(l2) l2.scrollTop = top;
}
// які категорії виписок уже використані в Річці
function riverUses(){
  const u = {}, add = (c, w) => { if(c) (u[c] || (u[c] = [])).push(w); };
  const en = LANG==='en';
  S.fixed.forEach(o=>add(o.src, (en?'Fixed: ':'Постійні: ')+o.name));
  S.incomes.forEach(o=>{ if(o.type!=='deposit') add(o.src, (en?'Income: ':'Дохід: ')+o.name); });
  S.projects.forEach(p=>p.costs.forEach(o=>{ if(o.type!=='once') add(o.src, p.name+' → '+(o.name||'')); }));
  return u;
}
function riverUseHtml(){
  const av = catAvgs(); if(!av) return '';
  const en = LANG==='en', u = riverUses();
  const rows = kind => Object.keys(av).filter(c=>av[c][kind]>=1).sort((a,b)=>av[b][kind]-av[a][kind]);
  const outC = rows('out'), inC = rows('in');
  const sum = (list, kind, used) => list.filter(c=>!!u[c]===used).reduce((a,c)=>a+av[c][kind],0);
  const outU = sum(outC,'out',true), outN = sum(outC,'out',false), inU = sum(inC,'in',true), inN = sum(inC,'in',false);
  const pct = (a,b) => Math.round(100*a/Math.max(1,a+b));
  const line = (c, kind) => {
    const used = u[c];
    return `<div class="ru${used?' on':''}">
      <span class="ruI" aria-hidden="true">${used?'✓':'○'}</span>
      <span class="ruN"><b>${esc(catName(c))}</b>${used?`<small>${used.map(esc).join(' · ')}${used.length>1&&kind==='out'?' <em>⚠ '+(en?'counted twice':'рахується двічі')+'</em>':''}</small>`:''}</span>
      <span class="ruV ${kind==='in'?'pos':'neg'}">${kind==='in'?'+':'−'}${money(Math.round(av[c][kind]))}</span>
      ${used?'':`<button class="ruA" data-sact="riverAdd" data-c="${c}" data-kind="${kind}" title="${en?'Add to the River':'Додати в Річку'}">+ ${kind==='in'?(en?'income':'дохід'):(en?'fixed':'постійні')}</button>`}
    </div>`; };
  return `<div class="pnl rupnl" id="rupnl">
    <h3>${en?'What the River uses':'Що вже є в Річці'}</h3>
    <div class="hint" style="margin:0">${en?'Monthly averages by statement category (last 12 mo). ✓ — linked to a row in the River via 📊, ○ — not in the model yet.':'Середні за місяць по категоріях виписок (останні 12 міс.). ✓ — прив’язана до рядка в Річці через 📊, ○ — ще не в моделі.'}</div>
    <div class="rubar"><span>${en?'Spending covered':'Витрати враховано'}: <b>${pct(outU,outN)}%</b> · ${money(Math.round(outU))} ${en?'of':'з'} ${money(Math.round(outU+outN))}${T('mo')}</span>
      <div class="rutrack"><i style="width:${pct(outU,outN)}%"></i></div></div>
    <div class="rubar"><span>${en?'Income covered':'Доходи враховано'}: <b>${pct(inU,inN)}%</b> · ${money(Math.round(inU))} ${en?'of':'з'} ${money(Math.round(inU+inN))}${T('mo')}</span>
      <div class="rutrack in"><i style="width:${pct(inU,inN)}%"></i></div></div>
    <div class="rulist">
      <div class="rusec">${en?'Income':'Доходи'}</div>${inC.map(c=>line(c,'in')).join('')}
      <div class="rusec">${en?'Spending':'Витрати'}</div>${outC.map(c=>line(c,'out')).join('')}
    </div>
  </div>`;
}
function modelFromStatements(){
  const n = SD.nAvg, W = t => SD.wt(t);
  const inFull = SD.tx.filter(t=>W(t)>0);
  const salary = inFull.filter(t=>t.k==='in' && t.cat==='income').reduce((a,t)=>a+t.amt*W(t),0);
  const otherIn = inFull.filter(t=>t.k==='in' && t.cat!=='income').reduce((a,t)=>a+t.amt*W(t),0);
  const ct = {}; inFull.forEach(t=>{ if(t.k==='out') ct[t.cat] = (ct[t.cat]||0) - t.amt*W(t); });
  const fixed = Object.keys(ct).filter(c=>ct[c]>=1).sort((a,b)=>ct[b]-ct[a]).map(c=>({name:catName(c), amt:Math.round(ct[c]), src:c}));
  const last = k => { const a = SD.bal[k]||[]; return a.length ? a[a.length-1].close : 0; };
  return {salary:Math.round(salary), otherIn:Math.round(otherIn), fixed, start:Math.round(last('chq') + last('sav')), n};
}
function renderApplyPreview(){
  const el = $('#applyPrev'); if(!el) return;
  const p = modelFromStatements(), fx = p.fixed.reduce((a,f)=>a+f.amt,0);
  el.innerHTML = `${ST('salary')}: <b class="pos">+${money(p.salary)}</b>${T('mo')}${p.otherIn>0?` · ${ST('inc')} (${LANG==='en'?'other':'інші'}): <b class="pos">+${money(p.otherIn)}</b>${T('mo')}`:''}<br>
    ${T('fixedExp')}: <b class="neg">−${money(fx)}</b>${T('mo')} (${p.fixed.length}) · ${T('startBal')}: <b>${money(p.start)}</b> · ${ST('fullM', p.n)}`;
}
$('#stmt').addEventListener('change', e=>{
  const id = e.target.id;
  if(id==='impFile'){ const fs = [...(e.target.files||[])]; if(fs.length) importPdfs(fs); return; }
  if(id==='sfYear'){ F.year = e.target.value; F.month = 'all'; F.limit = 150; renderStmt(); return; }
  if(id==='sfMonth'){ F.month = e.target.value; F.limit = 150; renderStmt(); }
  else if(id==='sfCat'){
    if(e.target.value==='__new'){ NEWCAT = {filter:true}; renderStmt(); const n = $('#ncName'); if(n) n.focus(); return; }
    F.cat = e.target.value; F.limit = 150; renderStmt(); }
  else if(e.target.classList.contains('rowSel')){ const tid = e.target.dataset.id; if(e.target.checked) SEL.add(tid); else SEL.delete(tid); paintSel(); }
  else if(id==='selAll'){ TBL_SHOWN.forEach(tid=>{ if(e.target.checked) SEL.add(tid); else SEL.delete(tid); }); renderTable(fTx()); }
  else if(id==='selPlace'){ const v = e.target.value; if(!v) return; const ids = new Set(SEL); SEL.clear(); setPlace(ids, v); }
  else if(id==='plSel'){ setPlace(new Set([e.target.dataset.id]), e.target.value); }
  else if(id==='selMove'){
    const v = e.target.value; if(!v) return;
    if(v==='__new'){ NEWCAT = {sel:true}; paintSel(); const n = $('#ncName'); if(n) n.focus(); }
    else moveSel(v);
  }
  else if(id==='sfTr'){ F.showTr = e.target.checked; renderStmt(); }
  else if(id==='catSel'){
    const tx = e.target.dataset.id, v = e.target.value;
    if(v==='__new'){ CAT_FOR = null; NEWCAT = {tx}; renderTable(fTx()); const n = $('#ncName'); if(n) n.focus(); }
    else setTxCat(tx, v);
  }
});
$('#stmt').addEventListener('keydown', e=>{
  const id = e.target.id;
  if(id==='noteIn'){
    if(e.key==='Enter'){ e.preventDefault(); saveNote(e.target.dataset.id, e.target.value); }
    else if(e.key==='Escape'){ NOTE_FOR = null; afterEdit(UI_PENDING); }
  } else if(id==='ncName'){
    if(e.key==='Enter'){ e.preventDefault(); saveNewCat(); }
    else if(e.key==='Escape'){ NEWCAT = null; afterEdit(true); }
  } else if(id==='catSel' && e.key==='Escape'){ CAT_FOR = null; afterEdit(UI_PENDING); }
  else if(id==='plSel' && e.key==='Escape'){ PLACE_FOR = null; afterEdit(UI_PENDING); }
});
$('#stmt').addEventListener('focusout', e=>{
  const id = e.target.id;
  if(id==='noteIn'){ saveNote(e.target.dataset.id, e.target.value); }
  else if(id==='catSel' && CAT_FOR===e.target.dataset.id){ CAT_FOR = null; afterEdit(UI_PENDING); }
  else if(id==='plSel' && PLACE_FOR===e.target.dataset.id){ PLACE_FOR = null; afterEdit(UI_PENDING); }
});
let qTimer = 0;
$('#stmt').addEventListener('input', e=>{
  if(e.target.id!=='sfQ') return;
  F.q = e.target.value; F.limit = 150;
  clearTimeout(qTimer); qTimer = setTimeout(renderStmt, 220);
});
const pickYear = y => { F.year = F.year===y ? 'all' : y; F.month = 'all'; F.limit = 150; renderStmt(); };
$('#stmt').addEventListener('keydown', e=>{ const yr = e.target.closest && e.target.closest('tr.yrow'); if(yr && (e.key==='Enter' || e.key===' ')){ e.preventDefault(); pickYear(yr.dataset.year); } });
$('#stmt').addEventListener('click', e=>{
  const yr = e.target.closest('tr.yrow'); if(yr){ pickYear(yr.dataset.year); return; }
  const b = e.target.closest('button, th'); if(!b) return;
  if(b.dataset.acct){ F.acct = b.dataset.acct; F.limit = 150; renderStmt(); return; }
  if(b.dataset.place){ F.place = b.dataset.place; F.limit = 150; renderStmt(); return; }
  if(b.dataset.sort){ const k = b.dataset.sort; if(F.sort===k) F.dir = -F.dir; else { F.sort = k; F.dir = (k==='d'||k==='amt') ? -1 : 1; } renderStmt(); return; }
  const a = b.dataset.sact; if(!a) return;
  if(a==='more'){ F.limit += 200; renderTable(fTx()); return; }
  if(a==='note'){ NOTE_FOR = b.dataset.id; CAT_FOR = null; renderTable(fTx()); const n = $('#noteIn'); if(n){ n.focus(); n.setSelectionRange(n.value.length, n.value.length); } return; }
  if(a==='place'){ PLACE_FOR = b.dataset.id; CAT_FOR = null; renderTable(fTx()); const s = $('#plSel'); if(s){ s.focus(); try{ s.showPicker(); }catch(err){} } return; }
  if(a==='cat'){ CAT_FOR = b.dataset.id; NEWCAT = null; PLACE_FOR = null; renderTable(fTx()); const s = $('#catSel'); if(s){ s.focus(); try{ s.showPicker(); }catch(err){} } return; }
  if(a==='ncSave'){ saveNewCat(); return; }
  if(a==='selClear'){ SEL.clear(); NEWCAT = null; renderTable(fTx()); return; }
  if(a==='ncCancel'){ NEWCAT = null; afterEdit(true); return; }
  if(a==='addCat'){ NEWCAT = {tx:null}; renderStmt(); const n = $('#ncName'); if(n) n.focus(); return; }
  if(a==='bulkNo'){ BULK = null; renderStmt(); return; }
  if(a==='bulkYes' && BULK){
    const {mk, merchant:mer, cat} = BULK; BULK = null;
    put('rules', mk, {merchant:mer, cat});
    SD.tx.forEach(t=>{ if(t.mk===mk && M.edits[t.id] && M.edits[t.id].cat){ const e = {...M.edits[t.id]}; delete e.cat; put('edits', t.id, Object.keys(e).length ? e : null); } });
    afterEdit(true); return;
  }
  if(a==='delArm'){ DEL_ARM = b.dataset.key; renderStmt(); return; }
  if(a==='delGo'){
    const [c, id] = b.dataset.key.split('/'); DEL_ARM = null;
    put(c, id, null);
    if(c==='rules'){ const s = noLearn(); if(!s.includes(id)){ s.push(id); try{ VS.setItem(NOLEARN_KEY, JSON.stringify(s)); }catch(e){} } }
    if(c==='cats') Object.keys(M.rules).forEach(k=>{ if(M.rules[k].cat===id) put('rules', k, null); });
    afterEdit(true); return;
  }
  if(a==='mcTog'){ MC_OPEN = !MC_OPEN; try{ VS.setItem('river-mc-open', MC_OPEN?'1':''); }catch(e){} renderStmt(); return; }
  if(a==='impPick'){ const f = $('#impFile'); if(f){ f.value = ''; f.click(); } return; }
  if(a==='impUndo'){ impUndo(b.dataset.b); return; }
  if(a==='impClose'){ IMP_MSG = null; renderStmt(); return; }
  if(a==='riverAdd'){
    const c = b.dataset.c, kind = b.dataset.kind, av = catAvgs(); if(!c || !av) return;
    const v = Math.round((av[c]||{})[kind]||0);
    if(kind==='in') S.incomes.push({name:catName(c), type:'passive', amt:v, cap:0, rate:0, reinvest:false, idx:false, from:1, to:0, src:c});
    else S.fixed.push({name:catName(c), amt:v, src:c});
    S.pristine = false; dirty = true; save(); renderPanel(); renderStmt(); return;
  }
  if(a==='applyArm'){ applyArm = true; applyMsg = ''; renderStmt(); return; }
  if(a==='applyNo'){ applyArm = false; renderStmt(); return; }
  if(a==='applyGo'){
    const p = modelFromStatements();
    S.start = p.start;
    S.incomes = [{name:ST('salary'), type:'active', amt:p.salary, cap:0, rate:0, reinvest:false, idx:true, src:'income'}]
      .concat(p.otherIn>0 ? [{name:LANG==='en'?'Other income (from statements)':'Інші надходження (з виписок)', type:'passive', amt:p.otherIn, cap:0, rate:0, reinvest:false, idx:false}] : []);
    S.fixed = p.fixed;
    S.pristine = false; S.m = 0; dirty = true; fresh = true; save(); renderPanel(); setMonth(0,false);
    applyArm = false; applyMsg = ST('applied'); renderStmt();
  }
});

renderTabs(); loadStmt(); if(TAB==='stmt') renderStmt();
initStore();
renderPanel(); renderFlags(); setMonth(S.m,false); requestAnimationFrame(frame);
