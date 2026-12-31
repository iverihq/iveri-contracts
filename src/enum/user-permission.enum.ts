/**
 * Every action a principal can be granted in an Iveri tenant, across every service.
 *
 * A permission is a **contract**, not an implementation detail: `iveri-identity-api` stores
 * members on role rows and resolves them into access tokens, every other service reads them
 * out of that token to authorize a request, and the frontend's `<RequirePermission>` branches
 * on the same values. A member's wire value therefore never changes, and a member is never
 * removed while issued tokens can still carry it — removing one silently downgrades every
 * live session holding it. Adding one is a minor version.
 *
 * **One catalogue for the whole platform, deliberately.** Identity validates custom-role input
 * against this list, so a permission it has never heard of cannot be granted. A service that
 * defined its own enum locally would find its permissions unassignable.
 *
 * Values are `<resource>:<action>` — or `<service>:<resource>:<action>` where a resource name
 * would otherwise collide across services — lowercase, so a token payload is readable in a
 * log and a wildcard match (`role:*`) stays possible if we ever need one.
 */
export enum UserPermission {
    // ══ iveri-identity-api ═══════════════════════════════════════════════════

    // ── Tenant ──────────────────────────────────────────────────────────────
    TENANT_READ = 'tenant:read',
    TENANT_UPDATE = 'tenant:update',
    /** Schedules the tenant for deletion. Owner-only; there is no undo path built yet. */
    TENANT_DELETE = 'tenant:delete',

    // ── User ────────────────────────────────────────────────────────────────
    USER_READ = 'user:read',
    USER_INVITE = 'user:invite',
    USER_UPDATE = 'user:update',
    USER_REMOVE = 'user:remove',
    /**
     * Turn off another member's two-factor sign-in, for somebody who lost their authenticator app and every recovery
     * code: their methods and recovery codes are deleted, their sessions end, and they sign in with the password and set
     * it up again. Seeded on `OWNER` and `ADMIN`. Never reaches a member who holds a permission the caller does not, and
     * never the caller themselves (their own settings are `/auth/me/two-factor`).
     */
    USER_TWO_FACTOR_RESET = 'user:two-factor:reset',
    /**
     * Reset a member's two-factor in a company the route names, beside {@link UserPermission.USER_TWO_FACTOR_RESET}. A
     * platform permission: Iveri's operators use it for a company whose owner is locked out, which nobody inside that
     * company can undo.
     */
    USER_TWO_FACTOR_RESET_ANY = 'user:two-factor:reset-any',

    // ── Profile ─────────────────────────────────────────────────────────────
    /**
     * Read the **public** half of somebody else's profile — a display name and a photo, and
     * nothing else.
     *
     * Deliberately not `USER_READ`, which returns an email, a membership and a role list for
     * every person in the tenant. The thing a passenger needs is the face of the driver coming
     * to collect them, and the thing a merchant needs is the name of the courier at their door;
     * granting a tenant-wide user read to answer that would hand a phone the staff directory.
     *
     * A person always reads their **own** profile through `GET /auth/me`, which needs no
     * permission at all — it is the subject of the presented token.
     */
    PROFILE_READ = 'profile:read',

    /**
     * Read the public profile of somebody in a company the request names in `tenantId`, rather than the token's own. A
     * platform permission: held only by a service credential in Iveri's operator workspace, beside `profile:read`, so a
     * product sold to many companies names each company's people in the conversations it opens for them.
     */
    PROFILE_READ_ANY = 'profile:read-any',

    /**
     * List the public profiles of a company's active members who hold one named permission — the same name and photo
     * {@link UserPermission.PROFILE_READ} answers for one person, never an email, phone or role.
     *
     * Deliberately neither `USER_READ` nor `PROFILE_READ`. The first is the staff directory with emails; the second is
     * held by shoppers and passengers so they can see who is driving, and a list on it would let any of them enumerate
     * a company's people. This is what a product shows in a picker ("assign to…") without handing anybody either.
     */
    PROFILE_DIRECTORY_READ = 'profile:directory:read',

    /**
     * List those profiles in a company the request names in `tenantId`. A platform permission, held beside
     * {@link UserPermission.PROFILE_DIRECTORY_READ} only by a service credential in Iveri's operator workspace, so a
     * product sold to many companies (Unibox's agent picker) names each company's people from one key.
     */
    PROFILE_DIRECTORY_READ_ANY = 'profile:directory:read-any',

    /**
     * Read the address one person signs in with and when they confirmed it, and nothing else. For a product that is about
     * to write to somebody: deliberately narrower than {@link UserPermission.USER_READ}, which adds a membership and roles.
     */
    USER_EMAIL_READ = 'user:email:read',

    /**
     * Read that address of somebody in a company the request names in `tenantId`. A platform permission, held beside
     * {@link UserPermission.USER_EMAIL_READ} only by a service credential in Iveri's operator workspace.
     */
    USER_EMAIL_READ_ANY = 'user:email:read-any',

    // ── Membership ──────────────────────────────────────────────────────────
    MEMBERSHIP_READ = 'membership:read',
    /** Suspend or reactivate someone's access without deleting their account. */
    MEMBERSHIP_UPDATE = 'membership:update',
    /**
     * Change which roles a membership holds. Separate from `MEMBERSHIP_UPDATE` because
     * granting roles is privilege escalation and deserves its own gate.
     */
    MEMBERSHIP_ASSIGN_ROLE = 'membership:assign-role',

    // ── Role ────────────────────────────────────────────────────────────────
    ROLE_READ = 'role:read',
    ROLE_CREATE = 'role:create',
    ROLE_UPDATE = 'role:update',
    ROLE_DELETE = 'role:delete',

    // ── API key ─────────────────────────────────────────────────────────────
    API_KEY_READ = 'api-key:read',
    API_KEY_ISSUE = 'api-key:issue',
    API_KEY_REVOKE = 'api-key:revoke',

    // ══ conduit-api ══════════════════════════════════════════════════════════

    // ── Endpoint ────────────────────────────────────────────────────────────
    /** Read endpoint configuration. Never exposes the signing secret. */
    CONDUIT_ENDPOINT_READ = 'conduit:endpoint:read',
    CONDUIT_ENDPOINT_CREATE = 'conduit:endpoint:create',
    CONDUIT_ENDPOINT_UPDATE = 'conduit:endpoint:update',
    CONDUIT_ENDPOINT_DELETE = 'conduit:endpoint:delete',

    // ── Capture ─────────────────────────────────────────────────────────────
    /**
     * List and read captured requests, **including their raw bodies and headers**. Captures
     * hold whatever a provider sent — order details, message contents, personal data — so
     * this is closer to a data-export permission than a config one.
     */
    CONDUIT_CAPTURE_READ = 'conduit:capture:read',
    CONDUIT_CAPTURE_DELETE = 'conduit:capture:delete',

    // ── Replay ──────────────────────────────────────────────────────────────
    /**
     * Resend a captured request to an arbitrary URL. Separate from `CONDUIT_CAPTURE_READ`
     * because it makes an outbound request from our infrastructure with a body the caller
     * controls, which is a materially different power from reading a row.
     */
    CONDUIT_REPLAY_EXECUTE = 'conduit:replay:execute',

    // ── Provider ────────────────────────────────────────────────────────────
    CONDUIT_PROVIDER_READ = 'conduit:provider:read',
    /** Define or amend a custom provider manifest — signature scheme, headers, handshake. */
    CONDUIT_PROVIDER_MANAGE = 'conduit:provider:manage',

    // ── Destination (gateway mode) ──────────────────────────────────────────
    /** Read destinations. Never exposes their stored header values. */
    CONDUIT_DESTINATION_READ = 'conduit:destination:read',
    /**
     * Create, amend or delete a destination — **a URL Conduit will then post to on its own**,
     * repeatedly, from inside our network, carrying whatever a provider sent.
     *
     * Deliberately a single manage permission rather than create/update/delete: the dangerous
     * act is naming the URL at all, and splitting it would imply the three carry different
     * risk. They do not.
     */
    CONDUIT_DESTINATION_MANAGE = 'conduit:destination:manage',

    // ── Route (gateway mode) ────────────────────────────────────────────────
    CONDUIT_ROUTE_READ = 'conduit:route:read',
    /** Define which captures fan out to which destinations. */
    CONDUIT_ROUTE_MANAGE = 'conduit:route:manage',

    // ── Delivery (gateway mode) ─────────────────────────────────────────────
    /**
     * Read the delivery log and the dead-letter queue, including each attempt's response.
     *
     * Grouped with reading rather than with operating the queue: a delivery record holds a
     * target's response body, which can echo back the payload that was sent.
     */
    CONDUIT_DELIVERY_READ = 'conduit:delivery:read',
    /**
     * Redrive a dead-lettered delivery, or cancel one still pending.
     *
     * Separate from `CONDUIT_DELIVERY_READ` for the same reason replay is separate from capture
     * read: it causes an outbound request rather than returning a row, and redriving a large
     * dead-letter backlog is a way to flood a customer's own service.
     */
    CONDUIT_DELIVERY_OPERATE = 'conduit:delivery:operate',

