/** Where the address shown for a forwarder account's warehouse comes from, in the order Kvali prefers them. */
export enum ParcelAccountAddressSource {
    /** The household entered its own for this room and warehouse. */
    HOUSEHOLD = 'household',
    /** The catalogue's address, which the forwarder publishes. */
    VERIFIED = 'verified',
    /** The forwarder publishes none: the lines say where to find it. */
    NOT_PUBLISHED = 'not-published',
    /** The catalogue's demo address: show it as a demo, and offer no copy until the household enters its own. */
    DEMO = 'demo',
}
