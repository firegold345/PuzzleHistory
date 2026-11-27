(() => {
  'use strict';
  const dates = [...new Set(window.PDF_DATES || [])].sort().reverse();
  const current = document.body.dataset.date;
  const list = document.querySelector('#date-list');
  const picker = document.querySelector('#date-picker');
  const help = document.querySelector('#date-help');
  const count = document.querySelector('#date-count');
  const format = new Intl.DateTimeFormat('zh-CN', {weekday:'long', timeZone:'UTC'});
  if (!dates.length) return;
  count.textContent = `${dates.length} 份`;
  picker.min = dates[dates.length - 1];
  picker.max = dates[0];
  picker.value = current;
  for (const date of dates) {
    const link = document.createElement('a');
    link.className = 'date-link';
    link.href = `${date}.html`;
    if (date === current) link.setAttribute('aria-current','page');
    const day = document.createElement('span'); day.className='day-icon'; day.textContent=date.slice(-2);
    const text = document.createElement('span'); text.className='date-text';
    const label = document.createElement('strong'); label.textContent=date;
    const weekday = document.createElement('small'); weekday.textContent=format.format(new Date(`${date}T00:00:00Z`));
    const dot = document.createElement('span'); dot.className='date-dot'; dot.setAttribute('aria-hidden','true');
    text.append(label,weekday); link.append(day,text,dot); list.append(link);
  }
  picker.addEventListener('change', () => {
    if (dates.includes(picker.value)) location.href = `${picker.value}.html`;
    else help.textContent = '该日期暂无 PDF，请选择列表中的日期。';
  });
})();
