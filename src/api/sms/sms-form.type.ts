import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { MessagingLocale } from '../messaging/messaging-otp.type.js';

import type { SmsContactGroupRef } from './sms-contact.type.js';

export enum SmsFormState {
    /** Being made. Its links do not open. */
    DRAFT = 'draft',
    OPEN = 'open',
    /** Its links read as unknown ones. May be opened again. */
    CLOSED = 'closed',
}

/** Whether a form asks for one of a contact's own fields. */
export enum SmsFormFieldNeed {
    HIDDEN = 'hidden',
    OPTIONAL = 'optional',
    REQUIRED = 'required',
}

/** The fields a form can fill on the contact. The number is always asked for. */
export interface SmsFormFields {
    firstName: SmsFormFieldNeed;
    lastName: SmsFormFieldNeed;
    birthday: SmsFormFieldNeed;
}

export enum SmsFormQuestionKind {
    SHORT_ANSWER = 'short-answer',
    ONE_CHOICE = 'one-choice',
    /** 1 to 5. */
    RATING = 'rating',
}

/** One of the company's own questions, in its own words. */
export interface SmsFormQuestion {
    /** Stays while the wording changes, so the answers stay with it. */
    id: UUID;
    kind: SmsFormQuestionKind;
    label: string;
    isRequired: boolean;
    /** What can be chosen. Empty for the other kinds. */
    options: string[];
}

/** `id` omitted for a new question. A question left out is asked no more; its answers are kept. */
export interface SaveSmsFormQuestionRequest extends Omit<SmsFormQuestion, 'id' | 'options'> {
    id?: UUID;
    options?: string[];
}

/** `POST /forms` and `PUT /forms/:id`. */
export interface SaveSmsFormRequest {
    /** What the person reads at the top. */
    title: string;
    intro?: string;
    fields: SmsFormFields;
    /** At most `SMS_LIMITS.formQuestions`, in this order. */
    questions: SaveSmsFormQuestionRequest[];
    /** The group people join. */
    groupId: UUID;
    /**
     * The words beside the box that agrees to adverts, kept as the proof. Omitted or empty: the form does not ask, and
     * nobody agrees on it. The box is never ticked beforehand and never needed to send the form.
     */
    consentWording?: string;
    /** An advert sent at once to whoever agreed: a stop link, the hours, and a credit. Omitted for none. */
    thankYouText?: string;
    /** The name the code and the thank-you come from. Omitted, the company's default one. */
    senderName?: string;
    /** Codes this form may send in one day in Tbilisi, each paid with the company's credits. */
    codesPerDay: number;
}

/**
 * `GET /forms/:id`. `POST /forms/:id/open` lets people in and `POST /forms/:id/close` stops them; both have no body and answer the form.
 * `DELETE /forms/:id` takes the form, its places and its answers away for good. Contacts and the proof of agreements stay.
 */
