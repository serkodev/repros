class Bar {
  bar() {
  }
}

export default defineNuxtPlugin(() => {
  const bar = new Bar()

  return {
    provide: { bar },
  }
})
