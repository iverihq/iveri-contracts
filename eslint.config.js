import { node } from '@iveri/eslint-config';

export default [
    ...node,
    { languageOptions: { parserOptions: { tsconfigRootDir: import.meta.dirname } } },
    {
        // Kvali's version-1 import file is a JSON format with snake_case keys, written and proven against real data
        // before this package described it. Its types mirror the file's keys exactly, so these names are not ours to
        // rewrite. Only this one file; every API shape stays camelCase.
        files: ['src/api/parcel/parcel-import-file.type.ts'],
        rules: {
            '@typescript-eslint/naming-convention': [
                'error',
                { selector: 'typeLike', format: ['PascalCase'] },
                { selector: 'variable', format: ['UPPER_CASE'] },
                { selector: 'typeProperty', format: ['snake_case'] },
            ],
        },
    },
];
