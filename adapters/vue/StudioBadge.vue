<script setup lang="ts">
withDefaults(defineProps<{ tone?: 'info' | 'success' | 'warning' | 'error' }>(), { tone: 'info' });
</script>
<template><span :class="['ds-badge', 'ds-badge-' + tone]"><slot /></span></template>
