/** What a passenger thinks of a driver who carried them, for the rides they ask for afterwards. */
export enum TaxiDriverMarkKind {
    /** Offered the passenger's rides first, when they are near enough. */
    PREFERRED = 'preferred',
    /** Never offered the passenger's rides again. */
    AVOIDED = 'avoided',
}
