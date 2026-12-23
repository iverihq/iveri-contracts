import type { AskSmsFormCodeRequest, SendSmsFormRequest } from '../sms-form.type.js';

/**
 * What `sms-web-bff` takes for the pages behind a token. The token is in the body, because servers, proxies and error reports
 * write addresses down. Each answers what `sms-api` answers.
 */
interface SmsWebToken {
    token: string;
}

/** `POST /api/v1/site/form`. Answers `SmsPublicForm`. */
export type SmsWebFormRequest = SmsWebToken;

/** `POST /api/v1/site/form/codes`. Answers `SmsFormCode`. */
export interface SmsWebFormCodeRequest extends SmsWebToken, AskSmsFormCodeRequest {}

/** `POST /api/v1/site/form/answers`. Answers `SmsFormThanks`. */
export interface SmsWebFormAnswerRequest extends SmsWebToken, SendSmsFormRequest {}

/** `POST /api/v1/site/link/open`. Answers `SmsOpenedLink`. */
export type SmsWebLinkRequest = SmsWebToken;
