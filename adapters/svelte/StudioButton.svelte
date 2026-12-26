<script lang="ts">
  import type { Snippet } from 'svelte';
  let { variant = 'primary', disabled = false, type = 'button', children, onclick }: {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
    disabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
    children?: Snippet;
    onclick?: (event: MouseEvent) => void;
  } = $props();
</script>
<button {type} {disabled} {onclick} class={'ds-button ds-' + variant}>{@render children?.()}</button>
