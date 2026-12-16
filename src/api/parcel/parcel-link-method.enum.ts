/** How an order item was tied to a parcel, so a wrong guess can be found and undone. */
export enum ParcelLinkMethod {
    TRACKING = 'tracking',
    DECLARATION = 'declaration',
    SUGGESTED = 'suggested',
    MANUAL = 'manual',
}
