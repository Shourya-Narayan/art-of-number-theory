import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

export default [
  {
    ignores: [
      'dist/**/*',
      'dev-dist/**/*',
      'node_modules/**/*',
      'coverage/**/*',
      '.aistudio/**/*',
      'src/**/*',
      'server/**/*',
      'scripts/**/*',
      'tests/**/*',
      'server.ts',
      '*.ts',
      '*.tsx',
      '*.mjs',
      '*.js',
    ],
  },
  firebaseRulesPlugin.configs['flat/recommended'],
];
