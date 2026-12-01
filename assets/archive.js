const filters = document.querySelector('.filters');
const entries = Array.from(document.querySelectorAll('.archive-row'));
const statusLine = document.querySelector('#result-count');

filters.hidden = false;
filters.addEventListener('click', (event) => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;

  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === selected));
  }

  const topic = selected.dataset.filter;
  let count = 0;
  for (const entry of entries) {
    entry.hidden = topic !== '全部' && entry.dataset.topic !== topic;
    if (!entry.hidden) count++;
  }
  statusLine.textContent = `显示 ${count} 篇手记`;
});
