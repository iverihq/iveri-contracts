import type { Nullable } from '../../type/nil.type.js';
import type { AgentRunOutcome } from '../unibox-ai/agent-run.type.js';

import type { UniboxAiHandOverReason } from './unibox-system-note.type.js';

/** The most messages one preview may hold. */
export const AI_AGENT_PREVIEW_MAX_MESSAGES = 20;

/** The longest single message of a preview, in characters. */
export const AI_AGENT_PREVIEW_MESSAGE_MAX_LENGTH = 2000;

/** Who said a line of a preview conversation. */
export enum AiAgentPreviewAuthor {
    /** A line written as the customer would. */
    CUSTOMER = 'customer',
    /** A line the business said earlier (an agent's or the AI agent's answer). */
    BUSINESS = 'business',
}

export interface AiAgentPreviewMessage {
    from: AiAgentPreviewAuthor;
    text: string;
}

/**
 * `POST /api/v1/ai-agent/preview`: what the company's AI agent would answer to a conversation written by somebody
 * trying it, without a customer, a channel or a conversation in the inbox. Nothing is sent and nothing is stored but
 * the run's own record. **It is a real run**: it spends tokens from the day's allowance and is metered like any other,
 * and the company's chosen tools are called exactly as they would be for a customer. It works while the agent is off.
 */
export interface AiAgentPreviewRequest {
    /**
     * The conversation so far, oldest first; the last line must be the customer's. At most
     * {@link AI_AGENT_PREVIEW_MAX_MESSAGES}, each at most {@link AI_AGENT_PREVIEW_MESSAGE_MAX_LENGTH} characters.
     */
    messages: AiAgentPreviewMessage[];

    /**
     * Instructions to try instead of the saved ones (up to `AI_AGENT_INSTRUCTIONS_MAX_LENGTH`), so a draft can be tried
     * before it is saved. Absent uses the saved instructions; null or blank uses the default.
     */
    instructions?: Nullable<string>;
}

/** `POST /api/v1/ai-agent/preview`: how the run ended and what the agent would have said. */
export interface AiAgentPreview {
    /** As for a customer's message: `answered`, `escalated`, `cap-reached` and the rest. */
    outcome: AgentRunOutcome;

    /** What the agent would send, when it would send anything. */
    replyText: Nullable<string>;

    /** Set when `outcome` is `escalated`: why it would pass the conversation to a person. */
    handOverReason: Nullable<UniboxAiHandOverReason>;

    inputTokens: number;
    outputTokens: number;

    /** Calls to the company's tools the run made. */
    toolCallCount: number;
}
