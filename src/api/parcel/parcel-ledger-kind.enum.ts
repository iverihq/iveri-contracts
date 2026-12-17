/** What a ledger entry paid for. A refund and a sale are negative entries (money in). */
export enum ParcelLedgerKind {
    GOODS = 'goods',
    SHOP_SHIPPING = 'shop-shipping',
    TRANSPORT_FEE = 'transport-fee',
    CUSTOMS_DUTY = 'customs-duty',
    INSURANCE = 'insurance',
    HOME_DELIVERY = 'home-delivery',
    REFUND = 'refund',
    TRANSFER = 'transfer',
    /** A business's money in from a buyer: a negative entry, like a refund. Business books only. */
    SALE = 'sale',
    /** A business's money back to a buyer for a return. Business books only. */
    SALE_REFUND = 'sale-refund',
    /** A business's cost that is not goods for sale, a sale's delivery included. Business books only. */
    BUSINESS_EXPENSE = 'business-expense',
    OTHER = 'other',
}
