import type { UUID } from '../../type/uuid.type.js';

/**
 * `GET /public/stop/:token`. Opening it changes nothing, because link previews open links too. The number is never
 * shown whole. `POST /public/stop/:token` is the button: it stops the company's marketing and answers the same, and
 * pressing it twice changes nothing more.
 */
export interface SmsStopLinkView {
    companyName: string;
    /** The last three digits. */
    numberEnd: string;
    isStopped: boolean;
}

/** `POST /public/stop-requests`. Sends a code. The answer is the same whether or not any company knows the number. */
export interface AskSmsStopRequest {
    number: string;
    locale?: 'ka' | 'en' | 'ru';
}

export interface SmsStopRequest {
    requestId: UUID;
}

/** `POST /public/stop-requests/:id/companies`, after the code. Only now, to the number's own holder. */
export interface ProveSmsStopRequest {
    code: string;
}

export interface SmsStopCompany {
    tenantId: UUID;
    companyName: string;
    isStopped: boolean;
}

export interface SmsStopCompanies {
    /** Lets the same page stop companies for a few minutes. */
    proof: string;
    companies: SmsStopCompany[];
}

/** `POST /public/stop-requests/:id/stop`. */
export interface StopSmsCompaniesRequest {
    proof: string;
    tenantIds: UUID[];
}
