import { UserPermission } from '../../enum/user-permission.enum.js';

/** Whom a creator invites, each a ready role they can add and then change. The owner holds everything. */
export enum CreatorRole {
    MANAGER = 'creator-manager',
    MODERATOR = 'creator-moderator',
}

const COLLEAGUES: readonly UserPermission[] = [
    UserPermission.TENANT_READ,
    UserPermission.USER_READ,
    UserPermission.MEMBERSHIP_READ,
    UserPermission.NOTIFICATION_READ,
];

export const CREATOR_ROLE_PERMISSIONS: Readonly<Record<CreatorRole, readonly UserPermission[]>> = Object.freeze({
    [CreatorRole.MANAGER]: Object.freeze([
        ...COLLEAGUES,
        UserPermission.CREATOR_CHANNEL_READ,
        UserPermission.CREATOR_CHANNEL_MANAGE,
        UserPermission.CREATOR_MESSAGE_MODERATE,
        UserPermission.CREATOR_MONEY_READ,
    ]),
    [CreatorRole.MODERATOR]: Object.freeze([
        ...COLLEAGUES,
        UserPermission.CREATOR_CHANNEL_READ,
        UserPermission.CREATOR_MESSAGE_MODERATE,
    ]),
});
