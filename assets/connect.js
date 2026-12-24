const site = 'https://www.memdex.ru:8443';
const target = site + location.pathname + location.search + location.hash;
const statusText = document.querySelector('#status');
const link = document.querySelector('#open');
link.href = target;

// Check a public asset without CORS or any cached response from a previous visit.
const started = performance.now();
const probe = new Image();
const timeout = setTimeout(failed, 7000);
function failed() {
  clearTimeout(timeout);
  probe.onload = probe.onerror = null;
  document.body.classList.remove('waiting');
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
  setTimeout(() => location.replace(target), Math.max(0, 1300 - (performance.now() - started)));
};
document.body.classList.add('waiting');
statusText.textContent = 'Проверяем связь…';
probe.src = site + '/ui/logo.svg?check=' + Date.now();
