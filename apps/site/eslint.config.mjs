import eslintJs from '@eslint/js'
import eslintTs from 'typescript-eslint'
import pluginReact from 'eslint-plugin-react'
import eslintConfigPrettier from 'eslint-config-prettier'
import reactHooks from 'eslint-plugin-react-hooks'
import reactCompiler from 'eslint-plugin-react-compiler'
import pluginQuery from '@tanstack/eslint-plugin-query'
import pluginImport from 'eslint-plugin-import'

const eslintConfig = [
  eslintJs.configs.recommended,
  ...eslintTs.configs.recommended,
  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    plugins: {
      react: pluginReact,
      'react-hooks': reactHooks,
      'react-compiler': reactCompiler,
      '@tanstack/query': pluginQuery,
      import: pluginImport,
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
    rules: {
      // React правила
      ...pluginReact.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      ...reactCompiler.configs.recommended.rules,
      ...pluginQuery.configs.recommended.rules,

      // Дополнительные правила
      'react/jsx-uses-react': 'off', // не нужен в React 17+
      'react/react-in-jsx-scope': 'off', // не нужен в React 17+
      'react/prop-types': 'off', // используем TypeScript
      'react-hooks/exhaustive-deps': 'warn',

      // Импорты
      'import/order': [
        'warn',
        {
          groups: [
            'builtin', // Built-in imports (come from NodeJS native) go first
            'external', // <- External imports
            'internal', // <- Absolute imports
            ['sibling', 'parent'], // <- Relative imports, the sibling and parent types they can be mingled together
            'index', // <- Home imports
            'unknown', // <- unknown
          ],
          'newlines-between': 'always',
          alphabetize: {
            /* sort in ascending order. Options: ["ignore", "asc", "desc"] */
            order: 'asc',
            /* ignore case. Options: [true, false] */
            caseInsensitive: true,
          },
        },
      ],
      'import/no-duplicates': 'error',
      'import/no-unresolved': 'off', // TypeScript уже проверяет
    },
  },
  eslintConfigPrettier, // отключает конфликтующие с Prettier правила
  {
    ignores: ['node_modules/**', '.next/**', 'out/**', 'build/**', 'next-env.d.ts'],
  },
]

export default eslintConfig
