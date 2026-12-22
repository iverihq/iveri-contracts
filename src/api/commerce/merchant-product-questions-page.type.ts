import type { MerchantProductQuestion } from './merchant-product-question.type.js';

/** The shop's questions, one page at a time: waiting ones oldest first, any other list newest first. */
export interface MerchantProductQuestionsPage {
    items: MerchantProductQuestion[];
    /** How many match the filter. */
    total: number;
    /** How many wait for an answer in the whole shop, whatever the filter. */
    waitingTotal: number;
    limit: number;
    offset: number;
}
