const filters = document.querySelector('.switcher');
if (filters) {
  const groups = document.querySelectorAll('.feature-group');
  const buttons = Array.from(filters.querySelectorAll('button'));
  function showGroup(active) {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button === active));
    }
    for (const group of groups) {
      group.hidden = group.id !== active.dataset.group;
    }
  }
  filters.hidden = false;
  document.querySelector('.features').classList.add('filtered');
  for (const button of buttons) {
    button.addEventListener('click', () => showGroup(button));
  }
  showGroup(buttons[0]);
}

const copy = document.querySelector('#copy-hash');
if (copy && navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const result = document.querySelector('#copy-result');
    try {
      await navigator.clipboard.writeText(document.querySelector('#sha').textContent);
      result.textContent = '已复制';
    } catch {
      result.textContent = '请选中校验值复制';
    }
  });
}

const search = document.querySelector('#game-search');
// Bookmarks from the former E-Shop Tycoon homepage used these two sections.
if (search && ['#features', '#release'].includes(location.hash)) {
  location.replace('e-shop-tycoon.html' + location.hash);
}

if (search) {
  const games = Array.from(document.querySelectorAll('[data-game]'));
  search.closest('label').hidden = false;
  search.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    for (const game of games) {
      game.hidden = !game.dataset.game.includes(query);
    }
    const count = games.filter(game => !game.hidden).length;
    document.querySelector('#results').textContent = `${count} 款游戏`;
    document.querySelector('.empty').hidden = count > 0;
  });
}
