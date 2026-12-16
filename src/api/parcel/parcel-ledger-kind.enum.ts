/** What a ledger entry paid for. A refund is a negative entry tied to its order. */
export enum ParcelLedgerKind {
    GOODS = 'goods',
    SHOP_SHIPPING = 'shop-shipping',
    TRANSPORT_FEE = 'transport-fee',
    CUSTOMS_DUTY = 'customs-duty',
    INSURANCE = 'insurance',
    HOME_DELIVERY = 'home-delivery',
    REFUND = 'refund',
    TRANSFER = 'transfer',
    OTHER = 'other',
}
