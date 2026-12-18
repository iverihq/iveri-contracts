/** Where a catalogue warehouse's address comes from, as staff record it. */
export enum ParcelWarehouseAddressSource {
    /** The forwarder publishes this address (`addressSourceUrl` names where, `addressReadOn` when it was read). */
    VERIFIED = 'verified',
    /** The forwarder publishes none: the lines tell a household where to find it, and are no address to give a shop. */
    NOT_PUBLISHED = 'not-published',
    /** Invented to fill the catalogue: never an address to give a shop. */
    DEMO = 'demo',
}
