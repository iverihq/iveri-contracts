import type { Nullable } from '../../type/index.js';

/** One supplier's bills in one currency. Currencies are never added together. */
export interface DealerSupplierMoney {
    currency: string;
    /** Bills nobody marked paid, whatever their day. */
    owedMinor: number;
    /** The part of `owedMinor` whose day has passed. */
    overdueMinor: number;
    /** What the company paid between the two days asked for. A bill a client paid is not in it. */
    paidMinor: number;
}

/** A garage, a carrier or an auction, as staff write its name on a bill. Letters large and small are one name. */
export interface DealerSupplierRow {
    /** As it was written last. Null for every bill that names nobody. */
    name: Nullable<string>;
    unpaidBillCount: number;
    money: DealerSupplierMoney[];
}

/**
 * `GET /reports/suppliers?from=&to=` (`DealerReportQuery`): what the company owes each supplier today, and what it paid each
 * between two days. A shared bill counts once, and a bill taken back not at all.
 */
export interface DealerSupplierReport {
    /** The company's own day the debts were worked out on. */
    asOf: string;
    from: string;
    to: string;
    /** Those with something overdue first, then the others that are owed, then the rest by name; at most `DEALER_LIMITS.listRows`. */
    suppliers: DealerSupplierRow[];
    isCut: boolean;
}

/**
 * `GET /suppliers`: names already written on bills, the last used first, to be offered while somebody types one. A person
 * is given only names from bills of the kinds they may record.
 */
export interface DealerSupplierNames {
    names: string[];
}
