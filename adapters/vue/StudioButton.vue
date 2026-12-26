<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'; disabled?: boolean; type?: 'button' | 'submit' | 'reset' }>(), { variant: 'primary', type: 'button' });
</script>
<template>
  <button :type="type" :disabled="disabled" :class="['ds-button', 'ds-' + variant]"><slot /></button>
</template>
