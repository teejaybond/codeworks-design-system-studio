export default function dsSelection({ options = [], value = null, multiple = false, disabled = false }) {
  return {
    options, value, multiple, disabled, open: false, query: '', active: -1,
    get values() { return this.multiple ? (Array.isArray(this.value) ? this.value : []) : this.value == null || this.value === '' ? [] : [this.value]; },
    get selected() { return this.options.filter(option => this.values.includes(option.value)); },
    get filtered() { return this.options.filter(option => option.label.toLocaleLowerCase().includes(this.query.trim().toLocaleLowerCase())); },
    get display() { return this.open || this.multiple ? this.query : (this.selected[0]?.label ?? ''); },
    close() { this.open = false; this.query = ''; this.active = -1; },
    choose(option) {
      if (!option || option.disabled || this.disabled) return;
      if (this.multiple) {
        this.value = this.values.includes(option.value) ? this.values.filter(v => v !== option.value) : [...this.values, option.value];
        this.query = ''; this.active = -1;
      } else { this.value = option.value; this.close(); }
    },
    remove(value) { if (!this.disabled) this.value = this.values.filter(v => v !== value); },
    move(direction) {
      this.open = true;
      const enabled = this.filtered.map((option, index) => option.disabled ? -1 : index).filter(index => index >= 0);
      if (!enabled.length) return;
      const position = enabled.indexOf(this.active);
      this.active = enabled[position < 0 ? direction > 0 ? 0 : enabled.length - 1 : (position + direction + enabled.length) % enabled.length];
    },
    keydown(event) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault(); this.move(event.key === 'ArrowDown' ? 1 : -1);
      } else if (event.key === 'Enter' && this.open && this.active >= 0) {
        event.preventDefault(); this.choose(this.filtered[this.active]);
      } else if (event.key === 'Escape' && this.open) {
        event.preventDefault(); this.close();
      } else if (event.key === 'Tab') this.close();
    }
  };
}
