// RumahAnggaran app logic: hash routes, the household's own edits kept in
// localStorage, and every control wired to do what it says.
//
//   #/                dashboard
//   #/transactions    ledger + add / delete / filter
//   #/budget          the ten envelopes + change a budget
//   #/bills           recurring bills + mark paid
//   #/goals           savings goals + contribute
//   #/reports         six-month trend and November's story
//   #/calculator      the 50/30/20 split
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { household, income, categories, transactions, bills, goals, history, rule503020 } from './data.js';
import { dashboard, transactionsPage, budgetPage, billsPage, goalsPage, reportsPage, calculatorPage, missing, fmt } from './views.js';

const STORE = 'rumahanggaran-v1';
const app = document.getElementById('app');

function loadStore() {
  try {
    return JSON.parse(localStorage.getItem(STORE) || '{}');
  } catch {
    return {};
  }
}

function saveStore(s) {
  try {
    localStorage.setItem(STORE, JSON.stringify(s));
  } catch {
    // Private mode or no storage: the site still works for this visit.
  }
}

const store = loadStore();
store.added = Array.isArray(store.added) ? store.added : [];
store.deleted = Array.isArray(store.deleted) ? store.deleted : [];
store.budgets = store.budgets || {};
store.paid = store.paid || {};
store.gifts = store.gifts || {};

// The model every page renders from: base data plus the household's edits.
function buildModel() {
  const deleted = new Set(store.deleted);
  const txs = [...transactions.filter((t) => !deleted.has(t.id)), ...store.added];
  const cats = categories.map((c) => ({
    ...c,
    budget: store.budgets[c.id] ?? c.budget,
    spent: txs.filter((t) => t.cat === c.id).reduce((s, t) => s + t.amount, 0),
  }));
  const incomeTotal = income.reduce((s, i) => s + i.amount, 0);
  const spentTotal = txs.reduce((s, t) => s + t.amount, 0);
  const monthDays = household.monthDays;
  const today = household.asOfDay; // the site shows November as it stands on the 26th
  return {
    household,
    income,
    incomeTotal,
    spentTotal,
    remaining: incomeTotal - spentTotal,
    daysLeft: monthDays - today,
    cats,
    txs,
    bills: bills.map((b) => ({ ...b, paid: store.paid[b.id] ?? b.paid })),
    goals: goals.map((g) => ({ ...g, saved: g.saved + (store.gifts[g.id] || 0) })),
    history,
    rule: rule503020,
  };
}

function route() {
  const hash = location.hash || '#/';
  const [path, query] = hash.slice(2).split('?');
  const params = new URLSearchParams(query || '');
  return { path: path || '', cat: params.get('cat') || '', q: params.get('q') || '' };
}

function render() {
  window.__shotReady = false;
  const model = buildModel();
  const r = route();
  const pages = {
    '': () => dashboard(model),
    transactions: () => transactionsPage(model, { cat: r.cat, q: r.q }),
    budget: () => budgetPage(model),
    bills: () => billsPage(model),
    goals: () => goalsPage(model),
    reports: () => reportsPage(model),
    calculator: () => calculatorPage(model),
  };
  const titles = {
    '': 'RumahAnggaran — The Hartono Household Budget',
    transactions: 'Transactions | RumahAnggaran',
    budget: 'Budget | RumahAnggaran',
    bills: 'Bills | RumahAnggaran',
    goals: 'Savings goals | RumahAnggaran',
    reports: 'Reports | RumahAnggaran',
    calculator: '50/30/20 calculator | RumahAnggaran',
  };
  const fn = pages[r.path];
  document.title = titles[r.path] ?? 'RumahAnggaran';
  app.innerHTML = fn ? fn() : missing();
  wire(model);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wire(model) {
  // Filter form: apply without a page reload.
  const filterForm = document.getElementById('filter-form');
  if (filterForm) {
    filterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const cat = document.getElementById('filter-cat').value;
      const q = document.getElementById('filter-q').value.trim();
      const qs = new URLSearchParams();
      if (cat) qs.set('cat', cat);
      if (q) qs.set('q', q);
      location.hash = `#/transactions${qs.toString() ? `?${qs}` : ''}`;
    });
  }

  // Add a transaction: validate, store, re-render everywhere.
  const addForm = document.getElementById('add-form');
  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(addForm);
      const amount = Math.round(Number(fd.get('amount')));
      const desc = String(fd.get('desc')).trim();
      if (!desc || !(amount > 0)) return;
      store.added.push({
        id: `u${Date.now()}`,
        date: String(fd.get('date') || '2026-11-26'),
        desc,
        cat: String(fd.get('cat')),
        amount,
      });
      saveStore(store);
      render();
      const note = document.querySelector('#add-form');
      if (note) note.insertAdjacentHTML('afterend', `<p class="ok" role="status">Added ${fmt(amount)} — ${desc}. Totals updated.</p>`);
    });
  }

  // Delete buttons (added transactions and base ones alike).
  app.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-del');
      if (id.startsWith('u')) {
        store.added = store.added.filter((t) => t.id !== id);
      } else {
        store.deleted.push(id);
      }
      saveStore(store);
      render();
    });
  });

  // Change a budget envelope.
  const budgetForm = document.getElementById('budget-form');
  if (budgetForm) {
    budgetForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(budgetForm);
      const amount = Math.round(Number(fd.get('amount')));
      if (!(amount >= 0)) return;
      store.budgets[String(fd.get('cat'))] = amount;
      saveStore(store);
      render();
    });
  }

  // Mark a bill paid.
  app.querySelectorAll('[data-pay]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.paid[btn.getAttribute('data-pay')] = true;
      saveStore(store);
      render();
    });
  });

  // Contribute to a savings goal.
  const goalForm = document.getElementById('goal-form');
  if (goalForm) {
    goalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(goalForm);
      const amount = Math.round(Number(fd.get('amount')));
      if (!(amount > 0)) return;
      const id = String(fd.get('goal'));
      store.gifts[id] = (store.gifts[id] || 0) + amount;
      saveStore(store);
      render();
    });
  }

  // The 50/30/20 calculator: recompute live as the income changes.
  const calcForm = document.getElementById('calc-form');
  if (calcForm) {
    const incomeInput = document.getElementById('calc-income');
    const update = () => {
      const inc = Math.max(0, Math.round(Number(incomeInput.value) || 0));
      document.getElementById('calc-needs').textContent = fmt(inc * 0.5);
      document.getElementById('calc-wants').textContent = fmt(inc * 0.3);
      document.getElementById('calc-savings').textContent = fmt(inc * 0.2);
    };
    incomeInput.addEventListener('input', update);
    calcForm.addEventListener('submit', (e) => {
      e.preventDefault();
      update();
    });
  }

  // Reset the household's own edits, back to the November figures.
  const reset = document.getElementById('reset-data');
  if (reset) {
    reset.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem(STORE);
      location.reload();
    });
  }
}

window.addEventListener('hashchange', render);
render();
