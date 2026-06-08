1. Install `vue-tsc` from `@vue/language-tools` commit `0290ac6af9d4c64b40d1f99ed430bf341b491ae5` 
2. Go to `./packages/app` folder and run `pnpm typecheck` there is no error
3. Go to `./packages/ui/HelloWorld.vue`, remove the `A` character from the comment
4. Run step 2 again and will see the error

Original issue date: Dec 15, 2023
