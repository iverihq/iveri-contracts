/** A statement upload: waiting for its columns, waiting for decisions, or every line settled. */
export enum ParcelBankStatementStatus {
    NEEDS_MAPPING = 'needs-mapping',
    REVIEW = 'review',
    APPLIED = 'applied',
}