export interface SmsForm {
    id: UUID;
    state: SmsFormState;
    title: string;
    intro: Nullable<string>;
    fields: SmsFormFields;
    questions: SmsFormQuestion[];
    group: SmsContactGroupRef;
    consentWording: Nullable<string>;
    thankYouText: Nullable<string>;
    senderName: Nullable<string>;
    codesPerDay: number;
    /** Codes sent today. */
    codesToday: number;
    places: SmsFormPlace[];
    answerCount: number;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/** `GET /forms`, the newest first. */
export interface SmsForms {
    items: SmsForm[];
}

/** A branch, a till or an event. */
export interface SmsFormPlace {
    id: UUID;
    name: string;
    /** What the QR code holds: `…/f/<token>`. The same as long as the place exists, because posters are printed. */
    url: string;
    isOpen: boolean;
    answerCount: number;
}

/** `POST /forms/:id/places` and `PUT /forms/:id/places/:placeId`. */
export interface SaveSmsFormPlaceRequest {
    name: string;
    /** Omitted, open. */
    isOpen?: boolean;
}

/** `GET /forms/:id/results`. Days in Tbilisi, both included. Omitted, the last 30. */
export interface SmsFormResultsQuery {
    /** `2026-12-01`. */
    from?: string;
    until?: string;
    placeId?: UUID;
}

export interface SmsFormResults {
    from: string;
    until: string;
    answerCount: number;
    /** How many of them agreed to adverts. */
    agreedCount: number;
    /** Every day of the period, nought included. */
    days: { day: string; answerCount: number }[];
    /** Every place, nought included, whatever `placeId` asked for. */
    places: { placeId: UUID; name: string; answerCount: number }[];
    /** Every question that has an answer in the period, also one asked no more. */
    questions: SmsFormQuestionResult[];
}

export interface SmsFormQuestionResult {
    questionId: UUID;
    kind: SmsFormQuestionKind;
    label: string;
    answerCount: number;
    /** `one-choice` and `rating`, in the order of the options or from 1 to 5. Null for a short answer. */
    choices: Nullable<{ choice: string; count: number }[]>;
    /** `rating` only, to one decimal. */
    average: Nullable<number>;
}

/** `GET /forms/:id/answers`. Newest first. */
export interface SmsFormAnswersQuery extends SmsFormResultsQuery {
    limit?: number;
    offset?: number;
}

export interface SmsFormAnswer {
    id: UUID;
    placeId: UUID;
    placeName: string;
    number: string;
    firstName: Nullable<string>;
    lastName: Nullable<string>;
    birthday: Nullable<string>;
    /** What was asked at the time, with what was answered. A question left empty is not here. */
    answers: { questionId: UUID; label: string; answer: string }[];
    hasAgreed: boolean;
    createdAt: IsoDateTime;
}

/** `DELETE /forms/:id/answers/:answerId` takes one away for good. */
export type SmsFormAnswersPage = Paginated<SmsFormAnswer>;

/** `POST /forms/:id/answers/export`, which answers the CSV itself and writes down who took it, as for the contacts. */
export type ExportSmsFormAnswersRequest = SmsFormResultsQuery;

// ── What a person with a phone sees. Public: no session, and the token names the company. ──────────────────────────────

/**
 * `GET /public/forms/:token`. A form that is closed or a draft, a place that is closed, and a token nobody made are one 404,
 * `SmsRefusal.FORM_ENDED`.
 */
export interface SmsPublicForm {
    companyName: string;
    title: string;
    intro: Nullable<string>;
    fields: SmsFormFields;
    questions: SmsFormQuestion[];
    /** Null: the form does not ask about adverts. */
    consentWording: Nullable<string>;
    /**
     * False when no number can be confirmed now: the company has no credits, or today's codes are used up. Said before the
     * person fills anything in.
     */
    canConfirm: boolean;
}

/**
 * `POST /public/forms/:token/codes`. Sends a code to the number. **Nothing of the person is saved**: the page keeps what
 * was typed and sends it all with the code.
 */
export interface AskSmsFormCodeRequest {
    number: string;
    locale?: MessagingLocale;
}

export interface SmsFormCode {
    requestId: UUID;
    expiresAt: IsoDateTime;
}

/** `POST /public/forms/:token/answers`. Only a right code saves it. The same request again answers the same. */
export interface SendSmsFormRequest {
    requestId: UUID;
    code: string;
    /** The number the code went to. */
    number: string;
    firstName?: string;
    lastName?: string;
    /** `12-23`: a day and a month, never a year. */
    birthday?: string;
    answers: { questionId: UUID; answer: string }[];
    /** The box about adverts. */
    hasAgreed: boolean;
}

export enum SmsFormAdverts {
    AGREED = 'agreed',
    NOT_AGREED = 'not-agreed',
    /**
     * They agreed and are on the company's stop list, which a form does not undo. The agreement is written down; the
     * company still has to take them off the list.
     */
    STILL_STOPPED = 'still-stopped',
}

export interface SmsFormThanks {
    companyName: string;
    adverts: SmsFormAdverts;
}
