import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';

const __dirname = dirname(fileURLToPath(import.meta.url));
const compat = new FlatCompat({ baseDirectory: __dirname });

const eslintConfig = [
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  { ignores: ['.next/**', 'node_modules/**', 'scripts/**', 'next-env.d.ts'] },
  {
    rules: {
      // Photos are pre-sized WebP files with width/height set; serving them directly avoids
      // Vercel Image Optimization usage. Revisit if images move to a CDN loader.
      '@next/next/no-img-element': 'off',
    },
  },
];

export default eslintConfig;
