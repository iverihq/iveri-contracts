export enum DealerPaymentKind {
    PAYMENT = 'payment',
    /** Money given back. Its amounts are negative. */
    REFUND = 'refund',
    /** Undoes a line recorded by mistake. Its amounts are that line's, negated. */
    CORRECTION = 'correction',
}

export enum DealerPaymentMethod {
    CASH = 'cash',
    TRANSFER = 'transfer',
    CARD = 'card',
    /** Paid by the client straight to the auction or carrier: it settles that bill and never was the company's money. */
    TO_SUPPLIER = 'to-supplier',
    /** A car given in part payment. Only `POST /deals/:dealId/trade-ins` records one. */
    TRADE_IN = 'trade-in',
}

/** Where the rate written on a payment came from. */
export enum DealerRateSource {
    SAME_CURRENCY = 'same-currency',
    NATIONAL_BANK = 'national-bank',
    AGREED = 'agreed',
}
