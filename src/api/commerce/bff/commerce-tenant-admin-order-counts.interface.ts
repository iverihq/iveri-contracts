/** How many of the shop's orders are in each status, each its own exact total from `commerce-api`. */
export interface CommerceTenantAdminOrderCounts {
    placed: number;
    confirmed: number;
    fulfilled: number;
    cancelled: number;
}
