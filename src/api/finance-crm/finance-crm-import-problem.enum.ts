/** Why a row, or one cell of it, could not be read. */
export enum FinanceCrmImportProblem {
    NAME_MISSING = 'name-missing',
    NAME_TOO_LONG = 'name-too-long',
    TAX_NUMBER_INVALID = 'tax-number-invalid',
    /** The same tax number stands higher up in this file. */
    TAX_NUMBER_REPEATED = 'tax-number-repeated',
    LEGAL_FORM_UNKNOWN = 'legal-form-unknown',
    YES_NO_UNKNOWN = 'yes-no-unknown',
    SIZE_CATEGORY_UNKNOWN = 'size-category-unknown',
    ACCOUNTING_PROGRAM_UNKNOWN = 'accounting-program-unknown',
    NOTE_TOO_LONG = 'note-too-long',
}
