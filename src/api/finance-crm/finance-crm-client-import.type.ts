import type { Nullable } from '../../type/nil.type.js';

import type { FinanceCrmAccountingProgram } from './finance-crm-accounting-program.enum.js';
import type { FinanceCrmClientFacts } from './finance-crm-client.type.js';
import type { FinanceCrmImportAction } from './finance-crm-import-action.enum.js';
import type { FinanceCrmImportColumn } from './finance-crm-import-column.enum.js';
import type { FinanceCrmImportProblem } from './finance-crm-import-problem.enum.js';

/** One row of a client list, as it was understood. */
export interface FinanceCrmImportRow extends FinanceCrmClientFacts {
    /** The row's number in the file, counting its heading as 1. */
    rowNumber: number;

    action: FinanceCrmImportAction;
    name: string;
    taxNumber: Nullable<string>;
    accountingProgram: Nullable<FinanceCrmAccountingProgram>;
    note: Nullable<string>;

    problems: { column: FinanceCrmImportColumn; problem: FinanceCrmImportProblem }[];
}

/**
 * `POST /clients/import/preview` and `POST /clients/import`, both sent the file itself (`multipart/form-data`, field
 * `file`). The preview writes nothing; the import reads the same file again and answers what it did.
 */
export interface FinanceCrmClientImport {
    isPreview: boolean;

    /** The columns that were recognised, in the file's order. */
    columns: FinanceCrmImportColumn[];

    /** Headings nobody recognised, so a person can see what was left out. */
    unknownHeadings: string[];

    addCount: number;
    alreadyHereCount: number;
    skipCount: number;
    rows: FinanceCrmImportRow[];
}
