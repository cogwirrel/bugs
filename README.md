# Rolldown Dynamic Imports with AWS JS SDK v3

Install first

```
pnpm install
```

## Without `inlineDynamicImports`

```bash
pnpm exec rolldown -c rolldown.config.no-inline.ts
```

Rolldown throws an error:

```
thread '<unnamed>' panicked at crates/rolldown/src/module_finalizers/mod.rs:972:83:
no entry found for key
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace

thread '<unnamed>' panicked at crates/rolldown/src/module_finalizers/mod.rs:972:83:
no entry found for key

 ERROR  Panic in async function
```

## With `inlineDynamicImports: true`

```bash
pnpm exec rolldown -c rolldown.config.inline.ts
```

Omits code from `@aws-sdk/credential-provider-ini`. When I run this I get a missing `fromIni` method:

```
$ node dist/inline/index.cjs
/Users/jacsteve/test/rolldown-dynamic-treeshake/dist/inline/index.cjs:17174
                return fromIni(init)();
                       ^

TypeError: fromIni is not a function
    at /Users/jacsteve/test/rolldown-dynamic-treeshake/dist/inline/index.cjs:17174:10
    at async /Users/jacsteve/test/rolldown-dynamic-treeshake/dist/inline/index.cjs:7375:11
    at async coalesceProvider (/Users/jacsteve/test/rolldown-dynamic-treeshake/dist/inline/index.cjs:7392:16)
    at async /Users/jacsteve/test/rolldown-dynamic-treeshake/dist/inline/index.cjs:7405:56
    at async /Users/jacsteve/test/rolldown-dynamic-treeshake/dist/inline/index.cjs:1684:15
    at async /Users/jacsteve/test/rolldown-dynamic-treeshake/dist/inline/index.cjs:1442:21

Node.js v22.14.0
```

## Disable Tree Shaking for @aws-sdk works

```bash
pnpm exec rolldown -c rolldown.config.disable-treeshake.ts
```

This creates a working bundle (the exception thrown is due to a missing dynamodb table which is what we want):

```
$ node dist/disable-treeshake/index.cjs
/Users/jacsteve/test/rolldown-dynamic-treeshake/dist/disable-treeshake/index.cjs:21380
                const exception = new ResourceNotFoundException({
                                  ^

ResourceNotFoundException: Requested resource not found
...
```
