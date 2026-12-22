import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';

/**
 * A number of credits at one price. **`isPlaceholder` is true until Roma sets the price**, and every screen that shows
 * the package then says so.
 */
export interface SmsPackage {
    id: UUID;
    name: string;
    credits: number;
    /** In tetri, before VAT. */
    priceMinor: number;
    currency: 'GEL';
    isPlaceholder: boolean;
}

/** `GET /public/packages` and `GET /packages`. Smallest first. */
export interface SmsPackages {
    items: SmsPackage[];
}

/** What Iveri's staff see and change. */
export interface SmsPackageAdmin extends SmsPackage {
    isSold: boolean;
    updatedAt: IsoDateTime;
}

export interface SmsPackagesAdmin {
    items: SmsPackageAdmin[];
}

/** `POST /platform/packages` and `PUT /platform/packages/:id`. A purchase already made keeps the price it was made at. */
export interface SaveSmsPackageRequest {
    name: string;
    credits: number;
    priceMinor: number;
    isPlaceholder: boolean;
    isSold: boolean;
}

export enum SmsPurchaseState {
    /** An invoice was made and nobody has paid. */
    WAITING = 'waiting',
    /** Staff saw the payment. The credits are on their way or there. */
    PAID = 'paid',
    CANCELLED = 'cancelled',
}

/** Who an invoice is made out to. */
export interface SmsInvoiceParty {
    legalName: string;
    /** The company's identification number: nine digits, or eleven for a sole trader. */
    identificationNumber: string;
    address: Nullable<string>;
    email: Nullable<string>;
}

/** `POST /purchases`, with an `Idempotency-Key`. */
export interface CreateSmsPurchaseRequest {
    packageId: UUID;
    party: SmsInvoiceParty;
}

export interface SmsPurchase {
    id: UUID;
    /** What the bank transfer names: `TS-000123`. */
    number: string;
    state: SmsPurchaseState;
    packageName: string;
    credits: number;
    /** In tetri. */
    netMinor: number;
    vatMinor: number;
    totalMinor: number;
    currency: 'GEL';
    isPlaceholder: boolean;
    party: SmsInvoiceParty;
    createdAt: IsoDateTime;
    paidAt: Nullable<IsoDateTime>;
    /** When the credits reached the balance. */
    creditedAt: Nullable<IsoDateTime>;
    cancelledAt: Nullable<IsoDateTime>;
}

export type SmsPurchasesPage = Paginated<SmsPurchase>;

/** For Iveri's staff: every company's. */
export interface SmsPurchaseAdmin extends SmsPurchase {
    tenantId: UUID;
    confirmedByUserId: Nullable<UUID>;
    paymentNote: Nullable<string>;
}

export type SmsPurchasesAdminPage = Paginated<SmsPurchaseAdmin>;

/** `POST /platform/purchases/:id/confirm`. Repeating it gives nothing twice. */
export interface ConfirmSmsPurchaseRequest {
    /** The payment's number or date in the bank, for whoever checks it later. */
    paymentNote: string;
}
