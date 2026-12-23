import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { MessagingLocale } from '../messaging/messaging-otp.type.js';

/** A field no person sees. Filled in, a program did it: the answer is the usual one and nothing happens. */
interface RobotTrap {
    website?: string;
}

/**
 * `POST /public/registrations`. A company signs up by itself: a workspace, its owner, a letter to confirm the address and a
 * trial of Tsnoba. No credits. The password goes on to identity and is kept nowhere else.
 */
export interface RegisterSmsCompanyRequest extends RobotTrap {
    companyName: string;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    /** What the owner types to sign in. Omitted, made from the company's name. */
    workspace?: string;
    locale: MessagingLocale;
}

export interface SmsRegistration {
    workspace: string;
    /** The panel's sign-in page, with the workspace filled in. */
    signInUrl: string;
}

export enum SmsFirstStepKind {
    ASK_SENDER_NAME = 'ask-sender-name',
    ADD_PEOPLE = 'add-people',
    /** To a test number: free, and it reaches nobody. */
    SEND_TEST = 'send-test',
}

/** `GET /first-steps`. The address to confirm is not here: the panel's own session says whether it is. */
export interface SmsFirstSteps {
    /** In the order to do them. */
    steps: { kind: SmsFirstStepKind; isDone: boolean }[];
    isFinished: boolean;
}

/** `POST /public/call-requests`, answered with 202 and no body. A phone or an email is needed. */
export interface AskSmsCallRequest extends RobotTrap {
    name: string;
    companyName?: string;
    phone?: string;
    email?: string;
    note?: string;
    locale: MessagingLocale;
}

export enum SmsCallRequestState {
    NEW = 'new',
    IN_WORK = 'in-work',
    DONE = 'done',
}

/** For Iveri's staff. */
export interface SmsCallRequest {
    id: UUID;
    state: SmsCallRequestState;
    name: string;
    companyName: Nullable<string>;
    phone: Nullable<string>;
    email: Nullable<string>;
    note: Nullable<string>;
    locale: MessagingLocale;
    /** What staff wrote down about it. */
    staffNote: Nullable<string>;
    changedByUserId: Nullable<UUID>;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/** `GET /platform/call-requests`. New ones first, then those in work, the oldest of each first; done ones last. */
export interface SmsCallRequestsQuery {
    state?: SmsCallRequestState;
    limit?: number;
    offset?: number;
}

export type SmsCallRequestsPage = Paginated<SmsCallRequest>;

/** `PUT /platform/call-requests/:id`. */
export interface UpdateSmsCallRequest {
    state: SmsCallRequestState;
    staffNote: Nullable<string>;
}