    // ── Connector (outbound) ────────────────────────────────────────────────
    /** Read connector manifests. They hold no credential, so this is configuration only. */
    CONDUIT_CONNECTOR_READ = 'conduit:connector:read',
    /**
     * Define or amend a connector manifest — **the list of hosts and paths Conduit may be asked
     * to call**, and the token endpoint it will send a customer's client secret to.
     *
     * The most powerful permission in the outbound half. A dispatch cannot name a URL; it can
     * only name an operation somebody with this permission wrote down, which is what keeps
     * outbound from being an authenticated open proxy. Whoever holds this decides where the
     * proxy may point.
     */
    CONDUIT_CONNECTOR_MANAGE = 'conduit:connector:manage',

    // ── Connection (outbound) ───────────────────────────────────────────────
    /** Read connections. Never exposes their stored credential values. */
    CONDUIT_CONNECTION_READ = 'conduit:connection:read',
    /**
     * Create, amend or delete a connection — the customer's own third-party credentials.
     *
     * Single manage permission rather than create/update/delete: the dangerous act is holding
     * the credential at all, and the three carry the same risk.
     */
    CONDUIT_CONNECTION_MANAGE = 'conduit:connection:manage',
    /**
     * Ask a connection for something and wait for the answer: `POST /connections/:id/fetch`, for a connector's `GET`
     * operations only, so it can read (an exchange rate, a tracking status) and never change anything at a provider.
     * Held by a product's own service key, beside its connection, never by a person.
     */
    CONDUIT_CONNECTION_FETCH = 'conduit:connection:fetch',
    /**
     * Take a file a provider keeps through a connection of the company the request names in `tenantId`:
     * `POST /connections/file`, for operations that give a file only. A platform permission, held only by a service
     * credential in Iveri's operator workspace, so `unibox-api` can open the photograph a company's customer sent.
     *
     * Its own permission rather than a wider {@link UserPermission.CONDUIT_CONNECTION_FETCH}, which reads whatever any
     * connection's `GET` operations answer: this one opens files and nothing else.
     */
    CONDUIT_FILE_FETCH_ANY = 'conduit:file:fetch-any',

    // ── Dispatch (outbound) ─────────────────────────────────────────────────
    /**
     * Read the outbound log and its dead-letter queue, including each attempt's response.
     *
     * A dispatch record holds the payload a vertical asked to send — a customer's message text,
     * an order — so this is a data-read permission, not a config one.
     */
    CONDUIT_DISPATCH_READ = 'conduit:dispatch:read',
    /**
     * Submit an outbound request. **This is the permission a vertical holds**, and the only one
     * it needs: `unibox-api` sending a reply presents this and nothing else.
     *
     * Separate from `CONDUIT_DISPATCH_OPERATE` because sending is the routine act and operating
     * the queue is the exceptional one — a service principal that can send should not also be
     * able to redrive a backlog.
     */
    CONDUIT_DISPATCH_SEND = 'conduit:dispatch:send',
    /** Redrive a dead-lettered dispatch, or cancel one still pending or dead-lettered. */
    CONDUIT_DISPATCH_OPERATE = 'conduit:dispatch:operate',
    /**
     * Submit an outbound request for a company the request names in `tenantId`, rather than the token's own. A platform
     * permission, held beside {@link UserPermission.CONDUIT_DISPATCH_SEND} only by a service credential in Iveri's
     * operator workspace, so one product (`unibox-api`) sends each company's replies through that company's own
     * connections. The connection is looked up in the named company, so it can never reach another company's.
     */
    CONDUIT_DISPATCH_SEND_ANY = 'conduit:dispatch:send-any',
    /**
     * Read one dispatch of a company the request names in `tenantId`, rather than the token's own. A platform
     * permission, held beside {@link UserPermission.CONDUIT_DISPATCH_READ} only by a service credential in Iveri's
     * operator workspace, so the product that sent a company's message (`unibox-api`) can learn whether Conduit
     * delivered it, dead-lettered it or had it cancelled. Only `GET /dispatches/:id` honours it.
     */
    CONDUIT_DISPATCH_READ_ANY = 'conduit:dispatch:read-any',
    /**
     * Cancel one dispatch of a company the request names in `tenantId`, rather than the token's own. A platform
     * permission, held beside {@link UserPermission.CONDUIT_DISPATCH_OPERATE} only by a service credential in Iveri's
     * operator workspace, so the product that sent a company's message (`unibox-api`) can close the dead letter of a
     * reply it is sending again, and an operator cannot later redrive it into a second copy. Only
     * `POST /dispatches/:id/cancel` honours it.
     */
    CONDUIT_DISPATCH_OPERATE_ANY = 'conduit:dispatch:operate-any',

    // ══ commerce-api ═════════════════════════════════════════════════════════

    // ── Catalog ─────────────────────────────────────────────────────────────
    /** Read the tenant's product catalog, including prices and availability. */
    COMMERCE_CATALOG_READ = 'commerce:catalog:read',
    /** Create, edit, archive or restore products in the tenant's catalog. */
    COMMERCE_CATALOG_MANAGE = 'commerce:catalog:manage',

    // ── Shopper orders ──────────────────────────────────────────────────────
    //
    // Separate from the catalog pair because of **who holds them**: `storefront-api` answers the
    // public internet on a merchant's behalf, and it has to be able to place an order without
    // being able to delete the merchant's products. `commerce:catalog:manage` covers both, so
    // granting it to that service would put a catalogue edit one bug away from a shopfront.
    //
    // The merchant's own `/orders` routes still carry `commerce:catalog:*`. Moving them here is
    // the right follow-up and is **not** a decorator change: `OWNER` is derived from
    // `ALL_USER_PERMISSIONS` *at seed time*, so a tenant that already exists would not hold these
    // and its owner would lose access to their own orders. It needs a backfill first.
    /** Read orders a shopper placed, scoped to that shopper by the caller. */
    COMMERCE_ORDER_READ = 'commerce:order:read',
    /** Place an order on a shopper's behalf. Does not permit any catalog change. */
    COMMERCE_ORDER_CREATE = 'commerce:order:create',

    // ── Shopper saved products ──────────────────────────────────────────────
    //
    // Its own grant rather than another use of `commerce:order:*`: a saved list is not an order, and
    // that pair was kept narrow on purpose. Only the shopfront's key needs it. **No merchant route
    // reads it**: which shopper saved what is the shopper's, not a marketing list.
    /** Read and change the products a shopper saved, scoped to that shopper by the caller. */
    COMMERCE_SAVED_MANAGE = 'commerce:saved:manage',

    // ══ iveri-messaging-api ═════════════════════════════════════════════════

    /** Read tenant message and provider-neutral delivery records. */
    MESSAGING_MESSAGE_READ = 'messaging:message:read',
    /** Submit a paid customer message for delivery. */
    MESSAGING_MESSAGE_SEND = 'messaging:message:send',
    /** Submit an OTP challenge message under the stricter OTP policy. */
    MESSAGING_OTP_SEND = 'messaging:otp:send',
    /** Read the tenant's available and reserved message-credit balance. */
    MESSAGING_CREDIT_READ = 'messaging:credit:read',
    /** See the company's sender names and where each stands. */
    MESSAGING_SENDER_NAME_READ = 'messaging:sender-name:read',
    /** Ask for a sender name, and choose the one used when a message names none. */
    MESSAGING_SENDER_NAME_REQUEST = 'messaging:sender-name:request',
    /** See who stopped the company's marketing. */
    MESSAGING_SUPPRESSION_READ = 'messaging:suppression:read',
    /** Put somebody on the company's stop list, or take off somebody who was put there by mistake. */
    MESSAGING_SUPPRESSION_MANAGE = 'messaging:suppression:manage',

    // Held only in Iveri's operator workspace, each with the company in `tenantId`: see `PLATFORM_PERMISSIONS`.

