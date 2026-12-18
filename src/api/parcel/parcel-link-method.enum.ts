/** How an order item was tied to a parcel, so a wrong guess can be found and undone. */
export enum ParcelLinkMethod {
    TRACKING = 'tracking',
    DECLARATION = 'declaration',
    SUGGESTED = 'suggested',
    MANUAL = 'manual',
    /**
     * A person tied a whole order and a parcel together by hand in Kvali, where no tracking ties them (an old order to a
     * forwarder's parcel). It counts everywhere any other link counts, and only a hand link is undone from the order or
     * the parcel as a whole.
     */
    HAND = 'hand',
}
