
/* ════════════════════════════════
   DATA
════════════════════════════════ */
const TX = [
  {name:'Salary — Infosys',  date:'Today, 8:00 AM',  shortDate:'10 May',amt:'+₹62,000',type:'credit',cat:'Income',  icon:'💼'},
  {name:'Swiggy Order',      date:'Today, 9:41 AM',  shortDate:'10 May',amt:'-₹486',   type:'debit', cat:'Food',    icon:'🍔'},
  {name:'Razorpay Refund',   date:'May 9, 4:15 PM',  shortDate:'9 May', amt:'+₹2,199', type:'credit',cat:'Refund',  icon:'↩️'},
  {name:'Netflix India',     date:'May 9, 11:00 PM', shortDate:'9 May', amt:'-₹649',   type:'debit', cat:'Subscr.', icon:'📺'},
  {name:'Freelance Payment', date:'May 7, 2:30 PM',  shortDate:'7 May', amt:'+₹15,000',type:'credit',cat:'Income',  icon:'💰'},
  {name:'Amazon Purchase',   date:'May 7, 10:50 AM', shortDate:'7 May', amt:'-₹3,499', type:'debit', cat:'Shopping',icon:'📦'},
  {name:'BEST Bus Pass',     date:'May 8, 7:22 AM',  shortDate:'8 May', amt:'-₹250',   type:'debit', cat:'Travel',  icon:'🚌'},
  {name:'Zepto Groceries',   date:'May 8, 6:10 PM',  shortDate:'8 May', amt:'-₹1,340', type:'debit', cat:'Grocery', icon:'🛒'},
  {name:'Paytm Transfer',    date:'May 5, 5:45 PM',  shortDate:'5 May', amt:'+₹5,000', type:'credit',cat:'Transfer',icon:'💸'},
  {name:'Jio Recharge',      date:'May 6, 9:00 AM',  shortDate:'6 May', amt:'-₹839',   type:'debit', cat:'Bills',   icon:'📶'},
];

/* ════════════════════════════════
   RENDER: DASHBOARD TXS
════════════════════════════════ */
function makeTxRow(t, i) {
  const d = document.createElement('div');
  d.className = 'tx-row';
  d.style.animationDelay = (i * 0.035) + 's';
  d.innerHTML = `
    <div class="tx-icon-wrap">${t.icon}</div>
    <div class="tx-info">
      <div class="tx-name">${t.name}</div>
      <div class="tx-meta"><span class="tx-date">${t.date}</span><span class="tx-cat">${t.cat}</span></div>
    </div>
    <div class="tx-right">
      <div class="tx-amount ${t.type}">${t.amt}</div>
      <div class="tx-status">Completed</div>
    </div>`;
  return d;
}

let dashFilter = 'all';

function renderDash(list) {
  const c = document.getElementById('txList');
  const n = document.getElementById('noResults');
  c.innerHTML = '';
  n.style.display = list.length ? 'none' : 'block';
  list.forEach((t, i) => c.appendChild(makeTxRow(t, i)));
}

renderDash(TX);

document.getElementById('searchInput').addEventListener('input', e => {
  const q = e.target.value.toLowerCase();
  let list = TX.filter(t => t.name.toLowerCase().includes(q) || t.cat.toLowerCase().includes(q));
  if (dashFilter !== 'all') list = list.filter(t => t.type === dashFilter);
  renderDash(list);
});

document.querySelectorAll('[data-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    dashFilter = btn.dataset.filter;
    const q = document.getElementById('searchInput').value.toLowerCase();
    let list = TX.filter(t => t.name.toLowerCase().includes(q) || t.cat.toLowerCase().includes(q));
    if (dashFilter !== 'all') list = list.filter(t => t.type === dashFilter);
    renderDash(list);
  });
});

/* ════════════════════════════════
   RENDER: TRANSACTIONS PAGE
════════════════════════════════ */
function renderFull(list) {
  const c = document.getElementById('txListFull');
  c.innerHTML = '';
  let lastDate = '';
  list.forEach((t, i) => {
    if (t.shortDate !== lastDate) {
      const lbl = document.createElement('div');
      lbl.className = 'tx-month-label';
      lbl.textContent = t.shortDate;
      c.appendChild(lbl);
      lastDate = t.shortDate;
    }
    c.appendChild(makeTxRow(t, i));
  });
}
renderFull(TX);

document.querySelectorAll('[data-txfilter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-txfilter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.txfilter;
    renderFull(f === 'all' ? TX : TX.filter(t => t.type === f));
  });
});

/* ════════════════════════════════
   RENDER: HISTORY TABLE
════════════════════════════════ */
function renderHistory(list) {
  const c = document.getElementById('historyTable');
  c.innerHTML = '';
  list.forEach(t => {
    const row = document.createElement('div');
    row.className = 'table-row';
    row.innerHTML = `
      <div class="td td-main"><div class="tx-icon-wrap">${t.icon}</div><span>${t.name}</span></div>
      <div class="td"><span class="tx-cat">${t.cat}</span></div>
      <div class="td" style="color:var(--sand-3);font-size:12px">${t.shortDate}</div>
      <div class="td ${t.type === 'credit' ? 'td-credit' : 'td-debit'}">${t.amt}</div>
      <div class="td"><span class="td-badge settled">Settled</span></div>`;
    c.appendChild(row);
  });
}
renderHistory(TX);

document.getElementById('historySearch')?.addEventListener('input', e => {
  const q = e.target.value.toLowerCase();
  renderHistory(TX.filter(t => t.name.toLowerCase().includes(q) || t.cat.toLowerCase().includes(q)));
});

/* ════════════════════════════════
   BAR CHARTS (Analytics)
════════════════════════════════ */
function buildChart(id, data, cls) {
  const el = document.getElementById(id);
  if (!el) return;
  const max = Math.max(...data.map(d => d.v));
  el.innerHTML = '';
  data.forEach(d => {
    const h = Math.round((d.v / max) * 110);
    const w = document.createElement('div');
    w.className = 'bar-wrap';
    w.innerHTML = `<div class="bar ${cls}" data-val="₹${d.v}k" style="height:${h}px"></div><div class="bar-label">${d.l}</div>`;
    el.appendChild(w);
  });
}
buildChart('incomeChart', [
  {v:48,l:'Dec'},{v:52,l:'Jan'},{v:55,l:'Feb'},{v:60,l:'Mar'},{v:58,l:'Apr'},{v:64,l:'May'}
], '');
buildChart('expenseChart', [
  {v:28,l:'Dec'},{v:32,l:'Jan'},{v:30,l:'Feb'},{v:35,l:'Mar'},{v:29,l:'Apr'},{v:32,l:'May'}
], 'g');

/* ════════════════════════════════
   NAVIGATION
════════════════════════════════ */
document.querySelectorAll('.nav-item[data-page]').forEach(item => {
  item.addEventListener('click', () => {
    // Nav active state
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    item.classList.add('active');

    // Page switch
    const target = item.dataset.page;
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const pg = document.getElementById('pg-' + target);
    if (pg) {
      pg.classList.add('active');
      document.querySelector('.main').scrollTo(0, 0);
    }
  });
});

/* Settings nav */
document.querySelectorAll('.settings-nav-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.settings-nav-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});

/* ════════════════════════════════
   CARD 3D TILT
════════════════════════════════ */
const cardWrap = document.querySelector('.card-3d');
const card = document.querySelector('.pay-card');
if (cardWrap && card) {
  cardWrap.addEventListener('mousemove', e => {
    const r = cardWrap.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
  });
  cardWrap.addEventListener('mouseleave', () => { card.style.transform = ''; });
}
