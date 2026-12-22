/**
 * One row of a product's details: "Material", "linen". The shop's own words in one language, plain text, in the shop's
 * order. A product has each name once, whatever its case.
 */
export interface ProductDetail {
    name: string;
    value: string;
}
