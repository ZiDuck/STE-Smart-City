import eslint from '@eslint/js';
import prettier from 'eslint-plugin-prettier';
import prettierRecommended from 'eslint-plugin-prettier/recommended';
import tsEslint from 'typescript-eslint';
import prettierConfig from './.prettierrc' assert { type: 'json' };

export default tsEslint.config(
    eslint.configs.recommended,
    ...tsEslint.configs.recommended,
    prettierRecommended,
    {
        plugins: {
            prettier,
        },
        rules: {
            'prettier/prettier': ['error', prettierConfig],
            '@typescript-eslint/interface-name-prefix': 'off',
            '@typescript-eslint/explicit-function-return-type': 'off',
            '@typescript-eslint/explicit-module-boundary-types': 'off',
            '@typescript-eslint/no-explicit-any': 'off',
            '@typescript-eslint/no-unused-vars': [
                'warn',
                {
                    argsIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                    caughtErrorsIgnorePattern: '^_',
                },
            ],
        },
    },
);
