import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { ConversationStatus } from '../unibox/conversation-status.enum.js';
import type { MessageAuthorType } from '../unibox/message-author-type.enum.js';
import type { MessageContentType } from '../unibox/message-content-type.enum.js';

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
}

/**
 * `POST /api/v1/agent-runs`: the run, finished. The caller decides whether to send `replyText`; the runtime never
 * sends anything itself, so a person who takes the conversation while the model is thinking still wins.
 */
export interface AgentRunResult {
    runId: UUID;
    outcome: AgentRunOutcome;

    /** The reply to send. Set only when `outcome` is `answered`. */
    replyText: Nullable<string>;

    /** The model that ran, null when none did. */
    model: Nullable<string>;

    inputTokens: number;
    outputTokens: number;

    /** Tool calls the model asked for, each recorded as an MCP execution row. */
    toolCallCount: number;

    completedAt: IsoDateTime;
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