    /** Send for the company a request names. Held by the products' own service credentials. */
    MESSAGING_MESSAGE_SEND_ANY = 'messaging:message:send-any',
    /** Read what happened to any company's messages, never their text, and follow the feed of events. */
    MESSAGING_MESSAGE_READ_ANY = 'messaging:message:read-any',
    /** Open the text of a company's messages while looking into a complaint. Every opening is logged with a reason. */
    MESSAGING_MESSAGE_INSPECT_ANY = 'messaging:message:inspect-any',
    /** Send and check codes for the company a request names. */
    MESSAGING_OTP_SEND_ANY = 'messaging:otp:send-any',
    /** Read any company's balance and ledger. */
    MESSAGING_CREDIT_READ_ANY = 'messaging:credit:read-any',
    /** Give credits to a company or take them back. A company never gives them to itself. */
    MESSAGING_CREDIT_MANAGE_ANY = 'messaging:credit:manage-any',
    /** Read any company's sender names. */
    MESSAGING_SENDER_NAME_READ_ANY = 'messaging:sender-name:read-any',
    /** Approve, refuse and take back sender names. */
    MESSAGING_SENDER_NAME_REVIEW_ANY = 'messaging:sender-name:review-any',
    /** Read and change any company's stop list. Held by the service behind the public stop page. */
    MESSAGING_SUPPRESSION_MANAGE_ANY = 'messaging:suppression:manage-any',
    /** Open and close the operators' routes, and write down what each costs. */
    MESSAGING_ROUTE_MANAGE_ANY = 'messaging:route:manage-any',
    /** Stop a company from sending, and let it send again. */
    MESSAGING_COMPANY_SUSPEND_ANY = 'messaging:company:suspend-any',

    // ══ sms-api ══════════════════════════════════════════════════════════════

    /** See contacts, groups and who agreed to marketing. */
    SMS_CONTACT_READ = 'sms:contact:read',
    /** Add, import and change contacts and groups, and write down an agreement. */
    SMS_CONTACT_MANAGE = 'sms:contact:manage',
    /** Take the contacts out of the company as a file. */
    SMS_CONTACT_EXPORT = 'sms:contact:export',
    /** See campaigns, saved texts and their results. */
    SMS_CAMPAIGN_READ = 'sms:campaign:read',
    /** Write campaigns and saved texts. */
    SMS_CAMPAIGN_MANAGE = 'sms:campaign:manage',
    /** Start, pause and stop a campaign. This is what spends credits. */
    SMS_CAMPAIGN_SEND = 'sms:campaign:send',
    /** Look up a personal code of a campaign and mark it used. Shows no number and no name. */
    SMS_CODE_USE = 'sms:code:use',
    /** See purchases and invoices. */
    SMS_PURCHASE_READ = 'sms:purchase:read',
    /** Order a package. */
    SMS_PURCHASE_CREATE = 'sms:purchase:create',
    /** Make and stop API keys, keep webhooks, and read the log of calls. */
    SMS_DEVELOPER_MANAGE = 'sms:developer:manage',
    /** Set the packages on sale and their prices. Held only in Iveri's operator workspace. */
    SMS_PACKAGE_MANAGE_ANY = 'sms:package:manage-any',
    /** Say that a company's payment arrived, which gives it the credits. Held only in Iveri's operator workspace. */
    SMS_PURCHASE_CONFIRM_ANY = 'sms:purchase:confirm-any',

    // ══ queue-api ════════════════════════════════════════════════════════════

    /** See places, their services, desks and the links behind the printed code and the screen. */
    QUEUE_PLACE_READ = 'queue:place:read',
    /** Add and change places, services, desks and hours, and replace a link. */
    QUEUE_PLACE_MANAGE = 'queue:place:manage',
    /** See today's queue, open a desk, call people and add somebody by hand. */
    QUEUE_DESK_WORK = 'queue:desk:work',
    /** See how many came, waited and left. */
    QUEUE_STATISTICS_READ = 'queue:statistics:read',

    // ══ creator-api ══════════════════════════════════════════════════════════

    /** See the channel, its goals and levels of monthly support. */
    CREATOR_CHANNEL_READ = 'creator:channel:read',
    /** Change the channel, goals and levels, and replace the address of the screen on the stream. */
    CREATOR_CHANNEL_MANAGE = 'creator:channel:manage',
    /** Read viewers' messages with their amounts, let them onto the stream, hide them and clear the screen. */
    CREATOR_MESSAGE_MODERATE = 'creator:message:moderate',
    /** See payments, monthly supporters, totals and statements. */
    CREATOR_MONEY_READ = 'creator:money:read',
    /** Set the account number the bank pays to. In no ready role: only the owner holds it. */
    CREATOR_PAYOUT_MANAGE = 'creator:payout:manage',
    /** Check, stop and allow channels, and decide reports and refunds. Held only in Iveri's operator workspace. */
    CREATOR_REVIEW_MANAGE_ANY = 'creator:review:manage-any',

    // ══ unibox-api ═══════════════════════════════════════════════════════════

    // ── Channel ─────────────────────────────────────────────────────────────
    /** Read connected messaging accounts. Never exposes a channel's ingest secret. */
    UNIBOX_CHANNEL_READ = 'unibox:channel:read',
    /**
     * Connect, amend or disconnect a messaging account, and rotate its ingest secret.
     *
     * A single manage permission for the same reason as `CONDUIT_CONNECTION_MANAGE`: the
     * dangerous act is holding the credential that lets anything post messages into a tenant's
     * inbox, and create/update/delete carry that identically.
     */
    UNIBOX_CHANNEL_MANAGE = 'unibox:channel:manage',

    // ── Contact ─────────────────────────────────────────────────────────────
    /** Read contacts. Personal data — closer to a data-export permission than a config one. */
    UNIBOX_CONTACT_READ = 'unibox:contact:read',
    /** Create, amend or delete a contact record. */
    UNIBOX_CONTACT_MANAGE = 'unibox:contact:manage',

    // ── Conversation ────────────────────────────────────────────────────────
    /**
     * Read the inbox and every message in it.
     *
     * **There is deliberately no separate `unibox:message:read`.** A conversation with its
     * messages hidden is an empty row, so a permission that granted one without the other would
     * describe a screen nobody can use — and the reverse would be a way to read a customer's
     * messages while appearing to have no access to the inbox.
     */
    UNIBOX_CONVERSATION_READ = 'unibox:conversation:read',
    /** Change a conversation's status — close, snooze, reopen — and write internal notes. */
    UNIBOX_CONVERSATION_MANAGE = 'unibox:conversation:manage',
    /**
     * Assign a conversation to an agent or a team, and take over from the AI.
     *
     * Separate from `UNIBOX_CONVERSATION_MANAGE` because assignment decides whose work this is.
     * A supervisor routing a queue and an agent closing their own conversations are different
     * jobs, and a tenant that wants only the first to reassign should be able to say so.
     */
    UNIBOX_CONVERSATION_ASSIGN = 'unibox:conversation:assign',

    // ── Message ─────────────────────────────────────────────────────────────
    /**
     * Send a message to a contact.
     *
     * The sharpest permission in this service, and the reason there is no `unibox:message:*`
     * read counterpart. Everything else here moves rows around inside our own database; this one
     * reaches a real person on their phone, through a paid channel, and cannot be taken back.
     */
    UNIBOX_MESSAGE_SEND = 'unibox:message:send',

    // ── Team ────────────────────────────────────────────────────────────────
    UNIBOX_TEAM_READ = 'unibox:team:read',
    /** Create teams and change who is in them. Routing, not permissions — identity owns those. */
    UNIBOX_TEAM_MANAGE = 'unibox:team:manage',

    // ── Canned reply ────────────────────────────────────────────────────────
    UNIBOX_CANNED_REPLY_READ = 'unibox:canned-reply:read',
    /** Author the saved replies every agent in the tenant will send. */
    UNIBOX_CANNED_REPLY_MANAGE = 'unibox:canned-reply:manage',

    // ── Realtime ────────────────────────────────────────────────────────────
    /**
     * Publish a conversation event into the live inbox.
     *
     * **A service permission, not a human one**, and deliberately absent from the seeded `ADMIN`
     * role — unlike `CONDUIT_DISPATCH_SEND`, which an admin holds so they can prove a connection
     * works. There is no equivalent thing to prove here: publishing means putting a message in
     * front of every agent watching a conversation, so the only legitimate holder is the service
     * that owns what actually happened to that conversation.
     *
     * Reading the live stream is `UNIBOX_CONVERSATION_READ` — the same permission that guards
     * reading the inbox over HTTP, because it is the same data arriving by another route.
     */
    UNIBOX_REALTIME_PUBLISH = 'unibox:realtime:publish',
    /**
     * Publish a conversation event into a company the request names in `tenantId`, rather than the token's own. A
     * platform permission, held beside {@link UserPermission.UNIBOX_REALTIME_PUBLISH} only by `unibox-api`'s credential in
     * Iveri's operator workspace, so each company's inbox hears its own conversations from one key.
     */
    UNIBOX_REALTIME_PUBLISH_ANY = 'unibox:realtime:publish-any',

    // ── AI runtime ──────────────────────────────────────────────────────────
    /** Allows a trusted service principal to submit bounded conversation context for generation. */
    UNIBOX_AI_RUN = 'unibox:ai:run',
    /**
     * Ask for an agent run in a company the request names in `tenantId`, rather than the token's own. A platform
     * permission, held beside {@link UserPermission.UNIBOX_AI_RUN} only by `unibox-api`'s credential in Iveri's operator
     * workspace, so one key answers every company's inbound messages, each with that company's own MCP servers.
     */
    UNIBOX_AI_RUN_ANY = 'unibox:ai:run-any',

