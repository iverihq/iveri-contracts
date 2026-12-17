/** What a business spent money on that is not goods for sale. */
export enum ParcelBusinessExpenseCategory {
    PACKAGING = 'packaging',
    ADVERTISING = 'advertising',
    /** Delivery to buyers not tied to one sale (a sale's own delivery cost is on the sale). */
    DELIVERY = 'delivery',
    PHONE = 'phone',
    RENT = 'rent',
    /** A forwarder's or a marketplace's subscription. */
    SUBSCRIPTION = 'subscription',
    /** Bank and payment fees. */
    FEES = 'fees',
    OTHER = 'other',
}
