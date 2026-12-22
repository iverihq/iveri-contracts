/** How a visitor orders the cars. One whose price is not shown comes last by price, either way. */
export enum DealerPublicCarSort {
    NEWEST = 'newest',
    PRICE_ASC = 'price-asc',
    PRICE_DESC = 'price-desc',
    YEAR_DESC = 'year-desc',
    MILEAGE_ASC = 'mileage-asc',
}
