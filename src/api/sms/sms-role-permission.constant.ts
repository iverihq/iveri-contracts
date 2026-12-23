import { UserPermission } from '../../enum/user-permission.enum.js';

/** The jobs in a company that sends, each a ready role it can add and then change. The owner holds everything. */
export enum SmsRole {
    MARKETER = 'sms-marketer',
    DEVELOPER = 'sms-developer',
    /** At the till: marks codes as used and sees nobody's number. */
    CASHIER = 'sms-cashier',
}

const COLLEAGUES: readonly UserPermission[] = [
    UserPermission.TENANT_READ,
    UserPermission.USER_READ,
    UserPermission.MEMBERSHIP_READ,
    UserPermission.NOTIFICATION_READ,
];

/** What each job may do. **None spends money, and none takes the contacts out of the company.** */
export const SMS_ROLE_PERMISSIONS: Readonly<Record<SmsRole, readonly UserPermission[]>> = Object.freeze({
    [SmsRole.MARKETER]: Object.freeze([
        ...COLLEAGUES,
        UserPermission.MESSAGING_MESSAGE_READ,
        UserPermission.MESSAGING_MESSAGE_SEND,
        UserPermission.MESSAGING_CREDIT_READ,
        UserPermission.MESSAGING_SENDER_NAME_READ,
        UserPermission.MESSAGING_SUPPRESSION_READ,
        UserPermission.SMS_CONTACT_READ,
        UserPermission.SMS_CONTACT_MANAGE,
        UserPermission.SMS_CAMPAIGN_READ,
        UserPermission.SMS_CAMPAIGN_MANAGE,
        UserPermission.SMS_CAMPAIGN_SEND,
        UserPermission.SMS_CODE_USE,
    ]),
    [SmsRole.DEVELOPER]: Object.freeze([
        ...COLLEAGUES,
        UserPermission.MESSAGING_MESSAGE_READ,
        UserPermission.MESSAGING_MESSAGE_SEND,
        UserPermission.MESSAGING_OTP_SEND,
        UserPermission.MESSAGING_CREDIT_READ,
        UserPermission.MESSAGING_SENDER_NAME_READ,
        UserPermission.SMS_DEVELOPER_MANAGE,
    ]),
    [SmsRole.CASHIER]: Object.freeze([...COLLEAGUES, UserPermission.SMS_CODE_USE]),
});
