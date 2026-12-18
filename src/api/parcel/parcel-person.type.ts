import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ParcelAccountAddressSource } from './parcel-account-address-source.enum.js';
import type { ParcelMoney } from './parcel-money.type.js';

/** Somebody whose name goes on parcels. The customs limit is counted per person. They need not sign in. */
export interface ParcelPerson {
    id: UUID;
    name: string;
    /** The member this person is, if they have an account in the household. */
    userId: Nullable<UUID>;
    createdAt: IsoDateTime;
}

export interface SaveParcelPersonRequest {
    name: string;
    userId?: Nullable<UUID>;
}

/** One warehouse an account uses, with address lines. */
export interface ParcelAccountAddress {
    warehouseId: UUID;
    lines: string[];
}

/**
 * The address shown for one of an account's warehouses, line by line with `{room}` and `{name}` filled in: the
 * household's own for this room when it entered one, else the catalogue's. Kvali prefers household, then verified;
 * a demo or not-published address is shown as such and `isCopyable` is false until the household enters its own.
 */
export interface ParcelAccountAddressView extends ParcelAccountAddress {
    source: ParcelAccountAddressSource;
    isCopyable: boolean;
    /** The household's own lines as entered, placeholders kept, for its edit form; null unless `source` is household. */
    householdLines: Nullable<string[]>;
    /** The catalogue's lines for this room, filled in, beside the household's own; null when it has none. */
    catalogueLines: Nullable<string[]>;
    /** Where the catalogue's address was read (verified and not-published), and the day. */
    sourceUrl: Nullable<string>;
    readOn: Nullable<string>;
}

/**
 * The household's own address for one room and warehouse. Lines may carry `{room}` (the account's room code) and
 * `{name}` (its person's name); at most 20 lines of 300 characters, at least one not blank.
 */
export interface SaveParcelAccountAddressRequest {
    lines: string[];
}

/**
 * A person's account with a forwarder. Kept as labels only: Kvali never asks for or stores a password. A person may
 * hold any number, with one forwarder or many. Closing one keeps its history.
 */
export interface ParcelForwarderAccount {
    id: UUID;
    personId: UUID;
    forwarderId: UUID;
    roomCode: string;
    /** The login e-mail as a label. */
    loginLabel: Nullable<string>;
    isActive: boolean;
    closedAt: Nullable<IsoDateTime>;
    /** One per warehouse the account uses, resolved (see `ParcelAccountAddressView`). */
    addresses: ParcelAccountAddressView[];
    /**
     * The forwarder's balance for this account, as last entered by hand: the balance of its money account
     * (`moneyAccountId`), where fees paid from it and top-ups are entries.
     */
    balance: Nullable<ParcelMoney>;
    /** The money account of kind `forwarder-balance` that holds this account's balance; null until a balance is set. */
    moneyAccountId: Nullable<UUID>;
    bonusPoints: Nullable<number>;
    createdAt: IsoDateTime;
}

export interface SaveParcelForwarderAccountRequest {
    personId: UUID;
    forwarderId: UUID;
    roomCode: string;
    loginLabel?: Nullable<string>;
    /**
     * Which of the forwarder's warehouses the account uses; left out, every one (an update keeps them). Only
     * `warehouseId` counts: lines are not read here. The household's own address for a warehouse is set with
     * `PUT forwarder-accounts/:id/addresses/:warehouseId`.
     */
    addresses?: ParcelAccountAddress[];
    /** Sets the money account's balance to this figure (a correction entry is not written: it is a count). */
    balance?: Nullable<ParcelMoney>;
    bonusPoints?: Nullable<number>;
    /**
     * False closes the account (its parcels and orders keep naming it); true reopens a closed one. Left out keeps it.
     * The forwarder of an account that parcels or orders name cannot change: open a new account instead.
     */
    isActive?: boolean;
}

/** A login used with a shop, as a label. One shop can have several, and they matter when matching orders. */
export interface ParcelShopAccount {
    id: UUID;
    shopId: UUID;
    personId: Nullable<UUID>;
    loginLabel: string;
    createdAt: IsoDateTime;
}

export interface SaveParcelShopAccountRequest {
    shopId: UUID;
    personId?: Nullable<UUID>;
    loginLabel: string;
}
