/** `POST /jobs/:jobId/courier/code`: what the recipient told the courier, digits only. */
export interface ConfirmDeliveryCodeRequest {
    code: string;
}
