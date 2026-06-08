<script setup lang="ts">
// Try to remove the A, will typecheck error -> A
import { uiPrivateMessage } from '~/constants'
</script>

<template>
  <div>
      {{ uiPrivateMessage }}
  </div>
</template>
