/** What a sender thinks of a courier who carried for them, for the deliveries they ask for afterwards. */
export enum DeliveryCourierMarkKind {
    /** Offered the sender's parcels first, when they are near enough. */
    PREFERRED = 'preferred',
    /** Never offered the sender's parcels again. */
    AVOIDED = 'avoided',
}
