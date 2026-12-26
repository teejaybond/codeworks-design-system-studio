const theme = document.getElementById('theme');
function applyTheme(dark) {
  document.body.dataset.theme = dark ? 'dark' : 'light';
  document.body.style.background = dark ? '#142033' : '';
  document.body.style.color = dark ? '#edf2fa' : '';
  document.querySelectorAll('.panel').forEach(el => {
    el.style.background = dark ? '#202d42' : '';
    el.style.borderColor = dark ? '#36465e' : '';
  });
  theme.textContent = dark ? 'Light preview' : 'Dark preview';
  theme.setAttribute('aria-pressed', String(dark));
}
try { applyTheme(localStorage.getItem('studio-theme') === 'dark'); } catch (e) { applyTheme(false); }
theme.addEventListener('click', () => {
  const dark = document.body.dataset.theme !== 'dark';
  applyTheme(dark);
  try { localStorage.setItem('studio-theme', dark ? 'dark' : 'light'); } catch (e) {}
});
document.querySelectorAll('[data-selection]').forEach(root => {
  const multiple = root.dataset.selection === 'multiple';
  const options = multiple ? ['Design', 'Research', 'Engineering', 'Writing', 'Analytics'] : ['Canada', 'Ghana', 'Nigeria', 'United Kingdom', 'United States'];
  const input = root.querySelector('input');
  const control = root.querySelector('.ds-combobox-control');
  const list = root.querySelector('ul');
  let values = [], active = -1, open = false;
  function filtered() { return options.filter(v => v.toLowerCase().includes(input.value.toLowerCase().trim())); }
  function render() {
    list.replaceChildren();
    control.querySelectorAll('.ds-selection-chip').forEach(el => el.remove());
    if (multiple) values.forEach(value => {
      const chip = document.createElement('span');
      chip.className = 'ds-selection-chip';
      chip.append(value);
      const remove = document.createElement('button');
      remove.type = 'button'; remove.textContent = '×'; remove.setAttribute('aria-label', 'Remove ' + value);
      remove.onclick = () => { values = values.filter(v => v !== value); input.focus(); render(); };
      chip.append(remove); control.insertBefore(chip, input);
    });
    list.hidden = !open;
    input.setAttribute('aria-expanded', String(open));
    input.removeAttribute('aria-activedescendant');
    filtered().forEach((value, index) => {
      const item = document.createElement('li');
      item.id = list.id + '-' + index;
      item.className = 'ds-option';
      item.dataset.active = String(index === active);
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', String(values.includes(value)));
      item.textContent = value + (values.includes(value) ? ' ✓' : '');
      if (index === active && open) input.setAttribute('aria-activedescendant', item.id);
      item.onmousedown = e => e.preventDefault();
      item.onclick = () => choose(value);
      list.append(item);
    });
    if (!filtered().length) {
      const empty = document.createElement('li'); empty.className = 'ds-options-empty'; empty.textContent = 'No results found'; list.append(empty);
    }
  }
  function choose(value) {
    values = multiple ? values.includes(value) ? values.filter(v => v !== value) : [...values, value] : [value];
    input.value = multiple ? '' : value;
    active = -1; open = multiple; render();
  }
  input.onfocus = () => { if (!multiple) input.value = ''; open = true; render(); };
  input.onclick = () => { open = true; render(); };
  input.oninput = () => { active = -1; open = true; render(); };
  root.addEventListener('focusout', e => {
    if (!root.contains(e.relatedTarget)) { open = false; active = -1; if (!multiple) input.value = values[0] || ''; else input.value = ''; render(); }
  });
  input.onkeydown = e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); open = true;
      const count = filtered().length;
      if (count) active = active < 0 ? e.key === 'ArrowDown' ? 0 : count - 1 : (active + (e.key === 'ArrowDown' ? 1 : -1) + count) % count;
      render();
    } else if (e.key === 'Enter' && open && active >= 0) { e.preventDefault(); choose(filtered()[active]); }
    else if (e.key === 'Escape') { open = false; active = -1; input.value = multiple ? '' : values[0] || ''; render(); }
    else if (e.key === 'Tab') { open = false; render(); }
  };
  render();
});
