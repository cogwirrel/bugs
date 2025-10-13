import { defineConfig } from 'rolldown';

export default defineConfig([
  {
    input: 'src/index.ts',
    output: {
      dir: 'dist/no-inline',
      format: 'cjs',
    },
    platform: 'node',
  },
]);
