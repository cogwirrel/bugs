# Strands Zod Version Mismatch

## Reproduce the issue with this codebase

`yarn install && yarn build`

Observe the type mismatch error!

## Reproduce step by step

1. `yarn init` and set up basic typescript project
2. `yarn add zod@4.3.5` (any recent but non-latest version - at time of writing latest is `4.3.6`)
3. `yarn add @strands-agents/sdk` (this installs `zod@4.3.6`!)
4. Add a tool and observe zod type mismatch error

```
$ tsc
src/index.ts:7:3 - error TS2322: Type 'ZodObject<{ a: ZodNumber; b: ZodNumber; }, $strip>' is not assignable to type 'ZodType<unknown, unknown, $ZodTypeInternals<unknown, unknown>>'.
  Types of property 'toJSONSchema' are incompatible.
    Type '(params?: ToJSONSchemaParams | undefined) => ZodStandardJSONSchemaPayload<ZodObject<{ a: ZodNumber; b: ZodNumber; }, $strip>>' is not assignable to type '(params?: ToJSONSchemaParams | undefined) => ZodStandardJSONSchemaPayload<ZodType<unknown, unknown, $ZodTypeInternals<unknown, unknown>>>'.
      Types of parameters 'params' and 'params' are incompatible.
        Type 'import("/Users/jacsteve/test/bugs/node_modules/@strands-agents/sdk/node_modules/zod/v4/core/to-json-schema").ToJSONSchemaParams | undefined' is not assignable to type 'import("/Users/jacsteve/test/bugs/node_modules/zod/v4/core/to-json-schema").ToJSONSchemaParams | undefined'.
          Type 'import("/Users/jacsteve/test/bugs/node_modules/@strands-agents/sdk/node_modules/zod/v4/core/to-json-schema").ToJSONSchemaParams' is not assignable to type 'import("/Users/jacsteve/test/bugs/node_modules/zod/v4/core/to-json-schema").ToJSONSchemaParams'.
            Types of property 'override' are incompatible.
              Type '((ctx: { zodSchema: import("/Users/jacsteve/test/bugs/node_modules/@strands-agents/sdk/node_modules/zod/v4/core/schemas").$ZodTypes; jsonSchema: import("/Users/jacsteve/test/bugs/node_modules/@strands-agents/sdk/node_modules/zod/v4/core/json-schema").JSONSchema; path: (string | number)[]; }) => void) | undefined' is not assignable to type '((ctx: { zodSchema: import("/Users/jacsteve/test/bugs/node_modules/zod/v4/core/schemas").$ZodTypes; jsonSchema: import("/Users/jacsteve/test/bugs/node_modules/zod/v4/core/json-schema").JSONSchema; path: (string | number)[]; }) => void) | undefined'.
                Type '(ctx: { zodSchema: import("/Users/jacsteve/test/bugs/node_modules/@strands-agents/sdk/node_modules/zod/v4/core/schemas").$ZodTypes; jsonSchema: import("/Users/jacsteve/test/bugs/node_modules/@strands-agents/sdk/node_modules/zod/v4/core/json-schema").JSONSchema; path: (string | number)[]; }) => void' is not assignable to type '(ctx: { zodSchema: import("/Users/jacsteve/test/bugs/node_modules/zod/v4/core/schemas").$ZodTypes; jsonSchema: import("/Users/jacsteve/test/bugs/node_modules/zod/v4/core/json-schema").JSONSchema; path: (string | number)[]; }) => void'.
                  Types of parameters 'ctx' and 'ctx' are incompatible.
                    Type '{ zodSchema: import("/Users/jacsteve/test/bugs/node_modules/zod/v4/core/schemas").$ZodTypes; jsonSchema: import("/Users/jacsteve/test/bugs/node_modules/zod/v4/core/json-schema").JSONSchema; path: (string | number)[]; }' is not assignable to type '{ zodSchema: import("/Users/jacsteve/test/bugs/node_modules/@strands-agents/sdk/node_modules/zod/v4/core/schemas").$ZodTypes; jsonSchema: import("/Users/jacsteve/test/bugs/node_modules/@strands-agents/sdk/node_modules/zod/v4/core/json-schema").JSONSchema; path: (string | number)[]; }'.
                      Types of property 'zodSchema' are incompatible.
                        Type 'import("/Users/jacsteve/test/bugs/node_modules/zod/v4/core/schemas").$ZodTypes' is not assignable to type 'import("/Users/jacsteve/test/bugs/node_modules/@strands-agents/sdk/node_modules/zod/v4/core/schemas").$ZodTypes'.
                          Type '$ZodFunction<$ZodFunctionArgs, $ZodFunctionOut>' is not assignable to type '$ZodTypes'.
                            Type 'import("/Users/jacsteve/test/bugs/node_modules/zod/v4/core/schemas").$ZodFunction<import("/Users/jacsteve/test/bugs/node_modules/zod/v4/core/schemas").$ZodFunctionArgs, import("/Users/jacsteve/test/bugs/node_modules/zod/v4/core/schemas").$ZodFunctionOut>' is not assignable to type 'import("/Users/jacsteve/test/bugs/node_modules/@strands-agents/sdk/node_modules/zod/v4/core/schemas").$ZodFunction<import("/Users/jacsteve/test/bugs/node_modules/@strands-agents/sdk/node_modules/zod/v4/core/schemas").$ZodFunctionArgs, import("/Users/jacsteve/test/bugs/node_modules/@strands-agents/sdk/node_modules/zo...'.
                              The types returned by 'output(...).implement(...)(...)' are incompatible between these types.
                                Type 'ReturnType<F> extends ReturnType<import("/Users/jacsteve/test/bugs/node_modules/zod/v4/core/schemas").$InferOuterFunctionType<import("/Users/jacsteve/test/bugs/node_modules/zod/v4/core/schemas").$ZodFunctionArgs, NewReturns>> ? ReturnType<...> & ReturnType<...> : ReturnType<...>' is not assignable to type 'ReturnType<F> extends ReturnType<import("/Users/jacsteve/test/bugs/node_modules/@strands-agents/sdk/node_modules/zod/v4/core/schemas").$InferOuterFunctionType<import("/Users/jacsteve/test/bugs/node_modules/@strands-agents/sdk/node_modules/zod/v4/core/schemas").$ZodFunctionArgs, NewReturns>> ? ReturnType<...> & Retur...'.
                                  Type 'ReturnType<$InferOuterFunctionType<$ZodFunctionArgs, NewReturns>> | (ReturnType<$InferOuterFunctionType<$ZodFunctionArgs, NewReturns>> & ReturnType<...>)' is not assignable to type 'ReturnType<F> extends ReturnType<$InferOuterFunctionType<$ZodFunctionArgs, NewReturns>> ? ReturnType<...> & ReturnType<...> : ReturnType<...>'.
                                    Type 'ReturnType<$InferOuterFunctionType<$ZodFunctionArgs, NewReturns>>' is not assignable to type 'ReturnType<F> extends ReturnType<$InferOuterFunctionType<$ZodFunctionArgs, NewReturns>> ? ReturnType<...> & ReturnType<...> : ReturnType<...>'.
                                      Type 'output<NewReturns>' is not assignable to type 'ReturnType<F> extends ReturnType<$InferOuterFunctionType<$ZodFunctionArgs, NewReturns>> ? ReturnType<...> & ReturnType<...> : ReturnType<...>'.
                                        Type 'unknown' is not assignable to type 'ReturnType<F> extends ReturnType<$InferOuterFunctionType<$ZodFunctionArgs, NewReturns>> ? ReturnType<...> & ReturnType<...> : ReturnType<...>'.

7   inputSchema: z.object({
    ~~~~~~~~~~~

  node_modules/@strands-agents/sdk/dist/src/tools/zod-tool.d.ts:23:5
    23     inputSchema?: TInput;
           ~~~~~~~~~~~
    The expected type comes from property 'inputSchema' which is declared here on type 'ToolConfig<ZodType<unknown, unknown, $ZodTypeInternals<unknown, unknown>> | undefined, JSONValue>'

src/index.ts:7:16 - error TS2589: Type instantiation is excessively deep and possibly infinite.

 7   inputSchema: z.object({
                  ~~~~~~~~~~
 8     a: z.number(),
   ~~~~~~~~~~~~~~~~~~
 9     b: z.number(),
   ~~~~~~~~~~~~~~~~~~
10   }),
   ~~~~

src/index.ts:11:3 - error TS2322: Type '({ a, b }: { a: any; b: any; }) => any' is not assignable to type '(input: unknown, context?: ToolContext | undefined) => JSONValue | AsyncGenerator<unknown, JSONValue, never> | Promise<JSONValue>'.
  Types of parameters '__0' and 'input' are incompatible.
    Type 'unknown' is not assignable to type '{ a: any; b: any; }'.

11   callback: ({ a, b }) => a + b,
     ~~~~~~~~

  node_modules/@strands-agents/sdk/dist/src/tools/zod-tool.d.ts:31:5
    31     callback: (input: ZodInferred<TInput>, context?: ToolContext) => AsyncGenerator<unknown, TReturn, never> | Promise<TReturn> | TReturn;
           ~~~~~~~~
    The expected type comes from property 'callback' which is declared here on type 'ToolConfig<ZodType<unknown, unknown, $ZodTypeInternals<unknown, unknown>> | undefined, JSONValue>'


Found 3 errors in the same file, starting at: src/index.ts:7

error Command failed with exit code 2.
```