    // ── MCP registry ────────────────────────────────────────────────────────
    /** Read tenant MCP server metadata; credential values are never returned. */
    UNIBOX_MCP_READ = 'unibox:mcp:read',
    /** Create, update or disconnect a tenant MCP server. */
    UNIBOX_MCP_MANAGE = 'unibox:mcp:manage',

    // ══ iveri-billing-api ═══════════════════════════════════════════════════

    // ── Plan ───────────────────────────────────────────────────────────────
    /** Read the plans available to the tenant. */
    BILLING_PLAN_READ = 'billing:plan:read',
    /** Create, update or archive tenant billing plans. */
    BILLING_PLAN_MANAGE = 'billing:plan:manage',

    // ── Subscription ──────────────────────────────────────────────────────
    /** Read the tenant's current subscription and its period. */
    BILLING_SUBSCRIPTION_READ = 'billing:subscription:read',
    /** Start, change or cancel a tenant subscription. */
    BILLING_SUBSCRIPTION_MANAGE = 'billing:subscription:manage',

    // ── Usage ──────────────────────────────────────────────────────────────
    /** Read metered usage for the tenant. */
    BILLING_USAGE_READ = 'billing:usage:read',
    /** Record billable usage on behalf of a tenant service. */
    BILLING_USAGE_RECORD = 'billing:usage:record',
    /**
     * Record usage for a company the request names in `tenantId`, rather than the token's own. A platform permission:
     * held only by a service credential in Iveri's operator workspace, so `chat-api` can meter each app it hosts
     * without a key in every app's tenant. The request is authorized and audited as acting for the company it names.
     */
    BILLING_USAGE_RECORD_ANY = 'billing:usage:record-any',
    /**
     * Read a company the request names in `tenantId`: its usage this month against its plan, and the invoices billed
     * from that usage. A platform permission, like `record-any`: `chat-api` holds it to enforce an app's limits and to
     * show the app's owner the app's usage.
     */
    BILLING_USAGE_READ_ANY = 'billing:usage:read-any',

    // ── Payment ────────────────────────────────────────────────────────────
    /** Read payment sessions and their provider-neutral status. */
    BILLING_PAYMENT_READ = 'billing:payment:read',
    /**
     * Start a hosted payment. **Separate from `manage` because of what `manage` also covers:**
     * issuing a refund, charging a saved card through a recurring authorization, and writing a
     * tenant's encrypted merchant credentials. Three very different blast radii behind one grant,
     * which `iveri-billing-api`'s authorization matrix has recorded as a gap since it was written.
     *
     * A vertical that sells something needs exactly one of those four things. `commerce-api` holds
     * this so a shopper's order can be paid for, and holding it does not let Commerce move money
     * back out, charge a card again, or read a credential.
     *
     * It does not carry a read: `billing:payment:read` still opens the status route, and that read
     * is tenant-wide because **billing records no owner for a session** — it stores our own payment
     * state, a provider key and an opaque reference, and nothing about what the payment was for. A
     * narrower "read the ones you started" grant would be a promise the schema cannot keep.
     */
    BILLING_PAYMENT_CHECKOUT = 'billing:payment:checkout',
    /**
     * Give money back from a verified payment, in full or in part. **Separate from `manage` for the same reason as
     * `checkout`:** a clinic giving a deposit back, or a shop refunding an order it cancelled, needs this one thing,
     * and `manage` would also let it charge a saved card again and read or write the merchant's bank credentials.
     *
     * **Moved rather than added**, like `checkout`: nothing outside billing called the refund route before this, so
     * narrowing it cost no backfill. `manage` no longer opens it. It carries no read; the refund's own answer is the
     * outcome, and `billing:payment:read` still reads the session it belongs to.
     */
    BILLING_PAYMENT_REFUND = 'billing:payment:refund',
    /**
     * Take later payments from a card a payer agreed to keep: turn a verified payment into that agreement, charge it, and
     * withdraw it. **Separate from `manage`**, which also writes the merchant's bank credentials and settles by hand what a
     * bank never answered: a product that takes monthly support needs neither.
     *
     * **Moved rather than added**, so a key that charges needs this one before billing asks for it. It carries no refund
     * and no read: a month is given back with {@link UserPermission.BILLING_PAYMENT_REFUND} and read again with
     * {@link UserPermission.BILLING_PAYMENT_READ}.
     */
    BILLING_PAYMENT_CHARGE = 'billing:payment:charge',
    /**
     * Operate the merchant account: reconciliation, settling by hand what a bank never answered, and its credentials.
     *
     * Refunds moved to {@link UserPermission.BILLING_PAYMENT_REFUND} and saved cards to
     * {@link UserPermission.BILLING_PAYMENT_CHARGE} on the same terms.
     *
     * Creating a payment session moved to {@link UserPermission.BILLING_PAYMENT_CHECKOUT}. That was
     * affordable as a move rather than an addition because **nothing in the fleet called that route
     * yet** — the one case where narrowing an existing route costs no backfill. Contrast
     * `commerce:order:*`, which had to be added beside `commerce:catalog:*` rather than moving the
     * merchant's own routes, since `OWNER` is derived from `ALL_USER_PERMISSIONS` at seed time.
     */
    BILLING_PAYMENT_MANAGE = 'billing:payment:manage',

    // ── Invoice ────────────────────────────────────────────────────────────
    /** Read tenant invoices and their immutable line items. */
    BILLING_INVOICE_READ = 'billing:invoice:read',
    /** Create, finalize or void tenant invoices. */
    BILLING_INVOICE_MANAGE = 'billing:invoice:manage',

    // ══ iveri-localization-api ══════════════════════════════════════════════
    //
    // Four permissions for what looks like one job, because translation has four distinct
    // audiences and the whole point of the service is that they are not the same person. An
    // engineer defines keys, a translator writes values, a reviewer decides a language is ready,
    // and a service reads the result. Collapsing them means a contractor hired to translate a
    // panel into Georgian can delete the keys the panel is built from.

    /**
     * Read locales, namespaces, keys, translations and release history — and pull a published
     * bundle, which is how a build gets its strings.
     *
     * One read permission over all of it rather than one per aggregate: none of it is secret. It
     * is text written to be shown to users, and a key list with the values hidden is unusable
     * for the review this permission exists to enable.
     */
    LOCALIZATION_READ = 'localization:read',

    /**
     * Define the structure — locales, namespaces, message keys and their declared variables.
     *
     * The engineer's half, and the sharper one despite sounding like configuration. A message key
     * is compiled into an app (`t('inbox.title')`), so archiving one breaks a screen that already
     * shipped; and editing a message's declared variables invalidates every translation of it in
     * every language at once. A translator must not be able to do either by accident.
     */
    LOCALIZATION_MESSAGE_MANAGE = 'localization:message:manage',

    /**
     * Write translation values.
     *
     * The translator's whole job, and deliberately the *only* thing it grants. This is the
     * permission handed to an outside contractor or an agency, so it must be safe to hand to
     * someone with no stake in the codebase: they can rewrite every string in the product and
     * cannot add a key, remove one, or put a word of it in front of a customer.
     */
    LOCALIZATION_TRANSLATE = 'localization:translate',

    /**
     * Cut a release — the act that actually changes what users read.
     *
     * Separate from `LOCALIZATION_TRANSLATE` for the reason the release aggregate exists at all:
     * editing has to be free so a translator can work in the tool instead of in a spreadsheet,
     * which is only tolerable if editing is not shipping. This is the gate between the two.
     */
    LOCALIZATION_PUBLISH = 'localization:publish',

    /**
     * Resolve and format messages at runtime through `POST /render`.
     *
     * A service permission. `iveri-messaging-api` rendering an OTP body and `iveri-billing-api`
     * rendering an invoice line hold this and nothing else here — they have no reason to read the
     * key catalogue, and separating it keeps a compromised worker from enumerating it.
     */
    LOCALIZATION_RENDER = 'localization:render',

    // ══ iveri-notification-api ══════════════════════════════════════════════

    /**
     * Submit a notification for delivery.
     *
     * **A service permission, and the sharpest one here.** It reaches a real person's mailbox with
     * text the platform composed, and it is not deliberately absent from the seeded `ADMIN` role
     * the way `UNIBOX_REALTIME_PUBLISH` is — an admin has no reason to hold it, because there is
     * nothing for a human to prove by sending a notification to somebody else by hand.
     *
     * Note what it does *not* let a holder do: a submission names a **template key**, never a
     * subject and body. The wording of every notification the platform sends was written by
     * somebody holding {@link UserPermission.NOTIFICATION_TEMPLATE_MANAGE} and translated by
     * somebody holding {@link UserPermission.LOCALIZATION_TRANSLATE}. This is the same shape as
     * `CONDUIT_DISPATCH_SEND` naming an operation rather than a URL, and it is load-bearing for
     * the same reason: without it, a compromised service principal is an authenticated way to
     * send arbitrary text from our own domain to any address it likes.
     */
    NOTIFICATION_SEND = 'notification:send',

