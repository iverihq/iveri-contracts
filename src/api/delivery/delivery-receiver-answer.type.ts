import type { DeliveryReceiverAnswer } from './delivery-receiver-answer.enum.js';

/**
 * `POST /tracking-links/:token/answer`, sent with no account: the token is the whole authorization, as for reading. Another
 * answer replaces the one before. The answer is the same `DeliveryTrackingView` the link shows.
 */
export interface AnswerDeliveryTrackingRequest {
    answer: DeliveryReceiverAnswer;
}
