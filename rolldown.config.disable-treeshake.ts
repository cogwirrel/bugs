import { defineConfig } from 'rolldown';

const disableTreeShake = (pattern: RegExp) => ({
  name: 'disable-treeshake',
  transform: (code: any, id: any) => {
    if (pattern.test(id)) {
      return { code, map: null, moduleSideEffects: 'no-treeshake' };
    }
    return null;
  },
});

export default defineConfig([
  {
    input: 'src/index.ts',
    output: {
      file: 'dist/disable-treeshake/index.cjs',
      format: 'cjs',
      inlineDynamicImports: true,
    },
    platform: 'node',
    plugins: [
      disableTreeShake(/@aws-sdk\/*/)
    ],
  },
]);
