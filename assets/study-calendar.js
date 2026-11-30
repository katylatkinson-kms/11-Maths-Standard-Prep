(() => {
  const days = [...document.querySelectorAll('[data-study-day]')];
  const status = document.getElementById('study-status');
  const prefix = 'standard-holiday-prep:study:2027-01:';
  function updateStatus(saved) {
    const total = days.filter(day => day.checked).length;
    status.textContent = total + ' of ' + days.length + ' lessons complete. ' +
      (saved ? 'Ticks are saved in this browser on this device.' : 'Browser storage is unavailable. Ticks last for this visit.');
  }
  function restore() {
    try {
      for (const day of days) day.checked = localStorage.getItem(prefix + day.dataset.studyDay) === '1';
      updateStatus(true);
    } catch {
      updateStatus(false);
    }
  }
  for (const day of days) {
    day.addEventListener('change', () => {
      try {
        const key = prefix + day.dataset.studyDay;
        if (day.checked) localStorage.setItem(key, '1');
        else localStorage.removeItem(key);
        updateStatus(true);
      } catch {
        updateStatus(false);
      }
    });
  }
  window.addEventListener('pageshow', restore);
  window.addEventListener('storage', restore);
})();
