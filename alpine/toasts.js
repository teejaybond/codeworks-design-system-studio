export default function dsToasts() {
  return {
    notices: [], counter: 0, timers: new Map(),
    add({message, tone = 'info'} = {}) {
      if (!message) return;
      if (!['info','success','warning','error'].includes(tone)) tone = 'info';
      const id = ++this.counter;
      this.notices.push({id, message, tone});
      this.timers.set(id, setTimeout(() => this.dismiss(id), 6000));
    },
    dismiss(id) {
      clearTimeout(this.timers.get(id)); this.timers.delete(id);
      this.notices = this.notices.filter(n => n.id !== id);
    },
    destroy() { this.timers.forEach(clearTimeout); this.timers.clear(); }
  };
}