    /**
     * Submit a notification for a company the request names in `tenantId`, rather than the token's own. A platform
     * permission: held only by a service credential in Iveri's operator workspace, so `iveri-identity-api` can email an
     * invitation or a password reset for whichever company the person belongs to. The notification is stored in, and
     * rendered for, the company it names; the template rule above still holds, so the holder can no more choose the
     * words than a holder of `notification:send` can.
     */
    NOTIFICATION_SEND_ANY = 'notification:send-any',

    /**
     * Read **your own** in-app inbox, and mark your own rows read.
     *
     * Scoped to the calling principal by the endpoint, not by this permission — there is no
     * variant that reads somebody else's inbox, because a notification is addressed to one person
     * and reading another's is reading their mail. It belongs in every human role, including the
     * narrowest, for the same reason: without it a member cannot see what the product is telling
     * them.
     */
    NOTIFICATION_READ = 'notification:read',

    /** Read the tenant's notification templates and the platform's built-in ones. */
    NOTIFICATION_TEMPLATE_READ = 'notification:template:read',

    /**
     * Override a built-in template, or define a new one — which channels a notification type
     * reaches and which message keys it renders.
     *
     * Configuration that decides what every future notification of a type says, including the
     * password-reset email. Overriding one badly is a way to stop people getting back into their
     * accounts, so it is separated from reading for the same reason `CONDUIT_CONNECTOR_MANAGE` is.
     */
    NOTIFICATION_TEMPLATE_MANAGE = 'notification:template:manage',

    /**
     * Read the delivery log and the dead-letter queue, including each delivery's last error.
     *
     * Grouped with reading rather than with operating the queue, and it is closer to a data-read
     * permission than a config one: the log names who was written to and about what.
     */
    NOTIFICATION_DELIVERY_READ = 'notification:delivery:read',

    /**
     * Redrive a dead-lettered delivery, or cancel one still pending.
     *
     * Separate from reading because it causes a message to be sent to a person rather than
     * returning a row — and because redriving a backlog is a way to mail somebody the same thing
     * fifty times an hour after an outage.
     */
    NOTIFICATION_DELIVERY_OPERATE = 'notification:delivery:operate',

    // ══ iveri-realtime ══════════════════════════════════════════════════════

    /**
     * Ask the shared gateway to issue a short-lived subscription grant after the owning API has
     * authorized a person to read one resource. Service-only: a human may consume a grant but
     * must never mint one.
     */
    REALTIME_SUBSCRIPTION_GRANT_ISSUE = 'realtime:subscription-grant:issue',

    /**
     * Publish an identifier-only resource change. Separate from grant issue because announcing a
     * write and authorizing a read are distinct powers and a service may legitimately need one
     * without the other.
     */
    REALTIME_EVENT_PUBLISH = 'realtime:event:publish',

    /**
     * Issue a subscription grant for a company the request names in `tenantId`, rather than the token's own. A platform
     * permission: held only by a service credential in Iveri's operator workspace, so a product sold to many companies
     * (the clinic) admits each company's own people to that company's rooms from one key. Held beside
     * {@link UserPermission.REALTIME_SUBSCRIPTION_GRANT_ISSUE}, which still opens the route; the grant is bound to the
     * company it names, so it admits nobody to another company's rooms.
     */
    REALTIME_SUBSCRIPTION_GRANT_ISSUE_ANY = 'realtime:subscription-grant:issue-any',

    /**
     * Publish an identifier-only resource change into a company the request names in `tenantId`, rather than the
     * token's own. A platform permission, held beside {@link UserPermission.REALTIME_EVENT_PUBLISH} only by a service
     * credential in Iveri's operator workspace, so one key announces every company's changes in that company's rooms.
     */
    REALTIME_EVENT_PUBLISH_ANY = 'realtime:event:publish-any',

    // ══ iveri-mobility-api ══════════════════════════════════════════════════

    /** Read worker profiles and operational availability inside the caller's tenant. */
    MOBILITY_WORKER_READ = 'mobility:worker:read',

    /**
     * Read a worker in a company the request names in `tenantId`, rather than the token's own. A platform permission:
     * held only by a service credential in Iveri's operator workspace, beside `mobility:worker:read`, so a product sold
     * to many companies (taxi, delivery) resolves the driver or courier on each company's ride or job from one key.
     */
    MOBILITY_WORKER_READ_ANY = 'mobility:worker:read-any',

    /** Enrol workers, amend their capabilities, and suspend or reactivate them. */
    MOBILITY_WORKER_MANAGE = 'mobility:worker:manage',

    /** Go online or offline. Assignment-owned `busy` cannot be requested through this grant. */
    MOBILITY_WORKER_AVAILABILITY_UPDATE = 'mobility:worker:availability:update',

    /**
     * Record one customer's score for one completed assignment.
     *
     * Held by a **product API**, never by a passenger or a sender: only `taxi-api` and
     * `delivery-api` know who was on a given ride or job, and whether it finished. A customer
     * rates through the product, which submits here with its own service credential — the same
     * arrangement as dispatch, and the reason this is not folded into
     * {@link UserPermission.MOBILITY_WORKER_MANAGE}, which is an administrator's grant over
     * somebody's capabilities and employment.
     */
    MOBILITY_WORKER_RATING_SUBMIT = 'mobility:worker:rating:submit',

    /**
     * Record a rating for an assignment in a company the request names in `tenantId`. A platform permission, held beside
     * `mobility:worker:rating:submit` only by a product's operator-workspace key.
     */
    MOBILITY_WORKER_RATING_SUBMIT_ANY = 'mobility:worker:rating:submit-any',

    /** Read a worker's latest raw coordinate. Separate because location is sensitive operational data. */
    MOBILITY_WORKER_LOCATION_READ = 'mobility:worker:location:read',

    /** Submit the caller's own device heartbeat; a worker may never update somebody else's location. */
    MOBILITY_WORKER_LOCATION_UPDATE = 'mobility:worker:location:update',

    /** Read dispatch aggregate state and its pickup coordinate inside the caller's tenant. */
    MOBILITY_DISPATCH_READ = 'mobility:dispatch:read',

    /**
     * Read a dispatch and its assignment in a company the request names in `tenantId`. A platform permission, held beside
     * `mobility:dispatch:read` only by a product's operator-workspace key.
     */
    MOBILITY_DISPATCH_READ_ANY = 'mobility:dispatch:read-any',

    /** Submit a dispatch request for a vertical-owned ride or delivery job. */
    MOBILITY_DISPATCH_CREATE = 'mobility:dispatch:create',

    /**
     * Submit a dispatch into a company the request names in `tenantId`. A platform permission, held beside
     * `mobility:dispatch:create` only by a product's operator-workspace key. The dispatch is filed in, and offered only
     * to the workers of, the company it names.
     */
    MOBILITY_DISPATCH_CREATE_ANY = 'mobility:dispatch:create-any',

    /** Cancel, expire, or manually operate a dispatch; intentionally not granted to ordinary submitters. */
    MOBILITY_DISPATCH_OPERATE = 'mobility:dispatch:operate',

    /**
     * Cancel a dispatch or release an assignment in a company the request names in `tenantId`. A platform permission,
     * held beside `mobility:dispatch:operate` only by a product's operator-workspace key.
     */
    MOBILITY_DISPATCH_OPERATE_ANY = 'mobility:dispatch:operate-any',

    /** Read only the dispatch offers addressed to the caller's own worker profile. */
    MOBILITY_DISPATCH_OFFER_READ = 'mobility:dispatch-offer:read',

    /** Accept or reject only an offer addressed to the caller's own worker profile. */
    MOBILITY_DISPATCH_OFFER_RESPOND = 'mobility:dispatch-offer:respond',

    // ══ taxi-api ════════════════════════════════════════════════════════════

    /** Read ride state, fare quote and trip history inside the caller's tenant. */
    TAXI_RIDE_READ = 'taxi:ride:read',

    /** Request a ride and receive its fare quote. The passenger-facing grant. */
    TAXI_RIDE_CREATE = 'taxi:ride:create',

    /**
     * Confirm, cancel or otherwise advance a ride somebody else requested.
     *
     * Separate from `taxi:ride:create` for the reason Mobility separates `dispatch:operate`
     * from `dispatch:create`: requesting work and overriding it are different powers, and an
     * operator who can cancel any ride in a tenant is not the same principal as a passenger.
     */
    TAXI_RIDE_OPERATE = 'taxi:ride:operate',

