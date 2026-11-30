(() => {
  function storageKey(path) {
    return 'standard-holiday-prep:reflection:' + path.replace(/\.html$/, '');
  }

  const prompts = {
    reflect: 'What did I do well?',
    evaluate: 'What can I improve?',
    act: 'What will I do next?',
    'progress-made': 'What can I now do independently?',
    'teacher-question': 'What question would I like to ask my teacher?'
  };

  function showSummary(link) {
    const summary = document.createElement('dl');
    summary.className = 'summary-responses';
    try {
      const answers = JSON.parse(localStorage.getItem(storageKey(link.pathname)) || '{}');
      for (const [id, prompt] of Object.entries(prompts)) {
        const answer = answers?.[id];
        if (typeof answer !== 'string' || !answer.trim()) continue;
        const label = document.createElement('dt');
        const response = document.createElement('dd');
        label.textContent = prompt;
        response.textContent = answer;
        summary.append(label, response);
      }
      link.textContent = summary.childElementCount ? 'Edit reflection' : 'Start reflection';
    } catch {
      const message = document.createElement('p');
      message.className = 'summary-responses';
      message.textContent = 'Your responses could not be read in this browser.';
      link.parentElement.before(message);
      return;
    }
    if (summary.childElementCount) link.parentElement.before(summary);
  }

  // Returning with Back can restore a cached page after a student edits a unit.
  window.addEventListener('pageshow', () => {
    for (const link of document.querySelectorAll('.reflection-link')) {
      link.closest('.reflection-summary').querySelector('.summary-responses')?.remove();
      showSummary(link);
    }
  });

  const form = document.querySelector('.reflection-form');
  if (!form) return;
  const fields = [...form.querySelectorAll('textarea')];
  const status = form.querySelector('.reflection-status');
  const key = storageKey(location.pathname);
  const show = message => {
    if (status.textContent !== message) status.textContent = message;
  };
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '{}');
    for (const field of fields) field.value = saved?.[field.id] || '';
    show('Your responses stay in this browser on this device.');
  } catch {
    show('Browser storage is unavailable. Copy your responses before you leave.');
  }
  form.addEventListener('input', () => {
    try {
      const answers = Object.fromEntries(fields.map(field => [field.id, field.value]));
      localStorage.setItem(key, JSON.stringify(answers));
      show('Saved in this browser on this device.');
    } catch {
      show('Your responses could not be saved. Copy them before you leave.');
    }
  });
})();
