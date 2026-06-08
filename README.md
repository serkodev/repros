## Reproduce

```bash
# build module
cd module
pnpm i
pnpm build

# use module in playground
cd ../playground
pnpm i
```

1. Open `./playground/app.vue` in VSCode.
2. You can see `$foo` and `$bar` are `unknown` type.
3. Now, replace all `"nuxt/app"` in `./module/dist/runtime/plugin.d.ts` to `"#app`
4. You can see `$foo` and `$bar` are correctly typed.
