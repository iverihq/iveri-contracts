/**
 * `POST /api/v1/site/stop-link` (reads, changes nothing) and `POST /api/v1/site/stop-link/stop` (the person's own tap)
 * of `sms-web-bff`. The token is in the body, because servers, proxies and error reports write addresses down.
 */
export interface SmsWebStopLinkRequest {
    token: string;
}
