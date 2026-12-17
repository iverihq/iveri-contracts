/** The parcel values a forwarder's tracking may set. Anything else on a parcel is the household's alone. */
export enum ParcelTrackedField {
    STATUS = 'status',
    WEIGHT = 'weight',
    VOLUMETRIC_WEIGHT = 'volumetric-weight',
    FEE_BILLED_BY = 'fee-billed-by',
    FLIGHT = 'flight',
    ARRIVED_ON = 'arrived-on',
    FEE = 'fee',
}
