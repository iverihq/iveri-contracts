import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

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

/** One warehouse address an account was given, line by line as the forwarder shows it, ready for copy buttons. */
export interface ParcelAccountAddress {
    warehouseId: UUID;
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
    addresses: ParcelAccountAddress[];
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
    /** Left out to fill every warehouse of the forwarder from its address template. */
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
