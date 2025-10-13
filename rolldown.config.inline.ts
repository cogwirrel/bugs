import { defineConfig } from 'rolldown';

export default defineConfig([
  {
    input: 'src/index.ts',
    output: {
      file: 'dist/inline/index.cjs',
      format: 'cjs',
      inlineDynamicImports: true,
    },
    platform: 'node',
  },
]);
