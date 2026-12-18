import type { Nullable } from '../../type/nil.type.js';

/**
 * The version-1 import and export file: one JSON document per household.
 *
 * Its keys and enum values are snake_case, as the format was written and proven against real data; the API's own
 * shapes stay camelCase and kebab-case. `ref`s are local to the file. Every documented key is present, as `null` when
 * unknown, and an importer ignores keys it does not know. Amounts are decimals in the file and become minor units on
 * import. The rules are in `iveri-infra/docs/parcel-plan.md` ("Import format"); `parcel-api` validates a file against
 * them and answers a dry run with every refusal.
 */
export const PARCEL_IMPORT_FORMAT = 'parcel-import';
export const PARCEL_IMPORT_VERSION = 1;
/** The file's name inside a zip upload that carries its files with it. */
export const PARCEL_IMPORT_ARCHIVE_ENTRY = 'kvali-import-v1.json';

export type ParcelFileParcelStatus = 'expected' | 'at_warehouse' | 'in_transit' | 'arrived' | 'delivered' | 'lost';

export type ParcelFileOrderStatus =
    'placed' | 'shipped' | 'at_warehouse' | 'arrived' | 'delivered' | 'refunded' | 'cancelled' | 'lost';

export type ParcelFileLinkMethod = 'tracking' | 'declaration' | 'suggested' | 'manual' | 'hand';

export type ParcelFileCategorySource = 'name' | 'declaration' | 'guess' | 'manual';

export type ParcelFileChargeKind = 'transport_fee' | 'customs_duty' | 'home_delivery' | 'insurance' | 'other';

export type ParcelFileLedgerKind =
    'goods' | 'shop_shipping' | 'transport_fee' | 'customs_duty' | 'insurance' | 'home_delivery' | 'refund' | 'other';

/** A decimal amount and its currency, as the file writes money. */
export interface ParcelFileMoney {
    amount: number;
    currency: string;
}

export interface ParcelFilePerson {
    ref: string;
    name: string;
}

export interface ParcelFileForwarderAccount {
    ref: string;
    person: string;
    /** A forwarder key from the catalogue: `kiwipost`. */
    forwarder: string;
    room: string;
    login_label: Nullable<string>;
    /** Warehouse keys: `kiwipost:CN:air`. */
    warehouses: string[];
}

export interface ParcelFileShopAccount {
    ref: string;
    /** The shop's main domain: `adidas.com`. */
    shop: string;
    login_label: Nullable<string>;
}

export interface ParcelFileShipment {
    tracking: Nullable<string>;
    carrier: Nullable<string>;
    shop_shipment: Nullable<string>;
    shipped: Nullable<string>;
    delivered: Nullable<string>;
    shop_status: Nullable<string>;
}

export interface ParcelFileOrderItem {
    ref: string;
    name: string;
    variant: Nullable<string>;
    qty: number;
    /** For the whole line, all of `qty`. */
    list_price: Nullable<number>;
    /** For the whole line, all of `qty`. */
    price_paid: number;
    article: Nullable<string>;
    photo_url: Nullable<string>;
    photo: Nullable<string>;
    shop_status: Nullable<string>;
    category: Nullable<string>;
    category_source: Nullable<ParcelFileCategorySource>;
}

export interface ParcelFileOrder {
    ref: string;
    shop: string;
    shop_account: Nullable<string>;
    number: string;
    date: string;
    /** Who the purchase is for; the ship-to account's person when missing. */
    person: Nullable<string>;
    seller: Nullable<string>;
    currency: string;
    goods_total: Nullable<number>;
    discount: Nullable<number>;
    shipping: Nullable<number>;
    total_paid: number;
    /**
     * One of Kvali's words. A shop's own word (`ready_for_delivery_home`) is accepted too: it is kept as `shop_status`
     * and read as the nearest Kvali status, `placed` when nothing fits, so a new shop word never refuses a file.
     */
    status: ParcelFileOrderStatus | (string & {});
    /** The shop's own word for the order's state, when the file keeps it apart from `status`. */
    shop_status?: Nullable<string>;
    /**
     * The storefront's country, ISO 3166-1 alpha-2 (`GR` for zara.com/gr). Optional: a file without it still imports, and
     * the country is then read from the shop domain or the shop account's login where they name one.
     */
    storefront_country?: Nullable<string>;
    ship_to: Nullable<{ forwarder_account: string; warehouse: Nullable<string> }>;
    shipments: ParcelFileShipment[];
    /** Paths relative to `attachments_base`. */
    invoices: string[];
    items: ParcelFileOrderItem[];
}

