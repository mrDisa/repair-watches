(function () {
  'use strict';
  var counterId = document.body.getAttribute('data-ym');

  // Закрываем мобильное меню после перехода и по Escape.
  var menu = document.querySelector('.menu');
  if (menu) {
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) menu.open = false;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
  }

  // Цели Яндекс Метрики: click_phone, click_whatsapp
  function goal(name) {
    try { if (counterId && typeof window.ym === 'function') window.ym(Number(counterId), 'reachGoal', name); } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-goal]') : null;
    if (el) goal(el.getAttribute('data-goal'));
  });
})();