    /** Report arrival, trip start and completion for the caller's own assigned worker only. */
    TAXI_RIDE_DRIVE = 'taxi:ride:drive',

    // ══ delivery-api ═══════════════════════════════════════════════════════

    /** Read delivery job and quote data in the caller's tenant; endpoints still check ownership. */
    DELIVERY_JOB_READ = 'delivery:job:read',

    /**
     * Read a delivery job in a company the request names in `tenantId`. A platform permission, held beside
     * `delivery:job:read` only by a product's operator-workspace key, so a shop or a restaurant sold to many companies
     * follows each company's parcel from one key.
     */
    DELIVERY_JOB_READ_ANY = 'delivery:job:read-any',

    /** Create a delivery job and receive its quote. The sender-facing grant. */
    DELIVERY_JOB_CREATE = 'delivery:job:create',

    /**
     * Request and confirm a delivery job in a company the request names in `tenantId`. A platform permission, held
     * beside `delivery:job:create` only by a product's operator-workspace key. The job is filed in, priced by and
     * offered only to the couriers of the company it names, and counted against that company's Delivery licence.
     */
    DELIVERY_JOB_CREATE_ANY = 'delivery:job:create-any',

    /** Confirm or cancel a delivery job; operator actions on another sender's job require this grant. */
    DELIVERY_JOB_OPERATE = 'delivery:job:operate',

    /**
     * Operate a named company's deliveries as that company, with no sender behind the job. A platform permission, held
     * beside `delivery:job:operate` only by a product's operator-workspace key; without it, `delivery:job:operate`
     * does not reach into a company a request names.
     */
    DELIVERY_JOB_OPERATE_ANY = 'delivery:job:operate-any',

    /** Read and advance only jobs assigned to the caller's own courier worker. */
    DELIVERY_JOB_DELIVER = 'delivery:job:deliver',

    // Clinic

    /** Read a clinic's specialties, locations, rooms, devices, treatments and staff. */
    CLINIC_SETUP_READ = 'clinic:setup:read',

    /** Create and change them, including staff working hours. */
    CLINIC_SETUP_MANAGE = 'clinic:setup:manage',

    /** Read the appointment calendar and search for free slots. */
    CLINIC_APPOINTMENT_READ = 'clinic:appointment:read',

    /** Book appointments and move them through their statuses. */
    CLINIC_APPOINTMENT_MANAGE = 'clinic:appointment:manage',

    /** Read a clinic's clients. */
    CLINIC_CLIENT_READ = 'clinic:client:read',

    /** Create and change a clinic's clients. */
    CLINIC_CLIENT_MANAGE = 'clinic:client:manage',

    /** Read callback requests and questions sent from a clinic's website or app. */
    CLINIC_LEAD_READ = 'clinic:lead:read',

    /** Mark those requests as handled. */
    CLINIC_LEAD_MANAGE = 'clinic:lead:manage',

    /** See what a clinic is promoting and publishing. */
    CLINIC_MARKETING_READ = 'clinic:marketing:read',

    /** Change what a clinic is promoting and publishing, including its discounts. */
    CLINIC_MARKETING_MANAGE = 'clinic:marketing:manage',

    /** Read a client's clinical record. Reception runs the calendar without this. */
    CLINIC_RECORD_READ = 'clinic:record:read',

    /** Add to a client's clinical record: screening answers, signed consent and the treatment log. */
    CLINIC_RECORD_MANAGE = 'clinic:record:manage',

    /** See who has read a client's clinical record, which reading the record does not show. */
    CLINIC_RECORD_AUDIT = 'clinic:record:audit',

    /** See what has been paid, each client's balance and the day's takings. */
    CLINIC_PAYMENT_READ = 'clinic:payment:read',

    /** Record money taken at the desk and sell prepaid courses. */
    CLINIC_PAYMENT_RECORD = 'clinic:payment:record',

    /** Give money back. Its own permission, because reception taking money does not imply returning it. */
    CLINIC_PAYMENT_REFUND = 'clinic:payment:refund',

    // Restaurant

    /** Read a restaurant's profile, branches, tables and kitchen stations. */
    RESTAURANT_SETUP_READ = 'restaurant:setup:read',

    /** Change them, including what each branch offers. */
    RESTAURANT_SETUP_MANAGE = 'restaurant:setup:manage',

    /** Read the menu as staff see it, including what is hidden. */
    RESTAURANT_MENU_READ = 'restaurant:menu:read',

    /** Change the menu: dishes, prices, modifiers, photographs. */
    RESTAURANT_MENU_MANAGE = 'restaurant:menu:manage',

    /** Say a dish has run out. A cook can do this without being able to change a price. */
    RESTAURANT_STOCK_MANAGE = 'restaurant:stock:manage',

    /** See orders, bills and the floor. */
    RESTAURANT_ORDER_READ = 'restaurant:order:read',

    /** Take, accept, cancel and hand over orders, and answer a table's requests. */
    RESTAURANT_ORDER_MANAGE = 'restaurant:order:manage',

    /** See the kitchen screen and move plates along it. */
    RESTAURANT_KITCHEN_OPERATE = 'restaurant:kitchen:operate',

    /** See what has been paid and the day's takings. */
    RESTAURANT_PAYMENT_READ = 'restaurant:payment:read',

    /** Record money taken at the table or till. */
    RESTAURANT_PAYMENT_RECORD = 'restaurant:payment:record',

    /** Give money back. Its own permission, because taking money does not imply returning it. */
    RESTAURANT_PAYMENT_REFUND = 'restaurant:payment:refund',

    /** See the booking book. */
    RESTAURANT_RESERVATION_READ = 'restaurant:reservation:read',

    /** Take, seat and cancel bookings. */
    RESTAURANT_RESERVATION_MANAGE = 'restaurant:reservation:manage',

    /** See a restaurant's diners. */
    RESTAURANT_CUSTOMER_READ = 'restaurant:customer:read',

    /** Change what is held about them. */
    RESTAURANT_CUSTOMER_MANAGE = 'restaurant:customer:manage',

    /** See promotions and reviews. */
    RESTAURANT_MARKETING_READ = 'restaurant:marketing:read',

    /** Change promotions and moderate reviews. */
    RESTAURANT_MARKETING_MANAGE = 'restaurant:marketing:manage',

    /** See sales reports. */
    RESTAURANT_REPORT_READ = 'restaurant:report:read',

    /** See Ezo's moderation queue, what was reported and the appeals against decisions. */
    SOCIAL_MODERATION_READ = 'social:moderation:read',

    /** Decide a case: dismiss it, remove the content, warn, suspend or ban. */
    SOCIAL_MODERATION_DECIDE = 'social:moderation:decide',

    /** Answer an appeal. Never against your own decision, which the service refuses. */
    SOCIAL_APPEAL_DECIDE = 'social:appeal:decide',

    /** Look up members and their records. */
    SOCIAL_MEMBER_READ = 'social:member:read',

    /** Suspend, ban or reinstate a member without a report behind it. */
    SOCIAL_MEMBER_SANCTION = 'social:member:sanction',

    /** Read the record of what staff looked at and did. */
    SOCIAL_AUDIT_READ = 'social:audit:read',
    // HR

    /** Read a company's HR settings, locations, departments and job titles. */
    HR_ORG_READ = 'hr:org:read',

    /** Change them. */
    HR_ORG_MANAGE = 'hr:org:manage',

    /** Read employee records, without pay or identity numbers. */
    HR_EMPLOYEE_READ = 'hr:employee:read',

    /** Add and change employee records, record a job change, and end somebody's employment. */
    HR_EMPLOYEE_MANAGE = 'hr:employee:manage',

    /** Read pay, identity numbers and bank details. Its own permission, because keeping a directory right does not need them. */
    HR_COMPENSATION_READ = 'hr:compensation:read',

    /** Change them. */
    HR_COMPENSATION_MANAGE = 'hr:compensation:manage',

    /** See who read or changed pay and identity numbers, which reading them does not show. */
    HR_AUDIT_READ = 'hr:audit:read',

    /** See everybody's time off, balances and the holiday calendar. A manager sees their own reports without this. */
    HR_TIME_OFF_READ = 'hr:time-off:read',

    /** Decide anybody's time off, adjust balances, and change leave types and holidays. */
    HR_TIME_OFF_MANAGE = 'hr:time-off:manage',

    /** See everybody's attendance and timesheets. */
    HR_ATTENDANCE_READ = 'hr:attendance:read',

    /** Change attendance and decide corrections. */
    HR_ATTENDANCE_MANAGE = 'hr:attendance:manage',

    /** Read employee documents and company policies. */
    HR_DOCUMENT_READ = 'hr:document:read',

    /** Upload, change and remove them. */
    HR_DOCUMENT_MANAGE = 'hr:document:manage',

