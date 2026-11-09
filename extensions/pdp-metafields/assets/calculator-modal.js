(function () {
  function bindCalculator(root) {
    if (!root || root.dataset.pdpCalculatorBound === 'true') return;
    root.dataset.pdpCalculatorBound = 'true';

    var dialog = root.querySelector('[data-pdp-calculator-dialog]');
    var openBtn = root.querySelector('[data-pdp-calculator-open]');
    var closeBtn = root.querySelector('[data-pdp-calculator-close]');
    if (!dialog || !openBtn) return;

    function openDialog() {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    }

    function closeDialog() {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }

    openBtn.addEventListener('click', openDialog);
    if (closeBtn) closeBtn.addEventListener('click', closeDialog);

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) closeDialog();
    });
  }

  function init() {
    document.querySelectorAll('[data-pdp-calculator]').forEach(bindCalculator);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  document.addEventListener('shopify:section:load', init);
})();
