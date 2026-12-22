import type { Nullable } from '../../type/nil.type.js';

import type { DealerImportColumn, DealerImportProblem } from './dealer-import-column.enum.js';

/**
 * `POST /imports/cars`: cells copied out of a spreadsheet, or a CSV file's text. The first line holds the headings. A
 * preview writes nothing; the same text without `isPreview` imports every row, or none.
 */
export interface ImportDealerCarsRequest {
    text: string;
    isPreview: boolean;
}

export interface DealerImportRowProblem {
    column: DealerImportColumn;
    problem: DealerImportProblem;
}

export interface DealerImportRow {
    /** The line in the sheet, counting the headings as 1. */
    line: number;
    title: string;
    clientName: Nullable<string>;
    problems: DealerImportRowProblem[];
}

export interface DealerCarImport {
    isPreview: boolean;
    /** The headings understood, in the sheet's order. */
    columns: DealerImportColumn[];
    /** Headings nobody recognised; their cells are left out. */
    ignoredHeadings: string[];
    rows: DealerImportRow[];
    readyCount: number;
    problemCount: number;
    importedCount: number;
}
