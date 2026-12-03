import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** The longest instructions a company may give its AI agent, in characters. */
export const AI_AGENT_INSTRUCTIONS_MAX_LENGTH = 4000;

/** The most MCP servers one company's AI agent may use. */
export const AI_AGENT_MAX_MCP_SERVERS = 10;

/** The smallest daily allowance of tokens a company may set; below it no single run could finish. */
export const AI_AGENT_DAILY_TOKEN_CAP_MIN = 1_000;

/** The largest daily allowance of tokens a company may set (what one integer column holds, rounded down). */
export const AI_AGENT_DAILY_TOKEN_CAP_MAX = 2_000_000_000;

/**
 * Whether a company's AI agent answers its customers, and with what.
 *
 * **Off unless somebody turns it on.** While it is on, every inbound message on a conversation nobody has taken over is
 * answered by the agent through the company's own channel; a person pressing "Take over" stops it for that
 * conversation for good (`Conversation.handedOverAt`). A company that never saved a setting reads as off, with
 * `updatedAt` null.
 *
 * `mcpServerIds` name servers registered in `unibox-ai` (`McpServer.id`), the only tools the agent may call. An id that
 * no longer names an active server is skipped when a run starts, never an error a customer would see.
 */
export interface AiAgentSetting {
    isEnabled: boolean;

    /** The company's own words for the agent (tone, what it may promise). Null uses the default. */
    instructions: Nullable<string>;

    mcpServerIds: UUID[];

    /**
     * Input and output tokens the agent may spend in one day (a calendar day in UTC), or null for no limit. Once the
     * day's spend reaches it, no new run starts until midnight UTC and the conversations it would have answered are left
     * for a person; a run already going when it is crossed finishes.
     */
    dailyTokenCap: Nullable<number>;

    updatedAt: Nullable<IsoDateTime>;
}

/** `PUT /api/v1/ai-agent`. The whole setting, replaced. */
export interface UpdateAiAgentSettingBody {
    isEnabled: boolean;

    /** Up to {@link AI_AGENT_INSTRUCTIONS_MAX_LENGTH} characters; null or blank uses the default. */
    instructions: Nullable<string>;

    /** Up to {@link AI_AGENT_MAX_MCP_SERVERS} distinct ids. */
    mcpServerIds: UUID[];

    /**
     * Between {@link AI_AGENT_DAILY_TOKEN_CAP_MIN} and {@link AI_AGENT_DAILY_TOKEN_CAP_MAX}, or null for no limit.
     * Absent keeps the stored allowance, so a client that does not know it cannot clear it.
     */
    dailyTokenCap?: Nullable<number>;
}
