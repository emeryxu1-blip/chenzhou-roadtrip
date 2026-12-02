const days = [...document.querySelectorAll('details.day')];
const expand = document.querySelector('#expand');
function revealDay() {
  const target = days.find(day => '#' + day.id === location.hash);
  if (target) target.open = true;
}
function syncExpand() {
  const allOpen = days.every(day => day.open);
  expand.textContent = allOpen ? '收起全部日期' : '展开全部日期';
  expand.setAttribute('aria-expanded', String(allOpen));
}
days.forEach(day => day.addEventListener('toggle', syncExpand));
expand.addEventListener('click', () => {
  const open = !days.every(day => day.open);
  days.forEach(day => { day.open = open; });
  syncExpand();
});
window.addEventListener('hashchange', revealDay);
document.querySelectorAll('a[href^="#day-"]').forEach(link => link.addEventListener('click', () => {
  const target = document.getElementById(link.hash.slice(1));
  if (target) target.open = true;
}));
revealDay(); syncExpand();
