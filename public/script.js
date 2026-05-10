const listEl = document.getElementById('list');
const dateEl = document.getElementById('date');
const nameEl = document.getElementById('name');
const priceEl = document.getElementById('price');
const addBtn = document.getElementById('addBtn');
const searchEl = document.getElementById('search');

async function fetchPrices() {
  const q = searchEl.value.trim();
  const params = q ? `?q=${encodeURIComponent(q)}` : '';
  const res = await fetch(`/api/eggs${params}`);
  return res.json();
}

function renderTable(rows) {
  listEl.innerHTML = '';
  if (!rows || rows.length === 0) {
    listEl.innerHTML = '<tr><td colspan="3">無紀錄</td></tr>';
    return;
  }
  for (const r of rows) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${r.date}</td><td>${r.name}</td><td>${r.price}</td>`;
    listEl.appendChild(tr);
  }
}

async function load() {
  const rows = await fetchPrices();
  renderTable(rows);
}

addBtn.addEventListener('click', async () => {
  const date = dateEl.value || new Date().toISOString().slice(0,10);
  const name = nameEl.value.trim();
  const price = parseFloat(priceEl.value);
  if (!name || Number.isNaN(price)) return alert('請輸入品項與價格');
  await fetch('/api/eggs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ date, name, price })
  });
  nameEl.value = '';
  priceEl.value = '';
  await load();
});

searchEl.addEventListener('input', async () => {
  await load();
});

// initial
load();
