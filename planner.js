function summarize(tasks) {
  const completed = tasks.filter(task => task.done).length;
  return { completed, total: tasks.length, fraction: tasks.length ? completed / tasks.length : 0 };
}
if (typeof module !== 'undefined' && module.exports) module.exports = { summarize };
if (typeof document !== 'undefined') {
  const key = 'daylist-v1';
  const list = document.getElementById('list');
  const storage = document.getElementById('storage');
  let tasks = [];
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '[]');
    if (Array.isArray(saved)) tasks = saved.filter(t => t && typeof t.text === 'string' && typeof t.done === 'boolean');
  } catch { storage.textContent = 'Saved data could not be read.'; }
  function render() {
    list.replaceChildren();
    for (const task of tasks) {
      const row = document.createElement('li');
      const check = document.createElement('input');
      check.type = 'checkbox';
      check.checked = task.done;
      check.setAttribute('aria-label', 'Complete ' + task.text);
      check.onchange = () => { task.done = check.checked; save(); };
      const label = document.createElement('span');
      label.textContent = task.text;
      label.className = task.done ? 'done' : '';
      const remove = document.createElement('button');
      remove.textContent = 'Delete';
      remove.setAttribute('aria-label', 'Delete ' + task.text);
      remove.onclick = () => { tasks = tasks.filter(t => t !== task); save(); };
      row.append(check, label, remove);
      list.append(row);
    }
    const stats = summarize(tasks);
    document.getElementById('status').textContent = stats.completed + ' of ' + stats.total + ' completed';
    document.getElementById('progress').value = stats.fraction;
  }
  function save() {
    try { localStorage.setItem(key, JSON.stringify(tasks)); storage.textContent = 'Saved locally in this browser.'; }
    catch { storage.textContent = 'Browser storage is unavailable. Changes may be lost.'; }
    render();
  }
  document.getElementById('form').onsubmit = event => {
    event.preventDefault();
    const input = document.getElementById('task');
    const value = input.value.trim();
    if (!value) return;
    tasks.push({ text: value, done: false });
    input.value = '';
    save();
    input.focus();
  };
  render();
}
