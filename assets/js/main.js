(function () {
  // Mobile menu toggle
  const toggleBtn = document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener('click', function () {
      const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.classList.toggle('open');
    });
  }

  // Copy phone helper
  const toast = document.getElementById('copy-toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  }
  document.querySelectorAll('[data-copy-phone]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const phone = btn.getAttribute('data-copy-phone');
      if (navigator.clipboard && phone) {
        navigator.clipboard.writeText(phone).then(() => {
          showToast('شماره ' + phone + ' کپی شد');
        });
      }
    });
  });

  // Quote-prep helper (no payment gateway — prepares SMS/Call details)
  const metalEl = document.getElementById('q-metal');
  const scaleEl = document.getElementById('q-scale');
  const areaEl = document.getElementById('q-area');
  const summaryEl = document.getElementById('q-summary');
  const smsBtn = document.getElementById('q-sms-btn');

  function updateQuoteSummary() {
    if (!metalEl || !scaleEl || !areaEl || !summaryEl) return;
    const metal = metalEl.value;
    const scale = scaleEl.value;
    const area = areaEl.value;
    const text = `سلام آقای حمید، برای فروش ${metal} (${scale}) در محدوده ${area} تهران تماس می‌گیرم. لطفاً قیمت روز را اعلام بفرمایید.`;
    summaryEl.textContent = text;
    if (smsBtn) {
      smsBtn.href = `sms:+989125440725?body=${encodeURIComponent(text)}`;
    }
  }

  if (metalEl && scaleEl && areaEl) {
    [metalEl, scaleEl, areaEl].forEach((el) => el.addEventListener('change', updateQuoteSummary));
    updateQuoteSummary();
  }
})();
