import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { ConversationStatus } from '../unibox/conversation-status.enum.js';
import type { MessageAuthorType } from '../unibox/message-author-type.enum.js';
import type { MessageContentType } from '../unibox/message-content-type.enum.js';
import type { UniboxAiHandOverReason } from '../unibox/unibox-system-note.type.js';

/** A bounded message snapshot supplied to the agent runtime for one run. */
export interface AgentContextMessage {
    id: UUID;
    authorType: MessageAuthorType;
    contentType: MessageContentType;
    text: Nullable<string>;
    sentAt: IsoDateTime;
}

/**
 * `POST /api/v1/agent-runs`.
 *
 * The tenant is derived from the authenticated principal, never from this body. A non-null
 * `handedOverAt` is authoritative: the runtime acknowledges the request without generating.
 */
export interface AgentRunRequest {
    conversationId: UUID;
    triggerMessageId: UUID;
    contactDisplayName: string;
    conversationStatus: ConversationStatus;
    handedOverAt: Nullable<IsoDateTime>;

    /**
     * The conversation so far, oldest first: what the contact and the company said to each other. Internal notes are
     * never sent. The runtime keeps none of it; it builds the prompt from this and forgets it when the run ends.
     */
    messages: AgentContextMessage[];

    /**
     * The company the run is for, named only by a token holding `unibox:ai:run-any` from Iveri's operator workspace
     * (403 otherwise). Omitted, the run is for the token's own company.
     */
    tenantId?: Nullable<UUID>;

    /** `unibox-api`'s own id for the request, kept on the run row so the two records can be joined. */
    agentRequestId?: Nullable<UUID>;

    /** The company's own instructions for the agent (`AiAgentSetting` in `@iveri/contracts/unibox`); null or absent uses the default. */
    instructions?: Nullable<string>;

    /** The company's MCP servers the agent may call. An id naming no active server is skipped. */
    mcpServerIds?: UUID[];

    /**
     * The company's daily allowance of tokens (`AiAgentSetting.dailyTokenCap`), null or absent for none. The runtime
     * counts the day (UTC) from its own run rows and refuses to start a run once the allowance is spent
     * (`cap-reached`), or while runs still going could spend the rest of it (`cap-pending`).
     */
    dailyTokenCap?: Nullable<number>;

    /**
     * A run somebody started from the AI agent's settings to see what it would say (`AiAgentPreviewRequest` in
     * `@iveri/contracts/unibox`), not an answer to a customer. `conversationId` and `triggerMessageId` are then ids
     * `unibox-api` made for the preview and name nothing in the inbox. It spends from the allowance and is metered like
     * any run, but a refusal for the allowance is not counted as a customer message left unanswered.
     */
    isPreview?: boolean;
}

/**
 * How one agent run ended. Only `answered` carries a reply; every other outcome means nothing is sent.
 *
 * - `answered`: the model wrote a reply.
 * - `no-reply`: nothing to answer (the last message is not the contact's) or the model chose to write nothing.
 * - `handed-over`: a person had taken the conversation before the run started; nothing was generated.
 * - `budget-exceeded`: the run hit its token budget or its limit of tool rounds before writing a reply.
 * - `timed-out`: the run hit its time limit, or the caller went away and the run was cancelled.
 * - `refused`: the model declined to answer.
 * - `unavailable`: no model provider is configured, so nothing can be generated.
 * - `failed`: the model provider failed.
 * - `cap-reached`: the company's tokens for the day (UTC) have reached its daily allowance; nothing was generated and
 *   nothing is until the day ends. The conversation is left for a person.
 * - `cap-pending`: runs still going could spend the rest of the day's allowance; nothing was generated. Asking again
 *   once they have finished may be answered.
 * - `escalated`: the model passed the conversation to the company's people (the customer asked for a person, or the
 *   question needs one). Carries `handOverReason`, and `replyText` when the model wrote a line telling the customer so.
 *   The caller hands the conversation over; the AI agent does not answer in it again.
 */
export enum AgentRunOutcome {
    ANSWERED = 'answered',
    NO_REPLY = 'no-reply',
    HANDED_OVER = 'handed-over',
    BUDGET_EXCEEDED = 'budget-exceeded',
    TIMED_OUT = 'timed-out',
    REFUSED = 'refused',
    UNAVAILABLE = 'unavailable',
    FAILED = 'failed',
    CAP_REACHED = 'cap-reached',
    CAP_PENDING = 'cap-pending',
    ESCALATED = 'escalated',
}

/**
 * `POST /api/v1/agent-runs`: the run, finished. The caller decides whether to send `replyText`; the runtime never
 * sends anything itself, so a person who takes the conversation while the model is thinking still wins.
 */
export interface AgentRunResult {
    runId: UUID;
    outcome: AgentRunOutcome;

    /**
     * The reply to send. Always set when `outcome` is `answered`; set when it is `escalated` and the model wrote a line
     * for the customer (that a colleague will reply); null otherwise.
     */
    replyText: Nullable<string>;

    /** Why the model passed the conversation to a person. Set only when `outcome` is `escalated`. */
    handOverReason?: Nullable<UniboxAiHandOverReason>;

    /** The model that ran, null when none did. */
    model: Nullable<string>;

    inputTokens: number;
    outputTokens: number;

    /** Tool calls the model asked for, each recorded as an MCP execution row. */
    toolCallCount: number;

    completedAt: IsoDateTime;
}

/**
 * `GET /api/v1/agent-runs/today`: what the company's AI agent has spent today, a day being a calendar day in UTC. Counted
 * from the run rows, so a run still going counts only once it has finished.
 */
export interface AgentRunDailySpend {
    /** The day, `YYYY-MM-DD` in UTC. */
    day: string;

    /** Input and output tokens of the runs finished today. */
    tokens: number;
    inputTokens: number;
    outputTokens: number;

    /** Runs that called the model today. */
    runCount: number;

    /** Messages the agent did not answer today because the daily allowance was spent (`cap-reached`). */
    capReachedCount: number;

    /** When the day ends and the allowance starts again: the next midnight UTC. */
    resetsAt: IsoDateTime;
}

/**
 * What `unibox-ai` meters into `iveri-billing-api` for each company, one report per finished run and metric: the
 * metric names billing stores, under the `unibox` product's prefix. Input and output are apart because a model
 * provider prices them apart. **Counted, never enforced by billing**: the company's daily allowance is the only limit.
 */
export enum UniboxAiUsageMetric {
    INPUT_TOKENS = 'unibox.ai-input-tokens',
    OUTPUT_TOKENS = 'unibox.ai-output-tokens',
}

/** @deprecated The acceptance stage `POST /api/v1/agent-runs` answered before runs generated; see {@link AgentRunOutcome}. */
export enum AgentRunStatus {
    ACCEPTED = 'accepted',
    HANDED_OVER = 'handed_over',
}

/** @deprecated The acceptance response from before runs generated; `POST /api/v1/agent-runs` answers {@link AgentRunResult}. */
export interface AgentRunAcceptedResponse {
    runId: UUID;
    status: AgentRunStatus;
    acceptedAt: IsoDateTime;
}
