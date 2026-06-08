import { defineNuxtPlugin } from '#app'

class Foo {
  foo() {
  }
}

export default defineNuxtPlugin(() => {
  const foo = new Foo()

  return {
    provide: { foo },
  }
})
