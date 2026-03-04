import { defineConfig } from '@rslib/core';

export default defineConfig({
  lib: [
    {
      format: 'esm',
      output: {
        distPath: { root: 'dist/esm' },
      },
      dts: {
        distPath: './dist/types',
      },
    },
    {
      format: 'cjs',
      output: {
        distPath: { root: 'dist/cjs' },
      },
    },
  ],
  source: {
    entry: {
      index: './src/index.ts',
      client: './src/client.ts',
      constants: './src/constants.ts',
      webhooks: './src/webhooks.ts',
      errors: './src/errors.ts',
      'types/Types': './src/types/Types.ts',
    },
  },
  output: {
    target: 'node',
  },
});
