import eslintJs from '@eslint/js'

const eslintConfig = [
  eslintJs.configs.recommended,
  {
    files: ['**/*.{ts,js}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        // Node.js globals
        __dirname: 'readonly',
        __filename: 'readonly',
        process: 'readonly',
        console: 'readonly',
        Buffer: 'readonly',
        global: 'readonly',
        module: 'readonly',
        require: 'readonly',
        exports: 'readonly',
      },
    },
    rules: {
      // Базовые правила для Strapi
      'no-unused-vars': 'warn',
      'no-console': 'off', // Strapi использует console.log
      'prefer-const': 'warn',
      'no-undef': 'off', // TypeScript уже проверяет
    },
  },
  {
    ignores: [
      'node_modules/**',
      'build/**',
      'dist/**',
      '.cache/**',
      'database/**',
      'public/**',
      'types/**',
      '**/*.example.*',
      '**/*.bak',
    ],
  },
]

export default eslintConfig