    /** See onboarding and offboarding checklists. */
    HR_ONBOARDING_READ = 'hr:onboarding:read',

    /** Change the templates and start a checklist for somebody. */
    HR_ONBOARDING_MANAGE = 'hr:onboarding:manage',

    /** Post and withdraw company announcements. */
    HR_ANNOUNCEMENT_MANAGE = 'hr:announcement:manage',

    /** See payroll runs and payslips. */
    HR_PAYROLL_READ = 'hr:payroll:read',

    /** Prepare a payroll run. */
    HR_PAYROLL_MANAGE = 'hr:payroll:manage',

    /** Approve a payroll run, which freezes every payslip in it. Its own permission, so one person cannot both prepare and sign off. */
    HR_PAYROLL_APPROVE = 'hr:payroll:approve',

    /** See job openings and applicants. */
    HR_HIRING_READ = 'hr:hiring:read',

    /** Change job openings and move applicants through the pipeline. */
    HR_HIRING_MANAGE = 'hr:hiring:manage',

    /** See goals and reviews across the company. A manager sees their own reports without this. */
    HR_PERFORMANCE_READ = 'hr:performance:read',

    /** Run review cycles. */
    HR_PERFORMANCE_MANAGE = 'hr:performance:manage',

    /** See how a gym is set up: its profile, branches, rooms, classes, staff and plans. */
    GYM_SETUP_READ = 'gym:setup:read',

    /** Change how a gym is set up, including its prices and booking rules. */
    GYM_SETUP_MANAGE = 'gym:setup:manage',

    /** See members, their memberships and their waivers. */
    GYM_MEMBER_READ = 'gym:member:read',

    /** Add and change members, and sell, freeze and cancel memberships. */
    GYM_MEMBER_MANAGE = 'gym:member:manage',

    /** See who has come through the door. */
    GYM_DOOR_READ = 'gym:door:read',

    /** Scan people in. */
    GYM_DOOR_OPERATE = 'gym:door:operate',

    /** Let somebody in whom the rules refused. Its own permission, and recorded with a reason. */
    GYM_DOOR_OVERRIDE = 'gym:door:override',

    /** See the timetable and who is booked. */
    GYM_SCHEDULE_READ = 'gym:schedule:read',

    /** Change the timetable: patterns, dates, trainers and cancellations. */
    GYM_SCHEDULE_MANAGE = 'gym:schedule:manage',

    /** Book people into classes and mark who came. */
    GYM_BOOKING_MANAGE = 'gym:booking:manage',

    /** See what has been paid, what is owing and the day's takings. */
    GYM_PAYMENT_READ = 'gym:payment:read',

    /** Record money taken at the desk. */
    GYM_PAYMENT_RECORD = 'gym:payment:record',

    /** Give money back. Its own permission, because taking money does not imply returning it. */
    GYM_PAYMENT_REFUND = 'gym:payment:refund',

    /** Read a member's workouts and measurements. The front desk runs without this. */
    GYM_TRAINING_READ = 'gym:training:read',

    /** Write routines, assign them and record measurements, and keep the exercise library. */
    GYM_TRAINING_MANAGE = 'gym:training:manage',

    /** Read trial requests and questions sent from a gym's website or app. */
    GYM_LEAD_READ = 'gym:lead:read',

    /** Work through them. */
    GYM_LEAD_MANAGE = 'gym:lead:manage',

    /** See promo codes and the gallery. */
    GYM_MARKETING_READ = 'gym:marketing:read',

    /** Change promo codes and the gallery. */
    GYM_MARKETING_MANAGE = 'gym:marketing:manage',

    /** See the owner's reports. */
    GYM_REPORT_READ = 'gym:report:read',

    // ── Dealer CRM ──────────────────────────────────────────────────────────
    /** See cars, where each one stands, its history, photos and dates. Never a price, a cost or a client. */
    DEALER_CRM_CAR_READ = 'dealer-crm:car:read',

    /** Add and change cars, move them between stages, and keep their photos, dates and the client's follow link. */
    DEALER_CRM_CAR_MANAGE = 'dealer-crm:car:manage',

    /** See a car's asking price and the lowest price it may go for. */
    DEALER_CRM_LISTING_READ = 'dealer-crm:listing:read',

    /** Set a car's asking price and lowest allowed price, and sell below the lowest. */
    DEALER_CRM_LISTING_MANAGE = 'dealer-crm:listing:manage',

    /** Write what the public site says about a car, choose its photos, and put it on the site or take it off. */
    DEALER_CRM_LISTING_PUBLISH = 'dealer-crm:listing:publish',

    /** See enquiries, who answers them and test drives. */
    DEALER_CRM_LEAD_READ = 'dealer-crm:lead:read',

    /** Record and answer enquiries, plan test drives, and delete a lead. */
    DEALER_CRM_LEAD_MANAGE = 'dealer-crm:lead:manage',

    /**
     * See clients: names, phones and the last three digits of a personal number. Without `dealer-crm:deal:read` it
     * reaches only clients the company imports a car for.
     */
    DEALER_CRM_CLIENT_READ = 'dealer-crm:client:read',

    /** Add, change and remove clients. */
    DEALER_CRM_CLIENT_MANAGE = 'dealer-crm:client:manage',

    /** Read a client's whole personal number. Every reading is recorded. */
    DEALER_CRM_IDENTITY_PAPER_READ = 'dealer-crm:identity-paper:read',

    /** See what clients asked the company to import, their agreed highest bid and the lots considered. */
    DEALER_CRM_REQUEST_READ = 'dealer-crm:request:read',

    /** Take import requests, record lots and bids, and turn a won lot into a car. */
    DEALER_CRM_REQUEST_MANAGE = 'dealer-crm:request:manage',

    /** See deals and what each client must pay. */
    DEALER_CRM_DEAL_READ = 'dealer-crm:deal:read',

    /** Open a deal, add and correct its charges, record a withdrawal and hand a car over. */
    DEALER_CRM_DEAL_MANAGE = 'dealer-crm:deal:manage',

    /** Hand a car over while the client still owes money, with a reason that is kept. */
    DEALER_CRM_DEAL_RELEASE_UNPAID = 'dealer-crm:deal:release-unpaid',

    /** See everything the company spent, or expects to spend, on a car. */
    DEALER_CRM_COST_READ = 'dealer-crm:cost:read',

    /** Record, settle and correct any cost of a car. */
    DEALER_CRM_COST_MANAGE = 'dealer-crm:cost:manage',

    /**
     * See and record only what it costs to bring a car here (auction, carriage, insurance, port, customs), for whoever
     * arranges imports. Shows no other cost, no charge and no profit.
     */
    DEALER_CRM_IMPORT_COST_MANAGE = 'dealer-crm:import-cost:manage',

    /** See what a car, or a month, earned. */
    DEALER_CRM_PROFIT_READ = 'dealer-crm:profit:read',

    /** See clients' payments and what is owed. */
    DEALER_CRM_PAYMENT_READ = 'dealer-crm:payment:read',

    /** Record money a client paid. */
    DEALER_CRM_PAYMENT_RECORD = 'dealer-crm:payment:record',

    /** Give money back to a client, and correct a payment recorded by mistake. */
    DEALER_CRM_PAYMENT_REFUND = 'dealer-crm:payment:refund',

    /** Change the company's name for clients, its phone, the currency its totals are in, and its public site. */
    DEALER_CRM_SETTING_MANAGE = 'dealer-crm:setting:manage',

    // Chat

    /** Open, reconcile and close conversations about something in a product. Held by that product's service key. */
    CHAT_EMBED_MANAGE = 'chat:embed:manage',

    /**
     * Open, reconcile and close embedded conversations for a company the request names in `tenantId`, rather than the
     * token's own. A platform permission: held only by a service credential in Iveri's operator workspace, so a product
     * sold to many companies (HR) keeps every company's conversations from one key. The conversation is filed in, and
     * its participants are people of, the company it names.
     */
    CHAT_EMBED_MANAGE_ANY = 'chat:embed:manage-any',

    /** See the moderation queue and what a report copied. Every read of a conversation is logged. */
    CHAT_MODERATION_READ = 'chat:moderation:read',

    /** Decide a case: dismiss it, remove the message, warn, suspend or ban. */
    CHAT_MODERATION_DECIDE = 'chat:moderation:decide',

    /** Look people up, with their record. Never their conversations. */
    CHAT_PERSON_READ = 'chat:person:read',

    /** Suspend, ban or reinstate somebody without a report behind it. */
    CHAT_PERSON_SANCTION = 'chat:person:sanction',

    /** Read the record of what staff looked at and did. */
    CHAT_AUDIT_READ = 'chat:audit:read',

    /**
     * Run Baasi inside another company's product: create its apps, issue and revoke their secrets, change who may
     * start conversations, and refuse tokens signed before a moment. Held by that company's own staff.
     */
    CHAT_APP_MANAGE = 'chat:app:manage',

