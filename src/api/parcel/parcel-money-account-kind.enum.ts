/** Where money sits. Never a full card number: a label and at most the last four digits. */
export enum ParcelMoneyAccountKind {
    BANK = 'bank',
    CARD = 'card',
    CASH = 'cash',
    PAYPAL = 'paypal',
    FORWARDER_BALANCE = 'forwarder-balance',
    OTHER = 'other',
}
