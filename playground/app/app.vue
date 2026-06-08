<template>
  <div>
    Nuxt module playground!
  </div>
</template>

<script setup lang="ts">
const { $foo, $bar } = useNuxtApp()
$foo.foo()
$bar.bar()
</script>
