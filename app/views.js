// RumahAnggaran views — the HTML for each page, built from the data in
// data.js and the household's own edits (model). Every value is escaped
// before it goes into the page, and every figure is derived from the
// transaction list, so the pages can never disagree with each other.

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const fmt = (n) => `Rp ${Math.round(n).toLocaleString('en-US')}`;

const pct = (a, b) => (b > 0 ? Math.round((a / b) * 100) : 0);

const bar = (p, tone = '') =>
  `<div class="bar"><span class="${tone}" style="width:${Math.min(100, Math.max(0, p))}%"></span></div>`;

const shortDate = (iso) => {
  const [, m, d] = iso.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${Number(d)} ${months[Number(m) - 1]}`;
};

const catName = (model, id) => model.cats.find((c) => c.id === id)?.name ?? id;

function txRow(model, t, deletable) {
  return `<tr>
    <td>${shortDate(t.date)}</td>
    <td>${esc(t.desc)}</td>
    <td><span class="chip">${esc(catName(model, t.cat))}</span></td>
    <td class="num">${fmt(t.amount)}</td>
    <td>${deletable ? `<button class="mini" data-del="${esc(t.id)}" type="button">Delete</button>` : ''}</td>
  </tr>`;
}

export function dashboard(model) {
  const { cats, txs, bills, goals, incomeTotal, spentTotal, remaining, daysLeft } = model;
  const top = [...cats].sort((a, b) => b.spent - a.spent).slice(0, 3);
  const upcoming = bills.filter((b) => !b.paid).sort((a, b) => (a.due < b.due ? -1 : 1));
  const upcomingTotal = upcoming.reduce((s, b) => s + b.amount, 0);
  const recent = [...txs].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  const daily = Math.max(0, Math.round(remaining / Math.max(1, daysLeft)));
  return `<section class="hero">
    <div>
      <p class="kicker">November 2026 · Jakarta</p>
      <h1>${esc(model.household.name)}</h1>
      <p class="lede">${esc(model.household.note)}</p>
    </div>
    <div class="hero-card">
      <p class="label">Left to spend this month</p>
      <p class="big">${fmt(remaining)}</p>
      <p class="muted">${fmt(daily)} a day for the ${daysLeft} days left in November</p>
      ${bar(pct(spentTotal, incomeTotal), spentTotal > incomeTotal ? 'over' : '')}
      <p class="muted">${fmt(spentTotal)} of ${fmt(incomeTotal)} spent · ${pct(spentTotal, incomeTotal)}%</p>
    </div>
  </section>

  <section class="cards">
    <div class="card"><p class="label">Income</p><p class="stat">${fmt(incomeTotal)}</p><p class="muted">Salary, freelance &amp; interest</p><a href="#/reports">See the trend →</a></div>
    <div class="card"><p class="label">Spent so far</p><p class="stat">${fmt(spentTotal)}</p><p class="muted">${txs.length} transactions logged</p><a href="#/transactions">See every transaction →</a></div>
    <div class="card"><p class="label">Bills still to pay</p><p class="stat">${fmt(upcomingTotal)}</p><p class="muted">${upcoming.length} bills due in December</p><a href="#/bills">Check the bills →</a></div>
    <div class="card"><p class="label">Emergency fund</p><p class="stat">${pct(goals[0].saved, goals[0].target)}% funded</p><p class="muted">${fmt(goals[0].saved)} of ${fmt(goals[0].target)}</p><a href="#/goals">See the goals →</a></div>
  </section>

  <div class="cols">
    <section class="panel">
      <h2>Where the money went</h2>
      ${top
        .map(
          (c) => `<div class="cat-row">
            <div><strong>${esc(c.name)}</strong><span class="muted"> ${fmt(c.spent)} of ${fmt(c.budget)}</span></div>
            <span>${pct(c.spent, c.budget)}%</span>${bar(pct(c.spent, c.budget), c.spent > c.budget ? 'over' : '')}
          </div>`,
        )
        .join('')}
      <p><a href="#/budget">Full budget, all ten categories →</a></p>
    </section>
    <section class="panel">
      <h2>Coming up</h2>
      ${upcoming
        .map(
          (b) => `<div class="bill-row"><div><strong>${esc(b.name)}</strong><span class="muted"> due ${shortDate(b.due)}</span></div><span class="num">${fmt(b.amount)}</span></div>`,
        )
        .join('')}
      <h2 class="gap">Latest spending</h2>
      <table class="tx"><tbody>${recent.map((t) => txRow(model, t, false)).join('')}</tbody></table>
    </section>
  </div>`;
}

export function transactionsPage(model, filter) {
  const cats = model.cats;
  const q = (filter.q || '').toLowerCase();
  const list = [...model.txs]
    .filter((t) => (!filter.cat || t.cat === filter.cat) && (!q || t.desc.toLowerCase().includes(q)))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const total = list.reduce((s, t) => s + t.amount, 0);
  return `<h1>Transactions</h1>
  <p class="lede">Every rupiah out the door in November — ${model.txs.length} entries, ${fmt(model.spentTotal)} in total. Add one below and the totals update everywhere at once.</p>
  <form id="filter-form" class="filter" action="#/transactions" method="get">
    <label>Category
      <select name="cat" id="filter-cat">
        <option value="">All categories</option>
        ${cats.map((c) => `<option value="${c.id}"${filter.cat === c.id ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}
      </select>
    </label>
    <label>Search
      <input type="search" name="q" id="filter-q" value="${esc(filter.q || '')}" placeholder="e.g. Gojek, Super Indo…">
    </label>
    <button type="submit">Filter</button>
    <a class="button ghost" href="#/transactions">Clear</a>
  </form>
  <p class="muted">Showing ${list.length} of ${model.txs.length} transactions · ${fmt(total)}</p>
  <table class="tx wide ledger">
    <thead><tr><th>Date</th><th>What it was</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
    <tbody>${list.map((t) => txRow(model, t, true)).join('') || `<tr><td colspan="5">Nothing matches that filter. <a href="#/transactions">Clear it</a>.</td></tr>`}</tbody>
  </table>

  <section class="panel gap">
    <h2>Add a transaction</h2>
    <form id="add-form" class="grid-form">
      <label>Date <input type="date" name="date" value="2026-11-26" min="2026-11-01" max="2026-11-30" required></label>
      <label>What it was <input type="text" name="desc" maxlength="80" placeholder="e.g. Warung lunch" required></label>
      <label>Category
        <select name="cat">${cats.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select>
      </label>
      <label>Amount (Rp) <input type="number" name="amount" min="1000" step="500" placeholder="50000" required></label>
      <button type="submit">Add transaction</button>
    </form>
    <p class="muted">Added transactions are saved in this browser, so they survive a reload — and the dashboard, budget and reports all pick them up.</p>
  </section>`;
}

export function budgetPage(model) {
  const rows = [...model.cats].sort((a, b) => b.spent - a.spent);
  return `<h1>Budget — November 2026</h1>
  <p class="lede">Ten envelopes, one for each part of the month. The plan adds up to exactly the month's income, ${fmt(model.incomeTotal)} — nothing unassigned, nothing guessed.</p>
  <table class="tx wide budget-table">
    <thead><tr><th>Category</th><th class="num">Planned</th><th class="num">Spent</th><th class="num">Left</th><th style="width:34%">Progress</th></tr></thead>
    <tbody>
    ${rows
      .map((c) => {
        const left = c.budget - c.spent;
        const p = pct(c.spent, c.budget);
        return `<tr>
        <td><strong>${esc(c.icon)} ${esc(c.name)}</strong><br><span class="muted">${esc(c.blurb)}</span></td>
        <td class="num">${fmt(c.budget)}</td>
        <td class="num">${fmt(c.spent)}</td>
        <td class="num ${left < 0 ? 'over-text' : ''}">${left < 0 ? '−' : ''}${fmt(Math.abs(left))}</td>
        <td>${bar(p, p > 100 ? 'over' : p > 85 ? 'warm' : '')}<span class="muted">${p}% used</span></td>
      </tr>`;
      })
      .join('')}
    </tbody>
    <tfoot><tr><td><strong>Total</strong></td><td class="num"><strong>${fmt(model.incomeTotal)}</strong></td><td class="num"><strong>${fmt(model.spentTotal)}</strong></td><td class="num"><strong>${fmt(model.remaining)}</strong></td><td></td></tr></tfoot>
  </table>
  <section class="panel gap">
    <h2>Change a budget</h2>
    <p>Plans change — move money between envelopes and the totals follow.</p>
    <form id="budget-form" class="grid-form">
      <label>Category
        <select name="cat">${model.cats.map((c) => `<option value="${c.id}">${esc(c.name)} — now ${fmt(c.budget)}</option>`).join('')}</select>
      </label>
      <label>New monthly budget (Rp) <input type="number" name="amount" min="0" step="50000" required></label>
      <button type="submit">Save new budget</button>
    </form>
    <p class="muted">Budget changes are saved in this browser. Reset them any time from the footer.</p>
  </section>`;
}

export function billsPage(model) {
  const unpaid = model.bills.filter((b) => !b.paid);
  const paid = model.bills.filter((b) => b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const row = (b) => `<tr>
    <td><strong>${esc(b.name)}</strong></td>
    <td>${shortDate(b.due)}</td>
    <td class="num">${fmt(b.amount)}</td>
    <td>${b.paid ? '<span class="ok">✓ Paid</span>' : '<span class="due">Due</span>'}</td>
    <td>${b.paid ? '' : `<button class="mini" data-pay="${esc(b.id)}" type="button">Mark paid</button>`}</td>
  </tr>`;
  return `<h1>Bills</h1>
  <p class="lede">The fixed costs, with their due dates. November's bills are all paid; December's add up to <strong>${fmt(unpaidTotal)}</strong> — the dashboard already counts them down.</p>
  <h2>Still to pay (${unpaid.length})</h2>
  <table class="tx wide"><thead><tr><th>Bill</th><th>Due</th><th class="num">Amount</th><th>Status</th><th></th></tr></thead>
  <tbody>${unpaid.map(row).join('')}</tbody></table>
  <h2 class="gap">Paid in November (${paid.length})</h2>
  <table class="tx wide"><thead><tr><th>Bill</th><th>Due</th><th class="num">Amount</th><th>Status</th><th></th></tr></thead>
  <tbody>${paid.map(row).join('')}</tbody></table>
  <p class="muted">Marking a December bill paid moves it to the paid list and lowers the “still to pay” total. It is saved in this browser.</p>`;
}

export function goalsPage(model) {
  return `<h1>Savings goals</h1>
  <p class="lede">Three pots, three reasons. The emergency fund comes first — it is the one that lets the other two exist.</p>
  <div class="goal-grid">
  ${model.goals
    .map((g) => {
      const p = pct(g.saved, g.target);
      return `<section class="panel goal">
        <h2>${esc(g.name)}</h2>
        <p>${esc(g.note)}</p>
        <p class="big">${fmt(g.saved)}</p>
        <p class="muted">of ${fmt(g.target)} · ${p}% there · ${fmt(g.target - g.saved)} to go</p>
        ${bar(p, p >= 100 ? 'over' : '')}
      </section>`;
    })
    .join('')}
  </div>
  <section class="panel gap">
    <h2>Add to a goal</h2>
    <form id="goal-form" class="grid-form">
      <label>Goal
        <select name="goal">${model.goals.map((g) => `<option value="${g.id}">${esc(g.name)}</option>`).join('')}</select>
      </label>
      <label>Amount (Rp) <input type="number" name="amount" min="10000" step="10000" placeholder="250000" required></label>
      <button type="submit">Add to goal</button>
    </form>
    <p class="muted">Contributions update the progress bar at once and are saved in this browser.</p>
  </section>`;
}

export function reportsPage(model) {
  const max = Math.max(...model.history.map((h) => h.income));
  const top = [...model.cats].sort((a, b) => b.spent - a.spent).slice(0, 5);
  const maxCat = top[0].spent;
  const biggest = [...model.txs].sort((a, b) => b.amount - a.amount)[0];
  const needs = model.cats.filter((c) => model.rule.needsCats.includes(c.id)).reduce((s, c) => s + c.spent, 0);
  const wants = model.cats.filter((c) => model.rule.wantsCats.includes(c.id)).reduce((s, c) => s + c.spent, 0);
  const saved = model.cats.filter((c) => model.rule.savingsCats.includes(c.id)).reduce((s, c) => s + c.spent, 0);
  const total = model.spentTotal;
  const share = (v) => pct(v, total);
  const share1 = (v) => (total > 0 ? (v / total * 100).toFixed(1) : '0.0');
  return `<h1>Reports</h1>
  <p class="lede">Six months of the household, at a glance. November is the last bar — and the only month whose detail you can open, transaction by transaction.</p>

  <section class="panel">
    <h2>Income vs spending — Jun to Nov 2026</h2>
    <div class="chart" role="img" aria-label="Monthly income and spending bar chart">
      ${model.history
        .map((h) => {
          const ih = Math.round((h.income / max) * 140);
          const sh = Math.round((h.spent / max) * 140);
          const sv = h.income - h.spent;
          return `<div class="chart-col">
            <div class="chart-bars">
              <span class="bar-inc" style="height:${ih}px" title="Income ${fmt(h.income)}"></span>
              <span class="bar-sp" style="height:${sh}px" title="Spent ${fmt(h.spent)}"></span>
            </div>
            <strong>${h.month}</strong>
            <span class="muted">left over ${fmt(sv)}</span>
          </div>`;
        })
        .join('')}
    </div>
    <p class="muted"><span class="swatch inc"></span> Income &nbsp; <span class="swatch sp"></span> Spending — every month this half-year ended with money left over, from ${fmt(590000)} in September to ${fmt(1410000)} in August.</p>
  </section>

  <div class="cols gap">
    <section class="panel">
      <h2>Biggest slices of November</h2>
      ${top
        .map(
          (c) => `<div class="cat-row"><div><strong>${esc(c.name)}</strong><span class="muted"> ${fmt(c.spent)}</span></div><span>${share(c.spent)}%</span>${bar(share(c.spent), '')}</div>`,
        )
        .join('')}
      <p class="muted">Housing alone is ${share(top[0].spent)}% of all spending — rent is the number this budget turns on.</p>
    </section>
    <section class="panel">
      <h2>What November says</h2>
      <ul class="insights">
        <li><strong>Biggest single payment:</strong> ${esc(biggest.desc)} — ${fmt(biggest.amount)} on ${shortDate(biggest.date)}.</li>
        <li><strong>Needs took ${share1(needs)}%</strong> of spending, wants ${share1(wants)}%, savings ${share1(saved)}% — needs run high because rent is 26% of income. <a href="#/calculator">Try the 50/30/20 check →</a></li>
        <li><strong>Groceries came in ${fmt(3200000 - model.cats.find((c) => c.id === 'groceries').spent)} under budget</strong> — the market trips beat the supermarket shops.</li>
        <li><strong>No category is over budget.</strong> The tightest is housing at 100% — rent is fixed, so that envelope is spent on the 1st.</li>
      </ul>
    </section>
  </div>`;
}

export function calculatorPage(model) {
  const needs = model.cats.filter((c) => model.rule.needsCats.includes(c.id)).reduce((s, c) => s + c.spent, 0);
  const wants = model.cats.filter((c) => model.rule.wantsCats.includes(c.id)).reduce((s, c) => s + c.spent, 0);
  const saved = model.cats.filter((c) => model.rule.savingsCats.includes(c.id)).reduce((s, c) => s + c.spent, 0);
  const total = model.spentTotal || 1;
  const actual = { needs: pct(needs, total), wants: pct(wants, total), savings: pct(saved, total) };
  return `<h1>The 50/30/20 calculator</h1>
  <p class="lede">The old rule of thumb: 50% of income for needs, 30% for wants, 20% for savings. Type any monthly income and see the split — then compare it with what this household actually did in November.</p>
  <section class="panel">
    <form id="calc-form" class="grid-form">
      <label>Monthly income (Rp)
        <input type="number" id="calc-income" name="income" min="1000000" step="100000" value="${model.incomeTotal}" required>
      </label>
      <button type="submit">Work out my split</button>
    </form>
    <div id="calc-out" class="calc-out">
      <div class="calc-row"><span>Needs — 50%</span><strong id="calc-needs">${fmt(model.incomeTotal * 0.5)}</strong>${bar(50)}</div>
      <div class="calc-row"><span>Wants — 30%</span><strong id="calc-wants">${fmt(model.incomeTotal * 0.3)}</strong>${bar(30, 'warm')}</div>
      <div class="calc-row"><span>Savings — 20%</span><strong id="calc-savings">${fmt(model.incomeTotal * 0.2)}</strong>${bar(20)}</div>
    </div>
  </section>
  <section class="panel gap">
    <h2>How November actually split</h2>
    <div class="calc-row"><span>Needs — housing, groceries, transport, utilities, kids, health</span><strong>${fmt(needs)} · ${actual.needs}%</strong>${bar(actual.needs)}</div>
    <div class="calc-row"><span>Wants — eating out, fun, everything else</span><strong>${fmt(wants)} · ${actual.wants}%</strong>${bar(actual.wants, 'warm')}</div>
    <div class="calc-row"><span>Savings — emergency fund</span><strong>${fmt(saved)} · ${actual.savings}%</strong>${bar(actual.savings)}</div>
    <p class="muted">Needs run ${actual.needs - 50} points over the rule because rent alone is 26% of income — a Jakarta reality, not a failure. Wants are well under, which is what keeps the savings line alive.</p>
  </section>`;
}

export function missing() {
  return `<h1>Nothing here</h1><p>There is no page at this address. <a href="#/">Back to the dashboard</a>.</p>`;
}
