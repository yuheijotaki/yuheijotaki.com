import tsparser from '@typescript-eslint/parser';
import astroPlugin from 'eslint-plugin-astro';

// ESLint は .astro のテンプレート検査専用（a11y と Astro 固有ルール）。
// TS / TSX と .astro の <script> は oxlint が担当する（.oxlintrc.json）。
// oxlint は .astro のテンプレート部分を検査できないため、ここだけ ESLint を残している。
export default [
  ...astroPlugin.configs.recommended,
  ...astroPlugin.configs['jsx-a11y-recommended'],
  {
    files: ['**/*.astro'],
    languageOptions: {
      parserOptions: {
        parser: tsparser,
        extraFileExtensions: ['.astro'],
        sourceType: 'module',
      },
    },
    rules: {
      'astro/no-conflict-set-directives': 'error',
      'astro/no-unused-define-vars-in-style': 'error',
    },
  },
];
