/**
 * How a parcel's shared costs (the shop's shipping, the transport fee, customs duty, insurance) are split over the
 * items it holds: by weight when every item's weight is known, else by value; or as the person splits them.
 */
export enum ParcelCostSplitBasis {
    WEIGHT = 'weight',
    VALUE = 'value',
    MANUAL = 'manual',
}