    // Finance CRM (accounting firms). Each works only on the clients a person looks after, unless they also hold
    // `finance-crm:client:read-all`; `finance-crm-api` checks that where the rows are read.

    /** See the clients one looks after: their details, deadlines and jobs. */
    FINANCE_CRM_CLIENT_READ = 'finance-crm:client:read',

    /** See every client of the firm. The owner's, or everybody's in a small firm. */
    FINANCE_CRM_CLIENT_READ_ALL = 'finance-crm:client:read-all',

    /** Add, import and change clients, confirm their deadlines, and decide who looks after them. */
    FINANCE_CRM_CLIENT_MANAGE = 'finance-crm:client:manage',

    /** Work on jobs: steps, notes, one-off jobs, what is awaited from a client. */
    FINANCE_CRM_JOB_MANAGE = 'finance-crm:job:manage',

    /** Mark a return filed or not needed, or reopen one. An assistant runs without this. */
    FINANCE_CRM_JOB_FILE = 'finance-crm:job:file',

    /** Open clients' papers. */
    FINANCE_CRM_DOCUMENT_READ = 'finance-crm:document:read',

    /** Ask clients for papers, add and remove them. */
    FINANCE_CRM_DOCUMENT_MANAGE = 'finance-crm:document:manage',

    /** See what clients pay the firm. */
    FINANCE_CRM_FEE_READ = 'finance-crm:fee:read',

    /** Agree fees and record payments. */
    FINANCE_CRM_FEE_MANAGE = 'finance-crm:fee:manage',

    /** See the whole team's workload and results. */
    FINANCE_CRM_REPORT_READ = 'finance-crm:report:read',

    /** Change how the firm works: internal dates, reminder days, its own deadlines and job templates. */
    FINANCE_CRM_SETTINGS_MANAGE = 'finance-crm:settings:manage',

    /** Read who opened and changed what. */
    FINANCE_CRM_ACCESS_LOG_READ = 'finance-crm:access-log:read',

    // ── Iveri's own operators ───────────────────────────────────────────────
    // Kvali (parcel)

    /**
     * Keep Kvali's shared catalogue, which every household reads: countries, shops, forwarders with their warehouses
     * and tariffs, customs rules and categories. Cross-company: Iveri's staff hold it in the operator workspace and
     * change the catalogue of the Kvali workspace. A household holds no permission at all; `parcel-api` authorizes
     * its rows by membership.
     */
    PARCEL_CATALOG_MANAGE_ANY = 'parcel:catalog:manage-any',

    // Finance CRM

    /**
     * Keep the shared list of tax deadlines every accounting firm reads: dates, whom they apply to, their source and who
     * confirmed them. Cross-company: Iveri's staff hold it in the operator workspace.
     */
    FINANCE_CRM_DEADLINE_MANAGE_ANY = 'finance-crm:deadline:manage-any',

    // Held only in Iveri's operator workspace, never by a company: see `PLATFORM_PERMISSIONS`.

    /** List every company on Iveri and read one: its status, its people count and its owner. */
    PLATFORM_TENANT_READ = 'platform:tenant:read',

    /** Add a company with its owner's invitation, and suspend or reactivate one. */
    PLATFORM_TENANT_MANAGE = 'platform:tenant:manage',

    /** Read every company's product licences. */
    PLATFORM_LICENCE_READ = 'platform:licence:read',

    /** Give a company a licence for a product, change its seats or dates, and cancel it. */
    PLATFORM_LICENCE_MANAGE = 'platform:licence:manage',

    /**
     * Ask whether a company's licence for one product is live. Held by the products' own service credentials, so a
     * product can refuse a company whose licence has ended without reading anything else about it.
     */
    PLATFORM_LICENCE_CHECK = 'platform:licence:check',

    /**
     * Read one product's view across every company: who uses it, how much, and the records support needs to answer a
     * question. Never pay, identity numbers, health records or messages. Each product's backoffice routes need it.
     */
    PLATFORM_BACKOFFICE_READ = 'platform:backoffice:read',
}

/**
 * The permissions that act across companies. They are granted only inside Iveri's own operator workspace, which each
 * service knows as `PLATFORM_TENANT_ID`, and a service honours one only from that workspace: identity refuses them on
 * any other workspace's role or key, and a route that uses one also checks where the token came from.
 *
 * Two shapes: `platform:*`, the operator console's own, and a service's `*-any`, where a request names the company it
 * acts for in an explicit `tenantId` (option D of `iveri-infra/docs/cross-tenant-service-credential-decision.md`).
 */
export const PLATFORM_PERMISSIONS: readonly UserPermission[] = Object.freeze([
    UserPermission.PLATFORM_TENANT_READ,
    UserPermission.PLATFORM_TENANT_MANAGE,
    UserPermission.PLATFORM_LICENCE_READ,
    UserPermission.PLATFORM_LICENCE_MANAGE,
    UserPermission.PLATFORM_LICENCE_CHECK,
    UserPermission.PLATFORM_BACKOFFICE_READ,
    UserPermission.PARCEL_CATALOG_MANAGE_ANY,
    UserPermission.FINANCE_CRM_DEADLINE_MANAGE_ANY,
    UserPermission.BILLING_USAGE_RECORD_ANY,
    UserPermission.BILLING_USAGE_READ_ANY,
    UserPermission.NOTIFICATION_SEND_ANY,
    UserPermission.CHAT_EMBED_MANAGE_ANY,
    UserPermission.PROFILE_READ_ANY,
    UserPermission.PROFILE_DIRECTORY_READ_ANY,
    UserPermission.USER_EMAIL_READ_ANY,
    UserPermission.USER_TWO_FACTOR_RESET_ANY,
    UserPermission.REALTIME_SUBSCRIPTION_GRANT_ISSUE_ANY,
    UserPermission.REALTIME_EVENT_PUBLISH_ANY,
    UserPermission.MOBILITY_WORKER_READ_ANY,
    UserPermission.MOBILITY_WORKER_RATING_SUBMIT_ANY,
    UserPermission.MOBILITY_DISPATCH_READ_ANY,
    UserPermission.MOBILITY_DISPATCH_CREATE_ANY,
    UserPermission.MOBILITY_DISPATCH_OPERATE_ANY,
    UserPermission.CONDUIT_DISPATCH_SEND_ANY,
    UserPermission.CONDUIT_DISPATCH_READ_ANY,
    UserPermission.CONDUIT_DISPATCH_OPERATE_ANY,
    UserPermission.CONDUIT_FILE_FETCH_ANY,
    UserPermission.UNIBOX_REALTIME_PUBLISH_ANY,
    UserPermission.UNIBOX_AI_RUN_ANY,
    UserPermission.DELIVERY_JOB_READ_ANY,
    UserPermission.DELIVERY_JOB_CREATE_ANY,
    UserPermission.DELIVERY_JOB_OPERATE_ANY,
    UserPermission.MESSAGING_MESSAGE_SEND_ANY,
    UserPermission.MESSAGING_MESSAGE_READ_ANY,
    UserPermission.MESSAGING_MESSAGE_INSPECT_ANY,
    UserPermission.MESSAGING_OTP_SEND_ANY,
    UserPermission.MESSAGING_CREDIT_READ_ANY,
    UserPermission.MESSAGING_CREDIT_MANAGE_ANY,
    UserPermission.MESSAGING_SENDER_NAME_READ_ANY,
    UserPermission.MESSAGING_SENDER_NAME_REVIEW_ANY,
    UserPermission.MESSAGING_SUPPRESSION_MANAGE_ANY,
    UserPermission.MESSAGING_ROUTE_MANAGE_ANY,
    UserPermission.MESSAGING_COMPANY_SUSPEND_ANY,
    UserPermission.SMS_PACKAGE_MANAGE_ANY,
    UserPermission.SMS_PURCHASE_CONFIRM_ANY,
    UserPermission.CREATOR_REVIEW_MANAGE_ANY,
]);

/** Whether a permission acts across companies, and so may only be held in Iveri's operator workspace. */
export function isPlatformPermission(permission: string): boolean {
    return (PLATFORM_PERMISSIONS as readonly string[]).includes(permission);
}

/**
 * Every permission a company can hold, for seeding the owner role and validating custom-role input.
 *
 * It leaves out `PLATFORM_PERMISSIONS`. `OWNER` is derived from this list, so a cross-company permission in it would be
 * handed to the owner of every company that signs up.
 *
 * Frozen because it is shared mutable state in a browser bundle otherwise: one caller sorting
 * it in place reorders it for everyone.
 */
export const ALL_USER_PERMISSIONS: readonly UserPermission[] = Object.freeze(
    Object.values(UserPermission).filter((permission) => !isPlatformPermission(permission)),
);
