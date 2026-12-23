import { UserPermission } from '../../enum/user-permission.enum.js';

/** The jobs in a place with a queue, each a ready role a company can add and then change. The owner holds everything. */
export enum QueueRole {
    MANAGER = 'queue-manager',
    DESK = 'queue-desk',
}

const COLLEAGUES: readonly UserPermission[] = [
    UserPermission.TENANT_READ,
    UserPermission.USER_READ,
    UserPermission.MEMBERSHIP_READ,
    UserPermission.NOTIFICATION_READ,
];

export const QUEUE_ROLE_PERMISSIONS: Readonly<Record<QueueRole, readonly UserPermission[]>> = Object.freeze({
    [QueueRole.MANAGER]: Object.freeze([
        ...COLLEAGUES,
        UserPermission.QUEUE_PLACE_READ,
        UserPermission.QUEUE_PLACE_MANAGE,
        UserPermission.QUEUE_DESK_WORK,
        UserPermission.QUEUE_STATISTICS_READ,
    ]),
    [QueueRole.DESK]: Object.freeze([...COLLEAGUES, UserPermission.QUEUE_PLACE_READ, UserPermission.QUEUE_DESK_WORK]),
});
