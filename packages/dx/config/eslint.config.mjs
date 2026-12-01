import js from "@eslint/js";
import stylistic from '@stylistic/eslint-plugin';
import importPlugin from "eslint-plugin-import";
import { defineConfig } from 'eslint/config';
import globals from "globals";
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import tseslint from 'typescript-eslint';

const tsconfigRootDir = process.cwd()
const project = join(tsconfigRootDir, 'tsconfig.json')
const restrictedImportPatterns = [{
    group: ['**/dist/*'],
    message: 'Do not import compiled sources directly',
}]

export default defineConfig(
    {
        ignores: ['**/dist/**'],
    },
    js.configs.recommended,
    tseslint.configs.recommended,
    tseslint.configs.stylistic,
    importPlugin.flatConfigs.typescript,
    {
        plugins: {
            '@stylistic': stylistic,
            '@typescript-eslint': tseslint.plugin,
        },
        rules: {
            "@typescript-eslint/consistent-type-definitions": "off",
            "@typescript-eslint/no-empty-object-type": "off",
            "@typescript-eslint/prefer-for-of": "off",
            "@typescript-eslint/no-empty-function": "off"
        }
    },
    {
        files: ["**/*.ts", "**/*.js"],
        languageOptions: {
            parser: tseslint.parser,
            ecmaVersion: 5,
            sourceType: "script",
            parserOptions: {
                tsconfigRootDir,
                project,
            },
        },
        settings: {
            "import/parsers": {
                "@typescript-eslint/parser": [".ts", ".tsx", ".d.ts"],
            },

            "import/resolver": {
                node: {
                    extensions: [".mjs", ".js", ".json", ".ts", ".d.ts"],
                },
            },

            "import/extensions": [".js", ".mjs", ".jsx", ".ts", ".tsx", ".d.ts"],
            "import/external-module-folders": ["node_modules", "node_modules/@types"],
        },
        rules: {
            "@stylistic/max-len": ["error", {
                code: 100,
                ignoreComments: true,
                ignoreStrings: true,
                ignoreTemplateLiterals: true,
            }],

            "@stylistic/lines-between-class-members": ["error", "always", {
                exceptAfterSingleLine: true,
            }],

            "@typescript-eslint/comma-dangle": "off",
            "@typescript-eslint/no-redeclare": ["error"],
            "@typescript-eslint/ban-ts-comment": "off",
            "@typescript-eslint/ban-types": "off",
            "@typescript-eslint/no-explicit-any": "off",
            "@typescript-eslint/no-use-before-define": "off",
            "no-restricted-imports": ["error", {
                "patterns": restrictedImportPatterns
            }]
        },
    },
    {
        basePath: fileURLToPath(new URL('../../casl-prisma/', import.meta.url)),
        files: ['src/**/*.{ts,js}'],
        ignores: ['src/index.ts'],
        rules: {
            'no-restricted-imports': ['error', {
                patterns: [
                    ...restrictedImportPatterns,
                    {
                        group: ['@prisma/client', '@prisma/client/**'],
                        allowTypeImports: true,
                        message: 'Use type-only imports to keep Prisma Client out of runtime bundles.',
                    },
                ],
            }],
        },
    },
    {
        files: ["docs-src/src/**/*.{js,ts}"],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: "module",
            globals: {
                ...globals.browser,
                ...globals.es2021,
            },
        },
    },
    {
        files: ["**/*.spec.{js,ts}"],
        ignores: ['packages/casl-svelte/**/*.spec.ts'],
        languageOptions: {
            globals: {
                ...globals.jest,
                ...globals.browser,
                expect: true,
                spy: true,
                fail: true,
            },
        },
        rules: {
            "@stylistic/semi": ["error", "never"],
            "@typescript-eslint/no-unused-expressions": "off",
            "import/no-extraneous-dependencies": "off",
        },
    }
);
