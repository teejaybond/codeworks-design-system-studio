<script lang="ts">
  import type { Snippet } from 'svelte';
  let { tone = 'info', children }: {
    tone?: 'info' | 'success' | 'warning' | 'error';
    children?: Snippet;
  } = $props();
</script>
<span class={'ds-badge ds-badge-' + tone}>{@render children?.()}</span>
