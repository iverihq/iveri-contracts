/** The in-app and e-mail notices Kvali sends. Each is a built-in template `parcel.<value>` in iveri-notification-api. */
export enum ParcelNoticeKind {
    PARCEL_AT_WAREHOUSE = 'parcel-at-warehouse',
    DECLARATION_NEEDED = 'declaration-needed',
    CUSTOMS_LIMIT_NEAR = 'customs-limit-near',
    FEE_SET = 'fee-set',
    NOT_YET_ARRIVED = 'not-yet-arrived',
    BUDGET_REACHED = 'budget-reached',
    IMPORT_FINISHED = 'import-finished',
}
