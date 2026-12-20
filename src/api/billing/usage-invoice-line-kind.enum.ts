/**
 * What a line of an invoice built from usage stands for, so a client can write it in its reader's language. Billing
 * stores these strings on the line; renaming one makes every stored line unreadable as anything but its description.
 */
export enum UsageInvoiceLineKind {
    /** The plan's price for the month. */
    PLAN = 'plan',
    /** One metric's use in the month against what the plan allows. */
    METRIC = 'metric',
}
