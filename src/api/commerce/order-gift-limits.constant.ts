/** The longest a gift's recipient name may be: delivery-api's own limit, so the courier reads all of it. */
export const ORDER_GIFT_RECIPIENT_NAME_MAX_LENGTH = 100;

/** A number a courier can dial, by delivery-api's rule: digits, spaces and `+ - ( ) .`. */
export const ORDER_GIFT_RECIPIENT_PHONE_MAX_LENGTH = 32;
export const ORDER_GIFT_RECIPIENT_PHONE_PATTERN = /^[0-9+().\-\s]+$/;

/** The longest a gift's message may be, after trimming. */
export const ORDER_GIFT_MESSAGE_MAX_LENGTH = 300;
