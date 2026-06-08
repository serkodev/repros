<script setup lang="ts">
import UiHelloWorld from '@nuxt-monorepo/ui/components/HelloWorld.vue';
</script>

<template>
  <div>
    <UiHelloWorld />
  </div>
</template>

<style scoped lang="scss">
.parent {
  .child {
    color: blue;
  }
}
</style>
