import { UserPermission } from '../../enum/user-permission.enum.js';

/** The jobs in a dealer's company, each a ready role a company can add and then change. The owner holds everything. */
export enum DealerRole {
    ACCOUNTANT = 'dealer-accountant',
    IMPORT_MANAGER = 'dealer-import-manager',
    SALES = 'dealer-sales',
    YARD = 'dealer-yard',
}

const COLLEAGUES: readonly UserPermission[] = [
    UserPermission.TENANT_READ,
    UserPermission.USER_READ,
    UserPermission.MEMBERSHIP_READ,
    UserPermission.NOTIFICATION_READ,
];

/**
 * What each job may do. **Sales holds no cost and no profit; an import manager holds no charge, payment, price or
 * profit**, because any one of them beside the import costs gives the profit away.
 */
export const DEALER_ROLE_PERMISSIONS: Readonly<Record<DealerRole, readonly UserPermission[]>> = Object.freeze({
    [DealerRole.ACCOUNTANT]: Object.freeze([
        ...COLLEAGUES,
        UserPermission.DEALER_CRM_CAR_READ,
        UserPermission.DEALER_CRM_LISTING_READ,
        UserPermission.DEALER_CRM_CLIENT_READ,
        UserPermission.DEALER_CRM_REQUEST_READ,
        UserPermission.DEALER_CRM_DEAL_READ,
        UserPermission.DEALER_CRM_COST_READ,
        UserPermission.DEALER_CRM_COST_MANAGE,
        UserPermission.DEALER_CRM_PROFIT_READ,
        UserPermission.DEALER_CRM_PAYMENT_READ,
        UserPermission.DEALER_CRM_PAYMENT_RECORD,
        UserPermission.DEALER_CRM_PAYMENT_REFUND,
    ]),
    [DealerRole.IMPORT_MANAGER]: Object.freeze([
        ...COLLEAGUES,
        UserPermission.DEALER_CRM_CAR_READ,
        UserPermission.DEALER_CRM_CAR_MANAGE,
        UserPermission.DEALER_CRM_CLIENT_READ,
        UserPermission.DEALER_CRM_CLIENT_MANAGE,
        UserPermission.DEALER_CRM_IDENTITY_PAPER_READ,
        UserPermission.DEALER_CRM_REQUEST_READ,
        UserPermission.DEALER_CRM_REQUEST_MANAGE,
        UserPermission.DEALER_CRM_IMPORT_COST_MANAGE,
    ]),
    [DealerRole.SALES]: Object.freeze([
        ...COLLEAGUES,
        UserPermission.DEALER_CRM_CAR_READ,
        UserPermission.DEALER_CRM_CAR_MANAGE,
        UserPermission.DEALER_CRM_LISTING_READ,
        UserPermission.DEALER_CRM_CLIENT_READ,
        UserPermission.DEALER_CRM_CLIENT_MANAGE,
        UserPermission.DEALER_CRM_REQUEST_READ,
        UserPermission.DEALER_CRM_REQUEST_MANAGE,
        UserPermission.DEALER_CRM_DEAL_READ,
        UserPermission.DEALER_CRM_DEAL_MANAGE,
        UserPermission.DEALER_CRM_PAYMENT_READ,
        UserPermission.DEALER_CRM_PAYMENT_RECORD,
        UserPermission.DEALER_CRM_LISTING_PUBLISH,
        UserPermission.DEALER_CRM_LEAD_READ,
        UserPermission.DEALER_CRM_LEAD_MANAGE,
    ]),
    [DealerRole.YARD]: Object.freeze([
        ...COLLEAGUES,
        UserPermission.DEALER_CRM_CAR_READ,
        UserPermission.DEALER_CRM_CAR_MANAGE,
    ]),
});