export interface ParcelFileParcelItem {
    order_item: string;
    qty: number;
    method: ParcelFileLinkMethod;
}

export interface ParcelFileFee extends ParcelFileMoney {
    paid: boolean;
    date: Nullable<string>;
    /** The forwarder's own price when it set the fee in another currency; `amount` is what was paid. */
    billed?: Nullable<ParcelFileMoney>;
}

export interface ParcelFileDeclaration {
    sent: boolean;
    shop: Nullable<string>;
    category: Nullable<string>;
    value: Nullable<number>;
    currency: Nullable<string>;
    description: Nullable<string>;
    lines: Nullable<
        { description: string; category: Nullable<string>; qty: Nullable<number>; value: Nullable<number> }[]
    >;
    attachments: string[];
    note?: Nullable<string>;
    /** What the forwarder's declaration names the parcel by (its tracking, or an order number typed by mistake). */
    reference?: Nullable<string>;
}

export interface ParcelFileParcel {
    ref: string;
    forwarder_account: string;
    forwarder_id: Nullable<string>;
    tracking: string;
    other_trackings?: string[];
    warehouse: Nullable<string>;
    status: ParcelFileParcelStatus;
    weight_kg: Nullable<number>;
    /** The box's volumetric weight. KiwiPost's `dimension_weight` is read as this when it is absent. */
    volumetric_weight_kg?: Nullable<number>;
    /**
     * Which weight the fee was billed by. KiwiPost's `checked_weight` is read when it is absent: a number equal to the
     * volumetric weight (and not the actual one) means `volumetric`, else `actual`.
     */
    billed_by?: Nullable<'actual' | 'volumetric'>;
    dimension_weight?: Nullable<number>;
    checked_weight?: Nullable<number | string>;
    flight: Nullable<string>;
    received: Nullable<string>;
    eta: Nullable<string>;
    arrived: Nullable<string>;
    fee: Nullable<ParcelFileFee>;
    items: ParcelFileParcelItem[];
    declaration: Nullable<ParcelFileDeclaration>;
}

export interface ParcelFileCharge {
    ref: string;
    parcel: Nullable<string>;
    kind: ParcelFileChargeKind;
    amount: number;
    currency: string;
    paid: boolean;
    date: Nullable<string>;
}

export interface ParcelFileRefund {
    ref: string;
    order: string;
    date: Nullable<string>;
    amount: number;
    currency: string;
    items: { order_item: string; qty: number }[];
}

/** Only amounts with no source row: manual payments and corrections. The rest of the ledger is derived on import. */
export interface ParcelFileLedgerEntry {
    ref: string;
    date: string;
    amount: number;
    currency: string;
    kind: ParcelFileLedgerKind;
    person: Nullable<string>;
    category: Nullable<string>;
    note: Nullable<string>;
    order?: Nullable<string>;
    parcel?: Nullable<string>;
    charge?: Nullable<string>;
}

export interface ParcelImportFileV1 {
    format: typeof PARCEL_IMPORT_FORMAT;
    version: typeof PARCEL_IMPORT_VERSION;
    exported_at: string;
    household: { name: string };
    people: ParcelFilePerson[];
    forwarder_accounts: ParcelFileForwarderAccount[];
    shop_accounts: ParcelFileShopAccount[];
    orders: ParcelFileOrder[];
    parcels: ParcelFileParcel[];
    charges: ParcelFileCharge[];
    refunds: ParcelFileRefund[];
    ledger_entries: ParcelFileLedgerEntry[];
    /**
     * Where `photo`, `invoices` and declaration `attachments` paths start, relative to the file's own location. In a
     * zip upload the paths are read inside the archive, `kvali-import-v1.json` at its root and this relative to it.
     */
    attachments_base: Nullable<string>;
}
