/**
 * A shop's discount code as commerce-api stores it: upper case letters, digits, `-` and `_`, at most 40 characters.
 * Clients upper-case and trim what a shopper types before sending it, and commerce-api does the same, so `summer10`
 * and `SUMMER10` are one code.
 */
export const DISCOUNT_CODE_MAX_LENGTH = 40;
export const DISCOUNT_CODE_PATTERN = /^[A-Z0-9][A-Z0-9_-]*$/;
