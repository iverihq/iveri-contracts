/** The longest a shopper's question about a product may be, after trimming. Plain text; no markup is rendered anywhere. */
export const PRODUCT_QUESTION_BODY_MAX_LENGTH = 500;

/** The longest a shop's public answer may be, after trimming. */
export const PRODUCT_QUESTION_ANSWER_MAX_LENGTH = 2000;

/** How many of a shopper's questions may wait for one shop's answer at once; asking more is `questions-waiting-full`. */
export const PRODUCT_QUESTIONS_WAITING_MAX = 5;
