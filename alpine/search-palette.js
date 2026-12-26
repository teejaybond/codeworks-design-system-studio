export default function dsSearchPalette({ items = [] } = {}) {
  return {
    items, query: '', active: 0,
    get results() {
      const q = this.query.trim().toLowerCase();
      return this.items.filter(item => [item.label,item.description,item.keywords].join(' ').toLowerCase().includes(q)).slice(0,12);
    },
    open() {
      if (this.$refs.dialog.open || document.querySelector('dialog[open]')) return;
      this.query = ''; this.active = 0; this.$refs.dialog.showModal();
      this.$nextTick(() => this.$refs.query.focus());
    },
    shortcut(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !document.querySelector('dialog[open]')) {
        event.preventDefault(); this.open();
      }
    },
    move(direction) {
      if (!this.results.length) return;
      this.active = (this.active + direction + this.results.length) % this.results.length;
      this.$nextTick(() => this.$refs.results.querySelector('[aria-selected="true"]')?.scrollIntoView({block:'nearest'}));
    },
    choose(item) {
      if (!item) return;
      this.$refs.dialog.close();
      this.$dispatch('search-select', { item });
    }
  };
}
