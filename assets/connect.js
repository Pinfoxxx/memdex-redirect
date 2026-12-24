const site = 'https://www.memdex.ru:8443';
const target = site + location.pathname + location.search + location.hash;
const statusText = document.querySelector('#status');
const link = document.querySelector('#open');
link.href = target;

// Check a public asset without CORS or any cached response from a previous visit.
const started = performance.now();
function showResult(result) {
  document.body.dataset.result = result;
  document.dispatchEvent(new Event('connection'));
}
const probe = new Image();
const timeout = setTimeout(failed, 7000);
function failed() {
  clearTimeout(timeout);
  probe.onload = probe.onerror = null;
  document.body.classList.remove('waiting');
  showResult('error');
  statusText.textContent = 'Нет связи с Memdex';
  link.firstChild.textContent = 'Попробовать ещё ';
  link.onclick = event => {
    event.preventDefault();
    location.reload();
  };
}
probe.onerror = failed;
probe.onload = () => {
  clearTimeout(timeout);
  statusText.textContent = 'Открываем Memdex…';
  showResult('ok');
  const delay = matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 0 : 1050 + Math.max(0, 520 - (performance.now() - started));
  setTimeout(() => location.replace(target), delay);
};
document.body.classList.add('waiting');
statusText.textContent = 'Проверяем связь…';
probe.src = site + '/ui/logo.svg?check=' + Date.now();
