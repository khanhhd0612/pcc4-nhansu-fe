import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
    globalIgnores(['dist', 'node_modules', 'build', '*.min.js']),
    
    {
        files: ['**/*.{js,jsx}'],
        
        extends: [
            js.configs.recommended,
            reactHooks.configs.flat.recommended,
            reactRefresh.configs.vite,
        ],
        
        languageOptions: {
            ecmaVersion: 2020,
            globals: {
                ...globals.browser,
                ...globals.node,
            },
            parserOptions: {
                ecmaVersion: 'latest',
                ecmaFeatures: { jsx: true },
                sourceType: 'module',
            },
        },
        
        rules: {
            ...js.configs.recommended.rules,
            
            'no-unused-vars': ['warn', { 
                varsIgnorePattern: '^_',
                argsIgnorePattern: '^_',
                destructuredArrayIgnorePattern: '^_',
            }],
            
            'no-console': ['warn', { allow: ['warn', 'error'] }],
            
            'react-hooks/rules-of-hooks': 'error',
            'react-hooks/exhaustive-deps': 'warn',
            
            'react-refresh/only-export-components': [
                'warn',
                { allowConstantExport: true },
            ],
            
            'prefer-const': 'warn',
            
            'no-var': 'warn',
            
            'object-shorthand': 'warn',
            
            'quote-props': ['warn', 'as-needed'],
            
            'array-callback-return': 'warn',
            
            'default-case': 'warn',
            
            'no-empty-function': ['warn', { 
                allow: ['arrowFunctions', 'functions', 'methods'],
            }],
            
            'no-implicit-coercion': ['warn', { 
                boolean: false,
                number: true,
                string: true,
            }],
            
            'prefer-template': 'warn',
            
            'prefer-spread': 'warn',
            
            'no-return-await': 'warn',
        },
    },
    
    {
        files: ['**/*.test.{js,jsx}'],
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
                describe: 'readonly',
                it: 'readonly',
                expect: 'readonly',
                jest: 'readonly',
                test: 'readonly',
                beforeEach: 'readonly',
                afterEach: 'readonly',
                vi: 'readonly',
            },
        },
        rules: {
            'no-unused-vars': 'off',
        },
    },
]);
