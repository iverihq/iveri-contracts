# @iveri/contracts

The wire contract every Iveri service and frontend compiles against: shared types and plain
enums, and nothing else.

Release `0.39.0` is **ESM-only**: one build, `"type": "module"`, and an `exports` map whose every
entry offers exactly `types` and `default`. The CommonJS build and the `typesVersions` block are
gone, so a consumer resolves the subpaths under `moduleResolution` `nodenext` or `bundler` — and
under Node 26 a CommonJS consumer still loads it, through `require`. See `CHANGELOG.md`.

Release `0.124.0` adds `@iveri/contracts/commerce` with `CommerceRefusal`: the shop's refusals a person can act on,
sent as `details.reason` so the merchant panel, the shop's website and its app say them in the reader's language.
`saved-full` keeps the value `commerce-api` already sent. The shopfront passes on only the six a shopper meets
(`out-of-stock`, `not-for-sale`, `mixed-currency`, `not-awaiting-payment`, `not-cancellable`, `saved-full`), never a
detail beside them.

Release `0.117.0` adds `RealtimeResourceType.CLINIC_LOCATION` (`clinic.location`) and
`RealtimeEventType.CLINIC_LOCATION_UPDATED`: one clinic branch's room, which reception's calendar
follows so a visit booked, moved or settled at the desk next to it shows at once. The event names the
branch and nothing else. A gateway on an older release refuses the event, so `iveri-realtime` takes
this release before `clinic-api` publishes it.

Release `0.111.0` adds a gym trainer's time off to `@iveri/contracts/gym`: `GymTrainerTimeOff`, the sessions
the trainer still holds inside it (`GymTrainerTimeOffSession`), `CreateGymTrainerTimeOffRequest` and
`ListGymTrainerTimeOffQuery`. Additions only.

Release `0.106.0` adds `RealtimeResourceType.GYM_PERSON` (`gym.person`) and
`RealtimeEventType.GYM_PERSON_UPDATED`: a gym member's or trainer's own room, keyed by their
identity user id, so their apps learn at once that a conversation with the person they train with
opened. A gateway on an older release refuses the event, so `iveri-realtime` takes this release
before `gym-api` publishes it.

Release `0.21.0` adds the shared realtime contract under `@iveri/contracts/realtime`: closed
resource and event vocabularies, identifier-only publish messages, and short-lived subscription
grants bound to one tenant, person and resource. It also separates permission to issue a grant
from permission to publish an event, because authorizing a read and announcing a write are
different powers.

Release `0.20.0` adds the notification contract under `@iveri/contracts/notification` —
`NotificationChannel`, `NotificationDeliveryStatus`, `NotificationTemplate`, `Notification` with
its per-channel `NotificationDelivery` list, `InAppNotification` and the submit body — plus six
`notification:*` permissions. Two absences are decisions and each carries a spec: there is no
`push` channel, because a channel a caller can name and nothing can deliver reads as a successful
submit and reaches nobody; and no `delivered` status, because a relay accepting a message is not
evidence a person received it and nothing subscribes to a bounce. Status lives on the delivery
rather than the notification — one that emailed successfully and dead-lettered in the inbox has
two true answers and no single one.

Release `0.19.0` adds `MessageVariableInput` — a declaration as a client sends it, where the
optional halves may be absent. A separate type rather than `MessageVariable` with everything
optional, because omitting a field on the way in and receiving `null` on the way out are
different statements.

Release `0.18.0` adds the localization contract under `@iveri/contracts/localization` —
`Locale`, `Namespace`, `Message` with its declared `MessageVariable` list, `Translation`,
`Release`, the build-time `TranslationBundle` and the runtime render shapes — plus five
`localization:*` permissions. Two consumers exist from day one and they read it differently: a
frontend pulls a bundle at build time and compiles it in, a backend renders a message at runtime
for a locale that belongs to the recipient rather than the caller.

Release `0.17.0` adds `realtime.unsubscribe`. Subscribing is additive and capped per socket, so
without it a long-lived inbox that pages through conversations reaches the cap and then silently
stops receiving anything.

Release `0.16.0` adds the Unibox realtime contract under `@iveri/contracts/unibox` —
`RealtimeConversationEvent`, the publish body, the socket message shapes and the event-name
constants — plus the `unibox:realtime:publish` permission. It is shared by three repos at once
(`unibox-api` publishes, `unibox-realtime` fans out, `unibox-web` subscribes), which is exactly
the case a hand-copied interface drifts on.

```bash
pnpm add @iveri/contracts
```

```ts
// Cross-service primitives. Enums are values; everything else is a type, imported as one.
import { ErrorCode, UserPermission } from '@iveri/contracts';
import type { CursorPage, Maybe, Paginated, UUID } from '@iveri/contracts';

// One service's wire surface.
import type { CaptureSummary, Endpoint } from '@iveri/contracts/conduit';
import type { AuthSession, Principal } from '@iveri/contracts/identity';
import type { Conversation, Message } from '@iveri/contracts/unibox';
import type { Namespace, TranslationBundle } from '@iveri/contracts/localization';
import type { Notification, NotificationChannel } from '@iveri/contracts/notification';
import type { RealtimeSubscription, RealtimeResourceUpdatedMessage } from '@iveri/contracts/realtime';
```

Nine entry points — the root and one per service — and no others — never `@iveri/contracts/dist/...`.

The per-service surfaces are **not** re-exported from the root, deliberately. Conduit owns a
`Provider`, a `Connection` and an `Endpoint`; Unibox owns a `Channel` and a `Contact` and would
have wanted two of those names for entirely different things. Keeping each service behind its own
entry point means that collision never has to be resolved by renaming a type in a shipped API —
and it stopped being hypothetical the moment `unibox` was added.

## Zero runtime dependencies — the rule that defines this package

This package ends up inside browser bundles, so it declares **no** `dependencies`,
`peerDependencies` or `optionalDependencies`, and its compiled output imports nothing outside
itself. Nothing from `@nestjs/*`, `typeorm`, `class-validator`, or `node:*` may ever appear
here — not even as a type-only import.

That is why it is a separate package from `@iveri/nest-sdk` rather than a folder inside it.
It is enforced by `scripts/verify-zero-runtime-deps.mjs`, which runs as part of `build`: CI
fails on the PR that adds a dependency, not on a frontend build weeks later.

Anything needing a dependency belongs in `@iveri/nest-sdk` (backend) or `@iveri/react-kit`
(frontend).

## What is here

### `type/`

| Type                               | Use                                                                                           |
| ---------------------------------- | --------------------------------------------------------------------------------------------- |
| `Nil`, `Maybe<T>`, `Nullable<T>`   | absent values. `Nullable` for anything crossing the wire — `JSON.stringify` drops `undefined` |
| `UUID`                             | template-literal shape hint; validation stays at the edge with `@IsUUID()`                    |
| `Paginated<T>`                     | offset paging, where the client needs a total or arbitrary page jumps                         |
| `CursorPage<T>`                    | cursor paging — the default for lists that grow while being read                              |
| `IsoDateTime`                      | a timestamp as it appears on the wire. JSON has no date type — this is a `string`             |
| `ApiErrorResponse`, `ApiErrorBody` | the error envelope. **Only errors are enveloped**; a success is the bare payload              |

### `enum/`

`ErrorCode` — the stable, machine-readable error classification carried in every error
response. Clients branch on `code`; `message` is for humans and may change at any time.

`UserPermission` + `ALL_USER_PERMISSIONS` — **one catalogue of permissions for the whole
platform**, not one per service. `iveri-identity-api` stores members on role rows, resolves
them into access tokens and validates custom-role input against `ALL_USER_PERMISSIONS`; every
other service reads them back out of the token to authorize a request; the frontend's
`<RequirePermission>` branches on the same values. A service defining its own enum locally
would find its permissions unassignable, because identity would reject them as unknown.

Values are `<resource>:<action>`, or `<service>:<resource>:<action>` where a resource name
would otherwise collide — identity's members are unprefixed because they predate the shared
catalogue and are already embedded in issued tokens and stored role rows.

### `api/identity/` → `@iveri/contracts/identity`

`iveri-identity-api`'s authentication surface: `SignupBody`, `LoginBody`, `RefreshTokenBody`,
`AcceptInvitationBody`, `AuthTokens`, `ServiceToken`, `Principal`, `AuthSession`, plus
`TenantStatus`, `MembershipStatus` and `PrincipalType`.

It also holds **`AccessTokenPayload`** — the claims inside the JWT itself, rather than a request
or response body. It belongs here for a stronger reason than the rest: identity is the only
service that _issues_ a token and every other service _verifies_ one, so both sides must agree
claim for claim. `conduit-api` kept a hand-copied duplicate until the `pt` claim had to be added
to both at once — the drift a copy invites, arriving exactly when it is most expensive.

Auth only. Identity also exposes tenant, user, membership, role and API-key routes; those have
one consumer each and stay in the service until a second one appears.

### `api/conduit/` → `@iveri/contracts/conduit`

`conduit-api`'s full admin surface.

Inspect mode: `Endpoint`, `CaptureSummary`/`CaptureDetail`, `Provider` with its
`SignatureManifest`/`HandshakeManifest`, `Replay`, `SignatureDiagnostic`.

Gateway mode: `Destination`, `Route` with its `HeaderMatcher`/`BodyMatcher`, `Delivery` and
`DeliveryAttempt`. A route test — would this route have matched this capture? — answers a
`RouteTestResult` of `RouteCriterionResult`s, with `RouteCriterion` and `RouteCriterionMiss`
saying which criterion and why it missed; `TestRouteBody` asks it of criteria not saved yet.

Plus the request bodies for each, and the seven enums they are built from — `SignatureVerdict`,
`SignatureAlgorithm`, `SignatureEncoding`, `SignatureHeaderScheme`, `HandshakeKind`,
`MatchOperator`, `DeliveryStatus`.

Outbound: `Connector` with its `ConnectorAuthManifest`, `Connection`, `Dispatch` and
`DispatchAttempt`, `ConnectionVerification`, and the consent flow — `StartConnectBody`,
`ConnectStart`, `ConnectAttempt` and `ConnectAttemptStatus`. Two of the five OAuth shapes a
connector can use are a person's: `oauth2-authorization-code`, where somebody grants access on the
provider's consent page (Slack's install, a person's own Slack), and `oauth2-jwt-bearer`, where a
service account acts as a named user (Google's domain-wide delegation). A connection may belong to
one person, and only that person or a service on their behalf can send through it.

Problems: `ConduitProblem` is one stretch of time in which a destination, a connection or an endpoint was in trouble
(`ConduitProblemKind`), and `ConduitProblemAlertMessage` is what a destination of the workspace's choice is sent when one
begins and when it ends. `id` is the same on a repeat, and `text` is a sentence a team chat's incoming webhook shows.

### `api/unibox/` → `@iveri/contracts/unibox`

`unibox-api`'s surface: `Channel` and its `ChannelIngestSecretResponse`, `Contact` with its
`ContactIdentity`, `Conversation`/`ConversationWithMessages`, `Message` with `MessageAttachment`,
`Team`, `CannedReply`, plus the request bodies and six enums — `ChannelPlatform`,
`ConversationStatus`, `MessageDirection`, `MessageAuthorType`, `MessageStatus`,
`MessageContentType`.

- **`ConversationLabel`** is a company's own word for sorting conversations (`GET /labels`, and `labels` on every
  `Conversation`). **`Message.mentionedUserIds`** and `Conversation.hasUnseenMention` are the colleagues a note is for;
  the second is the one field of a conversation that differs between readers.
- **`MessageSearchPage`** answers `GET /messages/search` (3 to 100 characters): each hit is the `Message` and the
  `MessageSearchConversation` it was said in. `GET /conversations/:id` then opens at it with `aroundMessageId`, and
  `newerCursor` with `after` reads towards the newest message.
- **`AnswerTimes`** is how long customers waited for a reply, by day and by who answered (`GET /answer-times`), its days
  cut in the company's time zone (`PUT /answer-times/time-zone`) and its seconds counted within the company's working
  hours (`UniboxWorkingHours`, `PUT /answer-times/working-hours`). What a wait is stands on `AnswerTimesFigures`.
- **`ConversationRating`** is a question for a score from 1 to 5 an agent sent and what the customer answered
  (`POST /conversations/:id/rating-requests`, `rating` on every `Conversation`); `Ratings` is the report (`GET /ratings`).
- **`ConversationCustomer`** is everywhere else the person in a thread writes from. Contacts are joined, never merged
  (`Contact.sameCustomer`, `SameCustomerSuggestions`).
- **`UniboxRefusal` is the refusals an agent can act on**, sent as `details.reason` (`channel-inactive`,
  `status-not-allowed` with `currentStatus` and `requestedStatus`, `snooze-in-past`, `shortcut-taken`,
  `team-name-taken`, `channel-key-taken`, `send-rate-limited` and `rate-limited` with `retryAfterSeconds`,
  `dispatch-refused`, `dispatch-unavailable`). `unibox-web` says each in its reader's language and shows the API's
  English for a reason it does not know.

### `api/unibox-ai/` → `@iveri/contracts/unibox-ai`

The authenticated agent-runtime boundary: bounded conversation context, the handoff-aware agent
run request, its acceptance statuses and response, and safe tenant MCP server metadata and
registration request bodies. Credential values are request-only and never appear in responses.

Two of those enums carry members nothing writes yet, and both are deliberate rather than
speculative. `MessageAuthorType.AI` exists before `unibox-ai` does, because it is what an agent
taking over reads to know what the customer was already told — adding it later would leave every
message written before then indistinguishable from a human's, retroactively. `ChannelPlatform.ECHO`
is a first-class member for the same reason Conduit's `local-echo` connector is: the whole pipeline
is provable without a Meta app, and a test double would put a branch in the normalizer registry
that only exists under a test runner.

### `api/localization/` → `@iveri/contracts/localization`

`iveri-localization-api`'s surface, and the clearest case yet for a shared entry point: the two
halves are consumed by different kinds of client and must not drift. `TranslationBundle` is what a
frontend build pulls and commits; `RenderBody`/`RenderedMessage` is what a backend posts when it
needs a string in the _recipient's_ language. `Locale`, `Namespace`, `Message` with its
`MessageVariable` declarations, `Translation`, `Release` and `ReleaseDiff` carry the authoring
surface the translator panel is written against, with `TranslationStatus` and `VariableType`.
`TranslationMemory` (what other messages already say for the same source text) and
`TranslationConsistencyPage` (source texts translated more than one way in a locale) are the
translator aids, with `TranslationMatchKind`; `GlossaryTerm` (a source word or phrase with its
preferred translation per locale, or kept as it is) is the third, and a consistency group names the
glossary term its source text is.

`Locale` is a row rather than an enum on purpose — see the type's own note. Nothing in the
platform branches on _which_ language a string is in, so encoding the set in a type would make
adding one a release of this package and a redeploy of every consumer, for a value no code reads.

### `api/notification/` → `@iveri/contracts/notification`

`iveri-notification-api`'s surface: `NotificationTemplate` and its upsert body, `Notification`
with its per-channel `NotificationDelivery` list, `SubmitNotificationBody`, `InAppNotification`,
and the `NotificationChannel` and `NotificationDeliveryStatus` enums.

Three shapes here are decisions rather than descriptions, and each is pinned by a spec:

- **Status lives on the delivery, not the notification.** One that emailed successfully and
  dead-lettered in the inbox has two true answers, and a rolled-up field would have to pick one —
  hiding a dead letter behind a success, or failing a notification that mostly worked.
- **No `push` channel**, because there is no device registry, no per-platform credentials and no
  token rotation behind one. A channel a caller can name and nothing can deliver looks like a
  successful submit and reaches nobody.
- **No `delivered` status**, because a relay accepting a message is not evidence a person received
  it and nothing subscribes to a bounce yet. `SENT` is the strongest honest statement.

A template holds message **keys**, never text — the wording lives in `iveri-localization-api`, so
there is one place with ICU validation, a review gate and Georgian, rather than two.

### `api/taxi/` → `@iveri/contracts/taxi`

What a company running a taxi service reads in its own panel: `TaxiRideStatus`, the live board (`TaxiBoard`,
`TaxiBoardRide`), each driver's work since a moment (`TaxiDriverActivityList`), its passengers
(`TaxiPassengersPage`), its fare settings (`TaxiFareSettings`, `UpdateTaxiFareSettingsRequest`) and its daily totals
(`TaxiDailyReport`). The passenger's and driver's own ride shapes stay in `taxi-api` until a second consumer needs them.

- **A fare is a quote and stays one.** The distance is a straight line, so every figure is a floor, and the daily
  report sums quoted fares of completed rides, never earnings: nothing settles a fare yet.
- **A day's totals are the rides requested on it**, so `completed` can never exceed `requested`, and the panel names the
  time zone the days were cut in.
- **A driver reports something found in the car** (`TaxiFoundItem`), its passenger answers whether it is theirs
  (`TaxiFoundItemAnswer`), and the company says where to collect it and closes it (`TaxiFoundItemStatus`).
- **A company's notices to its drivers** are `TaxiDriverNotice`, read by a driver as `TaxiOwnDriverNotice` and by the
  company, with who read each, as `TaxiCompanyDriverNotice`.
- **`TaxiRefusal` is the refusals a passenger or driver can act on**, sent as `details.reason` (`quote-expired`,
  `not-cancellable`, `ride-moved-on`, `not-assigned-driver`, `schedule-window` with `minLeadMinutes` and `maxDays`,
  `places-full` with `limit`, `place-name-taken`). A client says each in its reader's language and shows the API's
  English for a reason it does not know.

### `api/delivery/` → `@iveri/contracts/delivery`

What a company running a delivery service reads in its own panel, shaped like Taxi's: `DeliveryJobStatus`, the live
board (`DeliveryBoard`, `DeliveryBoardJob`), each courier's work since a moment (`DeliveryCourierActivityList`), its
senders (`DeliverySendersPage`), its fee settings (`DeliveryFeeSettings`, `UpdateDeliveryFeeSettingsRequest`) and its
daily totals (`DeliveryDailyReport`).

- **A job the company asked for itself has no sender** (`senderUserId: null`), as a shop shipping its own orders does;
  it is on the board and in the totals, and in nobody's row of the senders list.
- **`DeliveryRefusal` is the refusals a sender or courier can act on**, sent as `details.reason` (`quote-expired`,
  `not-cancellable`, `job-moved-on`, `not-assigned-courier`, and for a proof photo `photo-too-large` with
  `maxMegabytes`, `photo-format`, `photo-unreadable`, `photo-limit` with `limit`, `photo-retry`).
- **A sender's opinion of a courier is the sender's alone** (`DeliveryCourierMark`): the company's courier report counts them
  and answers null for one or two.
- **`DeliveryDetailsCorrection` says what the sender corrected and when**, beside the words themselves, because the courier may
  have read the old ones.
- **Proof is a yes or no and the recipient's name.** The photograph is private evidence and is never in these shapes.
- **`expired` folds quote-expired into no courier found, and `failed` stays apart**, because a refused request is a
  fault on Iveri's side rather than the company's.

### `api/finance-crm/` → `@iveri/contracts/finance-crm`

What an accounting firm's staff read and send in `finance-crm-web`: clients and who looks after them
(`FinanceCrmClient`, `FinanceCrmClientPeople`), deadlines and which of them a client has (`FinanceCrmDutyRule`,
`FinanceCrmClientDuty`), jobs (`FinanceCrmJob`), and the three boards (`FinanceCrmToday`, `FinanceCrmMonth`,
`FinanceCrmTeam`).

- **A deadline is data for an accountant to confirm.** `FinanceCrmDutyRule.confirmedOn` is null until somebody has, and
  a job says so in `isDateUnconfirmed`.
- **Late and waiting are never states.** Both are worked out when a job is read.
- **Filed is a person's statement.** A job says who marked it filed and when, never that the tax office took it.
- **A stand-in covers an absent accountant's clients and never becomes their accountant** (`FinanceCrmStandIn`). Answers name
  both: `accountantUserId` stays, `standIn` says who covers now and through which day.
- **`FinanceCrmRefusal` is the refusals staff can act on**, sent as `details.reason`.
- `FINANCE_CRM_LIMITS` holds the sizes both sides check.
- **Keeping times are the firm's settings, never a statement of the law** (`keepYears`, `FinanceCrmKeptClient.keptUntil`).
  A deleted client leaves a `FinanceCrmDeletion`: when, why and how much, without its name.
- **Iveri's staff read counts and settings** (`FinanceCrmBackofficeFirm`, `FinanceCrmStuckNotice`), never a client's name,
  number or paper. The screens of `finance-crm-backoffice-web` are the `FinanceCrmBackoffice…View` shapes.

### Why the wire shapes moved here

`conduit-admin-web` hand-transcribed all of it, carefully and with comments. It still drifted:
`TenantStatus` was written `'active' | 'suspended' | 'cancelled'` where identity sends
`'ACTIVE' | 'SUSPENDED' | 'PENDING_DELETION'` — wrong casing, and a member that has never
existed — and `bodySha256` was missing from two shapes. Nothing caught any of it, because a
hand-written mirror is checked by nobody.

Both sides now compile against these types: each service's response DTO `implements` the
interface it fulfils, so a field renamed in `conduit-api` fails `tsc` in `conduit-api` rather
than surfacing as `undefined` in a panel weeks later.

## What is deliberately **not** here yet

`event/` — the domain event envelope and topic map. No service publishes one yet; it lands with
Conduit's outbox.

## Adding to the contract

- A new `ErrorCode` or `UserPermission` member is a **minor** version. Changing what an
  existing member means, or removing one, is **major** — clients branch on these, and a
  removed permission silently downgrades every live session whose token still carries it.
- Version `0.9.0` adds the first Commerce permissions: `commerce:catalog:read` and
  `commerce:catalog:manage`.
- Version `0.10.0` adds the Unibox AI agent-run entry point and `unibox:ai:run` permission.
- Version `0.11.0` adds safe MCP server metadata, registration request bodies, and the
  `unibox:mcp:read` / `unibox:mcp:manage` permissions.
- Version `0.12.0` adds the billing plan, subscription, usage and payment permissions.
- Version `0.13.0` adds the billing invoice read and manage permissions.
- Version `0.14.0` adds messaging message, OTP and credit permissions.
- Version `0.15.0` adds optional per-key FIFO ordering to outbound dispatches.
- Version `0.18.0` adds the localization entry point and the `localization:read`,
  `localization:message:manage`, `localization:translate`, `localization:publish` and
  `localization:render` permissions.
- Version `0.100.0` adds `notification:send-any`, the password-reset bodies and Conduit's usage metrics.
- Version `0.101.0` adds `UsageHistory`, a company's closed months of a product by metric.
- Version `0.135.0` adds `conduit:dispatch:send-any` and `unibox:realtime:publish-any`, and an optional `tenantId` on
  `SubmitDispatchBody` and `PublishConversationEventBody`, so Unibox sends replies and inbox hints for the company a
  request names.
- Version `0.136.0` adds `Principal.emailVerifiedAt` (required, null until the address is confirmed) and the email
  confirmation bodies `RegisterShopperBody`, `RequestEmailConfirmationBody` and `ConfirmEmailBody` under
  `@iveri/contracts/identity`.
- Version `0.137.0` adds a gym plan's free guest visits: `GymPlan.guestVisitsPerMonth`, the membership's guest
  counters, `GymGuestVisit`, `RecordGymGuestVisitRequest`, and the `GymRefusal` members `guest-passes-used` and
  `guest-pass-not-current`.
- Version `0.138.0` adds `profile:directory:read` and `profile:directory:read-any` with `ProfileDirectoryPage` under
  `@iveri/contracts/identity` (the names of a company's members who hold a permission), and `UniboxAgent` /
  `UniboxAgents` under `@iveri/contracts/unibox`, so the inbox picks agents by name.
- The next minor after `0.226.0` adds the dealer's public site to `@iveri/contracts/dealer-crm`: the site and listings,
  the `PublicDealer…` shapes visitors read, enquiries as leads, test drives, a deal's papers and the client's own account
  (`DealerMy…`), with the permissions `dealer-crm:listing:publish`, `dealer-crm:lead:read` and `dealer-crm:lead:manage`.
  `DealerCarRow` and `DealerCar` gain `isPublished`, `DealerCarPhoto` gains `publicPosition`, and `DealerTodayItem` gains
  `leadId`, `leadName` and `startsAt`, so a fixture that builds one needs them.
- The next minor after `0.226.0` adds to `@iveri/contracts/social` sharing a post (`CreateSocialPostRequest.sharedPostId`,
  `SocialPost.isShare`, `sharedPost`, `viewerCanShare`, `SocialPreferences.allowShares`, `SocialActivityKind.POST_SHARED`)
  and where the reader left off in the Yard (`SocialYardPage`, `SocialYardNewPosts`).
- The next minor after `0.225.0` adds the dealer CRM: the product `dealer-crm` (`IveriProduct.DEALER_CRM`), the
  `dealer-crm:*` permissions, and cars, costs, clients, import requests, deals, payments, profit, the Today list, the
  spreadsheet import and the client's follow link under `@iveri/contracts/dealer-crm`, with a ready role per job
  (`DEALER_ROLE_PERMISSIONS`). Additions only.
- The next minor after `0.222.0` adds a gym's notices (`GymNotice`, `PublicGymNotice`, `GymNoticePhase`) and reports of
  broken equipment (`GymFault`, `GymFaultsPage`, `GymMyFaultReport`, `PublicGymOutOfOrder`, `GymFaultStatus` and the
  `GymRefusal` member `too-many-fault-reports`) under `@iveri/contracts/gym`. Additions only.
- The next minor after `0.230.0` adds a gym class booked every week (`GymWeeklyBooking`, `GymWeeklyBookingWeek`,
  `GymWeeklyBookingWeekStatus`, `GymWeeklyBookingEnd`, `PublicGymSession.repeatsWeekly`, `GymMyBooking.weeklyBookingId`)
  and lockers (`GymLocker`, `GymMemberLocker` and their requests) under `@iveri/contracts/gym`.
- Version `0.139.0` adds a trainer's notes on a member: `GymTrainerNote`, `GymTrainerNotes`, `SaveGymTrainerNoteRequest`,
  `GymMyTrainerNote` and the `GymRefusal` member `not-their-trainer` under `@iveri/contracts/gym`.
- Version `0.199.0` adds Kvali under `@iveri/contracts/parcel`: the catalogue, household, person, order, parcel, ledger, report, customs, attachment and import shapes, the version-1 import file (`ParcelImportFileV1`, `PARCEL_IMPORT_FORMAT`, `PARCEL_IMPORT_VERSION`), `ParcelRefusal`, `PARCEL_LIMITS` and the website, phone app and backoffice BFF view shapes; `parcel:catalog:manage-any` (a platform permission); and Conduit's `conduit:connection:fetch` with `FetchConnectionRequest` and `FetchConnectionResponse`.
- Version `0.198.0` adds `userId` (the person's identity user id) to `SocialStaffMemberDetail`, so a staff panel can act on a member through identity.
- Version `0.197.0` adds resetting somebody else's two-factor to `@iveri/contracts/identity`: the permissions `user:two-factor:reset` and `user:two-factor:reset-any` (a platform permission), `ResetMemberTwoFactorBody`, `ResetTenantMemberTwoFactorBody`, `TwoFactorReset`, and the refusals `two-factor-reset-self`, `two-factor-reset-exceeds-caller` and `two-factor-reset-operator-workspace`.
- Version `0.196.0` adds two-factor sign-in to `@iveri/contracts/identity`: `LoginResult` (session, challenge or enrollment), the challenge, settings and recovery-code shapes, new `IdentityRefusal` reasons, and `amr`/`sid` on `AccessTokenPayload`. `POST /auth/login`, `/auth/register` and `/auth/accept-invitation` now answer `LoginResult`.
- Version `0.195.0` adds `IdentityRefusal` members `credentials-incorrect`, `workspace-inactive` and `account-inactive` for sign-in refusals (the last two only after the password was checked).
- Version `0.194.0` adds an optional `returnUrl` to `PlaceRestaurantOrderRequest` and a `PayRestaurantOrderRequest` (`returnUrl?`), so a diner's order names where the payment page returns.
- Version `0.193.0` adds the gym staff panel BFF view shapes (overview and door) under `@iveri/contracts/gym`.
- Version `0.192.0` adds the gym backoffice BFF view shapes (`GymBackofficeCompaniesView`, `GymBackofficeCompanyView`, `GymBackofficeCompanyRow`, `GymBackofficeCompanyPart`, `GymBackofficeViewGap`) under `@iveri/contracts/gym`.
- Version `0.191.0` adds the restaurant company panel and backoffice BFF view shapes under `@iveri/contracts/restaurant`.
- Version `0.190.0` adds the delivery website BFF courier offers view shapes (`DeliveryWebCourierOffersView`, `DeliveryWebCourierOffer`, `DeliveryWebOfferPickup`, `DeliveryWebViewPart`, `DeliveryWebViewGap`) under `@iveri/contracts/delivery`.
- Version `0.189.0` adds the delivery company panel and backoffice BFF view shapes (`DeliveryTenantAdmin…`, `DeliveryBackoffice…`) under `@iveri/contracts/delivery`, and the restaurant phone app BFF view shapes (`RestaurantAppHomeView`, `RestaurantAppAccountView`, `RESTAURANT_APP_RECENT_ORDER_COUNT`, `RestaurantAppOrderView`, `RestaurantAppViewPart`, `RestaurantAppViewGap`) under `@iveri/contracts/restaurant`.
- Version `0.188.0` adds the delivery courier app BFF view shapes (`DeliveryAppCourierView`, `DeliveryAppCourierOffersView`, `DeliveryAppCourierOffer`, `DeliveryAppOfferPickup`, `DeliveryAppJob`, `DeliveryAppJobsPage`, `DeliveryAppViewPart`, `DeliveryAppViewGap`) under `@iveri/contracts/delivery`.
- Version `0.187.0` adds the restaurant website BFF view shapes (`RestaurantWebAccountView`, `RestaurantWebTableView`) under `@iveri/contracts/restaurant`.
- Version `0.186.0` adds the taxi website BFF view shapes (`TaxiWebDriverOffersView`, `TaxiWebDriverOffer`, `TaxiWebOfferPickup`, `TaxiWebViewPart`, `TaxiWebViewGap`) under `@iveri/contracts/taxi`.
- Version `0.185.0` adds the taxi company panel and backoffice BFF view shapes (`TaxiTenantAdmin…` and `TaxiBackoffice…` views, parts and gaps) under `@iveri/contracts/taxi`.
- Version `0.184.0` adds the taxi phone app BFF view shapes (`TaxiAppPassengerView`, `TaxiAppDriverView`, `TaxiAppDriverOffersView` and the parts they carry as `TaxiApp…`, `TaxiAppViewPart`, `TaxiAppViewGap`) under `@iveri/contracts/taxi`.
- Version `0.183.0` adds who reacted to a Baasi message (`ChatReactor`, `ChatReactionPeople`, `ChatMessageReactors`) and starred messages (optional `ChatMessage.isStarred`, `ChatStarredMessage`, `ChatStarredMessagePage`, `ChatStarredMessagesQuery`) under `@iveri/contracts/chat`.
- Version `0.182.0` adds the clinic BFF view shapes under `@iveri/contracts/clinic`: the phone app's (`ClinicAppCatalogueView`, `ClinicAppAccountView`, `ClinicAppNextSession`, `ClinicAppViewPart`, `ClinicAppViewGap`), the website's (`ClinicWebAccountView`, `ClinicWebWalletView`), the staff panel's (`ClinicTenantAdminOverviewView`, `ClinicTenantAdminCalendarView`, `ClinicTenantAdminViewPart`, `ClinicTenantAdminViewGap`) and the backoffice's (`ClinicBackoffice…`).
- The next minor after `0.235.0` adds the optional `OpenEmbeddedChatRequest.removedLoseHistory` to
  `@iveri/contracts/chat`, for a product whose people must not read a conversation once they are taken out of it, and
  `EmbeddedChatAttachment` with its query, for a product's server reading what was sent in a conversation it opened.
- The next minor after `0.249.0` adds a car taken in part payment (`CreateDealerTradeInRequest`), the car a visitor offers with an
  enquiry (`DealerOfferedCar`) and three reports (`DealerLotReport`, `DealerSoldReport`, `DealerEstimateReport`) to
  `@iveri/contracts/dealer-crm`. No new permission. The fields that answers gain are in the CHANGELOG.
- The next minor after `0.241.0` adds a dealer's containers with their cars and shared bills (`DealerShipment…`), one list of
  dates over cars and containers (`DealerDeadlineList`), and the yard's jobs with their parts (`DealerWork…`) to
  `@iveri/contracts/dealer-crm`. No new permission. A client's own page gains the ship and the jobs marked for them. The
  fields that answers gain are in the CHANGELOG.
- The next minor after `0.241.0` adds, to `@iveri/contracts/restaurant`, questions about a table for a large party
  (`RestaurantLargePartyRequest`, `largePartyRequestsEnabled`, `largePartyTimes`), collecting an order (`arrivedAt`,
  `arrivalNote`, `expectedAt`, `firstExpectedAt`) and `isLeftOut` on a dish chosen ahead. The new fields are required, so a
  fixture that builds one of those types needs them.
- The next minor after `0.258.0` adds to `@iveri/contracts/chat` passing somebody's contact on (`ChatMessageKind.CONTACT`,
  `ChatSharedContact`, the optional `ChatMessage.contact` and `SendChatMessageRequest.contactUserId`), whether a voice note was
  listened to (`ChatVoiceState`, the optional `ChatMessage.voice`), the groups two people share (`ChatCommonGroup`,
  `ChatCommonGroupList`, `CHAT_COMMON_GROUP_LIMIT`), and the optional `ChatPersonCard.bio`.
- The next minor after `0.240.0` adds events in a Baasi group and a status line to `@iveri/contracts/chat`:
  `ChatMessageKind.EVENT`, `ChatEvent` with its requests, answers and lists, `ChatEventAnswer`, `ChatEventRefusal`, the
  optional `ChatMessage.event`, `SendChatMessageRequest.event`, `ChatDataExport.events` and `eventAnswers`;
  `ChatStatusLine`, `SetChatStatusLineRequest`, `ChatStatusLineRefusal`, and the optional `statusLine` on `ChatProfile`,
  `ChatPersonCard` and `ChatParticipant`; and the `CHAT_EVENT…` and `CHAT_STATUS_LINE…` limits.
- The next minor after `0.233.0` adds a person's own folders for conversations to `@iveri/contracts/chat`: `ChatFolder`,
  `ChatFolders` and their requests, `ChatFolderRefusal`, `CHAT_FOLDER_LIMIT`, `CHAT_FOLDER_NAME_MAX_LENGTH` and
  `CHAT_FOLDER_CONVERSATION_LIMIT`, the optional `ChatConversationSummary.folderIds` and `ChatDataExport.folders`.
- The next minor after `0.239.0` adds to `@iveri/contracts/restaurant` dishes chosen ahead with a booking
  (`RestaurantReservationDishes`, `ChooseMyRestaurantReservationDishesRequest`, `SendRestaurantReservationDishesRequest`,
  `RestaurantKitchenDishesAhead`, `RESTAURANT_DISHES_AHEAD_MINUTES_BEFORE`) and a problem with an online order
  (`ReportRestaurantOrderProblemRequest`, `RestaurantOrderProblem`, `RestaurantOrderProblemPage`,
  `AnswerRestaurantOrderProblemRequest`, `RESTAURANT_PROBLEM_REPORT_HOURS`), with six refusals.
- The next minor after `0.230.0` adds to `@iveri/contracts/restaurant` waiting for a table (`MyRestaurantWaitlistEntry`,
  `JoinMyRestaurantWaitlistRequest`, `RestaurantWaitlistEntry`, `BookRestaurantWaitlistEntryRequest`,
  `PublicRestaurantReservationSlots.dayTimes`, four `waitlist-…` refusals) and menus by hour (`availableDays` on a
  category, a dish's own hours and days, `isSoldOut` and `isServedNow` on the public dish,
  `PublicRestaurantOrderTimes.notServedNowItemIds`, the `dish-not-served` refusal).
- The next minor after `0.229.0` adds a shop's break from new orders (`ShopBreak`, `ShopBreakPlan`, `SetShopBreakBody`, `SHOP_BREAK_MESSAGE_MAX_LENGTH`, the `shop-on-break` refusal, `CommerceAppShopProfile.currentBreak`) and an order sent as a gift (`OrderGift` and its limits), under `@iveri/contracts/commerce`.
- The next minor after `0.234.0` adds when a person can work to `@iveri/contracts/hr`: `HrAvailabilityKind`, `HrMyAvailability`, `HrSaveUsualAvailabilityRequest`, `HrSaveAvailabilityAnswer`, `HrRotaAvailability`, and what the rota, open shifts and swaps say of it.
- The next minor after `0.233.0` adds what a person can help with to `@iveri/contracts/hr`: `HrLanguage`, `HrLanguageLevel`, `HrMySkills`, `HrEmployeeSkills` and their limits, and `skills` and `languages` on `HrDirectoryEntry`.
- The next minor after `0.219.0` adds the shop's `SalesReport` shapes with `SalesReportGranularity` and its limits, `FEATURED_PRODUCTS_MAX`, and `CommerceAppHomeView.featured` (the merchant's own picks), under `@iveri/contracts/commerce`.
- The next minor after `0.222.0` adds to `@iveri/contracts/restaurant` moving a party to another table or joining two tables' bills (`MoveRestaurantBillRequest`, `RestaurantBill.joinedInto`, refusals `floor-changed` and `both-bills-paid`), and a booking's `occasion` (`RestaurantOccasion`) and late notice (`lateByMinutes`, `lateReportedAt`, `canReportLate`, `ReportMyRestaurantLatenessRequest`, `RESTAURANT_LATE_…`, refusal `late-notice-closed`).
- The next minor after `0.220.0` adds to `@iveri/contracts/chat` a conversation with oneself (`isSelf`) and groups whose owners and admins let people in one by one: `joinApproval`, `joinRequestCount`, `ChatJoinRequest`, `needsApproval` and `isWaiting` on `ChatInvitationPreview`, and `joinRequests` in `ChatDataExport`. `AcceptChatInvitationResponse.conversationId` is null while somebody waits to be let in.
- Version `0.181.0` adds the shop phone app BFF view shapes (`CommerceAppHomeView`, `CommerceAppProductView`, `CommerceAppShelfView` and the shopfront shapes they carry as `CommerceApp…`, `CommerceAppViewPart`, `CommerceAppViewGap`, `COMMERCE_APP_SHELF_MAX_SLUGS`) under `@iveri/contracts/commerce`, and `latestOrders` on `CommerceTenantAdminOverviewView`, now generic over the order it carries.
- Version `0.180.0` adds the Commerce staff panel BFF view shapes (`CommerceTenantAdminOverviewView`, `CommerceTenantAdminFulfillmentView`, `CommerceTenantAdminFulfillmentRow`, `CommerceTenantAdminOrderCounts`, `CommerceTenantAdminRunningLow`, `CommerceTenantAdminRunningLowItem`, `CommerceTenantAdminViewPart`, `CommerceTenantAdminViewGap`) under `@iveri/contracts/commerce`.
- Version `0.179.0` adds the Commerce backoffice BFF view shapes (`CommerceBackofficeCompaniesView`, `CommerceBackofficeCompanyView`, `CommerceBackofficeCompanyRow`, `CommerceBackofficeCompanyPart`, `CommerceBackofficeViewGap`) under `@iveri/contracts/commerce`.
- Version `0.178.0` adds the Ezo website and phone app BFF view shapes (`SocialWeb…View` and `SocialApp…View` with their parts and gaps) under `@iveri/contracts/social`, and optional socket tickets on realtime grants: `socketExpiresAt` on `IssueRealtimeSubscriptionGrantBody`, `REALTIME_TICKET_HANDSHAKE_SECONDS` and `MAX_REALTIME_TICKET_SOCKET_SECONDS` under `@iveri/contracts/realtime`. Bearer grants are unchanged.
- Version `0.177.0` adds the Ezo staff panel BFF view shape (`SocialTenantAdminOverviewView`) under `@iveri/contracts/social`.
- Version `0.176.0` adds the Ezo backoffice BFF view shapes (`SocialBackofficeCompaniesView`, `SocialBackofficeCompanyView`, `SocialBackofficeCompanyRow`, `SocialBackofficeCompanyPart`, `SocialBackofficeViewGap`) under `@iveri/contracts/social`.
- Version `0.175.0` adds the HR phone app's growth, expenses and plan BFF view shapes (`HrAppGrowthView`, `HrAppExpensesView`, `HrAppPlanView`) under `@iveri/contracts/hr`.
- Version `0.174.0` adds the Baasi backoffice BFF view shapes (`ChatBackofficePlansView`, `ChatBackofficeAppPlanView`, `ChatBackofficeAppRow`, `ChatBackofficeOfferedPlan`, `ChatBackofficeMovePlanRequest`, `ChatBackofficeViewGap`) under `@iveri/contracts/chat`.
- Version `0.173.0` adds the HR company panel BFF view shapes (`HrTenantAdminOverviewView`, `HrTenantAdminTimeOffView`) under `@iveri/contracts/hr`.
- Version `0.172.0` adds the HR backoffice BFF view shapes (`HrBackofficeCompanyRow`, `HrBackofficeCompaniesView`, `HrBackofficeCompanyView`) under `@iveri/contracts/hr`.
- Version `0.171.0` adds the BFF view shapes of the Baasi phone app (`ChatAppSessionView` under `@iveri/contracts/chat`) and the HR phone app (`HrAppHomeView`, `HrAppTeamView`, `HrTimeOffView`, `HrWaitingView` and their parts under `@iveri/contracts/hr`).
- Version `0.170.0` adds the gym app BFF view shapes (`GymAppCatalogueView`, `GymAppHomeView`, `GymAppClassesView`, `GymAppAccountView`, `GymAppTrainView`, `GYM_APP_RECENT_WORKOUTS`) under `@iveri/contracts/gym`.
- Version `0.169.0` lets one Ezo post choose who may comment.
- Version `0.168.0` adds days a gym branch is closed.
- Version `0.167.0` adds Unibox's AI agent handing a conversation to a person and a preview of what it would answer, and
  a draft kept per conversation in Baasi.
- Version `0.166.0` adds the clinic's optional no-show pause on online booking, days a restaurant branch is closed, and
  delivery's per-courier report.
- Version `0.165.0` adds Ezo's hidden words and pinned comment, gym counter sales and class rating reports, members'
  class ratings, two `GymRefusal` values, and a taxi company's reply on a resolved ride issue.
- Version `0.167.0` adds `ChatDraft` and an optional `draft` on `ChatConversation` and `UpdateMyChatSettingsRequest`.
- Version `0.164.0` adds an optional `isMarkedUnread` to `ChatConversation` and `UpdateMyChatSettingsRequest`.
- Version `0.163.0` adds `conduit:dispatch:operate-any`, `CancelDispatchBody`, `Dispatch.cancelledByUserId` and
  `cancelReason`, and `UniboxRefusal.ORIGINAL_STILL_SENDING`.
- Version `0.162.0` adds the days a clinic branch is closed (`ClinicLocationClosure`, `PublicBranch.closures`,
  `ClinicRefusal.BRANCH_CLOSED`).
- Version `0.161.0` adds the restaurant's optional no-show pause on online booking (`RestaurantProfile.bookingNoShow*`,
  `RestaurantCustomer.bookingPausedUntil`, `RestaurantRefusal.BOOKING_PAUSED`).
- Version `0.160.0` adds gym desk products and sales (`GymProduct`, `GymSale`, `RecordGymSaleRequest`,
  `GymTakingsReport.salesNetMinor`, `GymRefusal.PRODUCT_OFF_SALE`) and `UniboxNoteKind.AI_NOT_ANSWERED` with
  `UniboxAiNotAnsweredReason`.
- Version `0.159.0` adds taxi ride issues a passenger reports and the company resolves, a per-driver report and two
  `TaxiRefusal` members, and Ezo's archived posts (`SocialPost.archivedAt`) and media described again in an edit.
- Version `0.158.0` adds `deliveryUndeliveredReason` on `RestaurantOrder` and `RestaurantDinerOrder`, and
  `deliveryUndeliveredNote` on `RestaurantOrder` only.
- Version `0.157.0` adds `RestaurantDeliveryState` members `returning` and `returned`.
- Version `0.156.0` adds the delivery statuses `returning` and `returned`, `DeliveryUndeliveredReason` and the
  undelivered fields on a board job, for a courier who cannot hand a parcel over.
- Version `0.155.0` adds gym-wide challenges (`GymChallenge`, `GymMyChallenge`, standings and three `GymRefusal`
  members), polls in Baasi groups and message forwarding (`ChatMessageKind.POLL`, `ChatPoll`, forwarding shapes and
  refusals), a diner moving their own restaurant booking and a guest's history on the booking book, the clinic's public
  reply to a review and 27 `ClinicRefusal` members, and Ezo's pinned posts and comment audience.
- Version `0.154.0` lets an agent send a failed Unibox reply again: `Message.resendOfMessageId`,
  `ResendMessageResponse`, and the `UniboxRefusal` members `reply-not-failed` and `handed-over`.
- Version `0.153.0` adds `UserPermission.CONDUIT_DISPATCH_READ_ANY` (`conduit:dispatch:read-any`, a platform
  permission) and `MarkConversationReadBody` under `@iveri/contracts/unibox`.
- Version `0.152.0` adds the glossary shapes under `@iveri/contracts/localization` (`GlossaryTerm`,
  `GlossaryTermTranslation`, `GlossaryTermList`, `CreateGlossaryTermBody`, `UpdateGlossaryTermBody`,
  `TranslationConsistencyGlossary`; `TranslationConsistencyGroup.glossary` and
  `TranslationConsistencyVariant.isPreferred`), and the poll-closed activity kind with how a poll ended under
  `@iveri/contracts/social`.
- Version `0.151.0` adds `link` on `InAppNotification`, a path inside the app an inbox row opens.
- Version `0.150.0` adds polls on Ezo posts under `@iveri/contracts/social`: `SocialPoll`, `CreateSocialPollRequest`, `VoteSocialPollRequest`,
  `poll` on `SocialPost` and on creating one, `SocialCaseEvidencePoll` on a case's evidence, and the poll refusals.
- Version `0.149.0` lets a gym member choose their numbered place in a class: `placeChoice` / `placeColumns` on
  `GymRoom`, `GymSession` and `PublicGymSession`, `spotNumber` on the booking requests, `MoveGymBookingPlaceRequest`,
  `GymSessionPlaces`, `GymMyBooking.canChangePlace` and the `GymRefusal` member `place-taken`.
- Version `0.148.0` adds the `ClinicRefusal` member `beyond-booking-horizon`, for a date past how far ahead a clinic
  takes bookings.
- Version `0.146.0` adds the Unibox AI agent's daily token cap (`AiAgentSetting.dailyTokenCap`,
  `AgentRunRequest.dailyTokenCap`, the `AgentRunOutcome` members `cap-reached` and `cap-pending`, `AgentRunDailySpend`
  and `UniboxAiUsageMetric`), and a clinic's automatic deposit refund on a client's cancellation:
  `ClinicProfile.depositRefundCutoffHours` and `takesDeposits`, `PublicClinic.depositRefundCutoffHours`,
  `depositOnCancel` (`ClinicDepositOnCancel`) on both appointment shapes, `MyClinicCancellation` with
  `ClinicCancellationDeposit`, and `ClinicOnlineRefund.origin` (`ClinicOnlineRefundOrigin`).
- Version `0.145.0` adds `tenderedMinor` / `changeMinor` on `RestaurantPayment`, an optional `tenderedMinor` on
  `RecordRestaurantPaymentRequest` and `round` on `RestaurantKitchenTicket`, for printed receipts and kitchen tickets.
- Version `0.144.0` adds `unibox:ai:run-any`, `AiAgentSetting` and `UpdateAiAgentSettingBody` under
  `@iveri/contracts/unibox`, and `AgentRunOutcome`, `AgentRunResult` and optional `AgentRunRequest` fields under `/unibox-ai`.
- Version `0.143.0` adds `billing:payment:refund` (moved off `billing:payment:manage`), `ClinicOnlineRefund`,
  `ClinicOnlineRefundStatus` and `ClinicVisitPayments.onlineRefunds`, and refund members of `ClinicRefusal` and `CommerceRefusal`.
- Version `0.142.0` adds `isErased` on `ChatPersonCard`, `ChatParticipant` and `ChatMessageSender`, and
  `senderIsErased` on `ChatLastMessagePreview` and `ChatReplyPreview`, so a client can say "Deleted account".
- Version `0.141.0` adds `TranslationMemory`, `TranslationMemorySuggestion`, `TranslationUse`, the
  `TranslationConsistencyPage`/`Group`/`Variant` shapes and the `TranslationMatchKind` enum under
  `@iveri/contracts/localization`, for translation memory and the consistency report.
- Version `0.140.0` adds `DeleteOwnAccountBody` and the `IdentityRefusal` enum (`password-incorrect`,
  `not-self-registered`) under `@iveri/contracts/identity`, for deleting one's own account at `DELETE /auth/me`.
- Version `0.134.0` adds `delivery:job:create-any`, `delivery:job:read-any` and `delivery:job:operate-any`, so a shop's
  and a restaurant's operator-workspace keys ask for, confirm and follow a courier in the company a request names.
- Version `0.131.0` adds `mobility:dispatch:create-any`, `mobility:dispatch:read-any`, `mobility:dispatch:operate-any`,
  `mobility:worker:read-any` and `mobility:worker:rating:submit-any`, so taxi's and delivery's operator-workspace keys
  dispatch, observe, release and rate in the company a request names.
- Version `0.133.0` adds `GymMyProfile.bookingPausedUntil`, `GymMember.bookingPausedUntil` and
  `PublicGym.waitlistCutoffMinutes`, so a member is told before trying that no-shows have paused their booking.
- Version `0.132.0` adds `HrRefusal.WITHDRAWN` (`withdrawn`): a decision refused because the claim, letter or time off
  was taken back before anybody decided it, so a client can tell that apart from `already-decided`.
- Version `0.130.0` adds `profile:read-any`, so a product's operator-workspace key reads the public profile
  of somebody in the company a request names.
- Version `0.128.0` adds `CommerceRefusal.ORDER_MOVED_ON` (`order-moved-on`), a stale order or shipment status change.
- Version `0.127.0` adds `UniboxRefusal` and `SocialRefusal.STORAGE_UNAVAILABLE` (`storage-unavailable`).
- Version `0.123.0` adds `HrRefusal`, the HR refusals a client says in the reader's language.
- Version `0.122.0` adds `RestaurantRefusal`, the restaurant refusals a client says in the reader's language.
- Version `0.121.0` adds Conduit's route test: `RouteTestResult`, `TestRouteBody`, `RouteCriterion` and
  `RouteCriterionMiss`. (Tagged first as `v0.119.0`, which npm refused once 0.120.0 was out; 0.119.0 does not
  exist on npm.)
- Version `0.120.0` adds `chat:embed:manage-any` and an optional `tenantId` on the embed requests, so HR opens every
  company's conversations from its operator-workspace key.
- Version `0.126.0` adds `realtime:event:publish-any` and `realtime:subscription-grant:issue-any` and an optional
  `tenantId` on the realtime publish and grant requests, so the clinic announces every company's calendar changes from
  its operator-workspace key.
- Widening a type is minor; narrowing it is major.
- Under `api/`, the contract follows the service: add the field to the service's DTO and to the
  interface in the same release, and let `implements` prove they agree.
- Breaking changes get a migration note in `CHANGELOG.md`. Services upgrade deliberately.

## Build output

One ES module build in `dist/`, `"type": "module"`, `sideEffects: false`. Every entry point in
the `exports` map offers exactly two conditions:

```json
"./conduit": { "types": "./dist/api/conduit/index.d.ts", "default": "./dist/api/conduit/index.js" }
```

- **`default`, not `import`.** Metro resolves a React Native bundle with the `require` and
  `default` conditions, so an `import`-only map builds every web app and service and breaks both
  Expo apps.
- **No CommonJS build.** Node 26 loads an ES module through `require`, so a second build would only
  be a second thing to keep in step.
- **No `typesVersions`.** It existed for services compiled with `moduleResolution: node`, which
  TypeScript 6 no longer accepts. `nodenext` and `bundler` both read the `exports` map.
- **No source maps.** They would point at `src/`, which is not published; the declarations carry
  every comment an editor shows.

`pnpm build` refuses to finish unless every entry point is emitted and loads in Node both imported
and required (`scripts/verify-entry-points.mjs`), and unless nothing emitted — JavaScript **or**
declarations — refers to a module outside the package (`scripts/verify-zero-runtime-deps.mjs`).
Scanning the declarations matters: `import type` disappears from JavaScript and survives into a
`.d.ts`, where a type from a package the consumer does not have fails their build just as surely.

- The next minor after `0.241.0` adds, to `@iveri/contracts/conduit`, passing a repeated webhook on once (`RepeatFilter`,
  `RepeatKeySource`, `RepeatFilterCheck`, `Endpoint.repeatFilter`, `CaptureSummary.repeatOfCaptureId`,
  `CaptureStats.repeated`, `RouteForwardLeftOut.repeated`) and health per destination (`DestinationsHealth`,
  `DestinationHealthDetail`, `DestinationHealthState`). The four fields on existing shapes are required, so a fixture that
  builds one needs them.
- The next minor after `0.280.0` adds to `@iveri/contracts/dealer-crm` what came in and went out between two days (`DealerMovementReport`,
  `DealerMovementKind`, `DEALER_LIMITS.movementRows`) and the bills a dealer has still to pay (`DealerUnpaidBillReport`). Additions only.
- The next minor after `0.277.0` adds to `@iveri/contracts/conduit` an optional `GetCapturesQuery.receivedBefore`, so a list of captures
  can begin at a chosen moment.
- The next minor after `0.274.0` adds the creator platform: the product `creator` (`IveriProduct.CREATOR`), the `creator:*`
  permissions, and a channel, gifts with messages, goals, monthly support, the viewer's pages, the screen on the stream and the back
  office under `@iveri/contracts/creator`, with a ready role per job (`CREATOR_ROLE_PERMISSIONS`).
- The next minor after `0.260.0` adds the digital queue: the product `queue` (`IveriProduct.QUEUE`), the `queue:*` permissions,
  and places, services, desks, tickets, the desk's board, the visitor's page, the screen and statistics under
  `@iveri/contracts/queue`, with a ready role per job (`QUEUE_ROLE_PERMISSIONS`).
- The next minor after `0.271.0` adds to `@iveri/contracts/sms` audiences that follow rules (`SmsAudience`) and `audienceIds` on a
  campaign.
- The next minor after `0.256.0` adds to `@iveri/contracts/sms` sign-up forms with places (`SmsForm`, `SmsPublicForm`), counted links and
  follow-ups of a campaign, automatic messages (`SmsAutomation`), statistics (`SmsStatistics`), ready texts, a company's own registration
  and requests for a call; to `@iveri/contracts/messaging` the figures by day (`MessagingStatistics`), and `findCostlyCharacters` and
  `writeGeorgianInLatin` beside `measureMessagingText`.
- The next minor after `0.243.0` adds Tsnoba, SMS for companies: the product `sms` (`IveriProduct.SMS`), the shapes of
  `iveri-messaging-api` under `@iveri/contracts/messaging` (messages, batches, credits, sender names, the stop list, codes,
  routes, the feed of events, `measureMessagingText` and `normalizeGeorgianMobile`), the product's own under
  `@iveri/contracts/sms` (contacts, consent, imports, campaigns, packages, purchases, the public API, webhooks) with a
  ready role per job (`SMS_ROLE_PERMISSIONS`), and the `sms:*` and new `messaging:*` permissions.
  `messaging:credit:manage` is gone; see the CHANGELOG.
- The next minor after `0.244.0` adds `MessagingFailure` (now the type of every `failureCode`), and moves looking for a
  number or a name out of the address: `POST /messages/search` and `POST /contacts/search` take it in the body
  (`SearchMessagingMessagesRequest`, `SearchSmsContactsRequest`). Nothing used the removed query fields yet.
- The next minor after `0.245.0` completes Tsnoba's shapes for its server: `referencePrefix` and `isTest` when listing messages,
  a company's standing, which numbers can be reached, a send's answer per person, the log of exports, and new refusals.
- The next minor after `0.257.0` adds two features to `@iveri/contracts/hr`: interviews whose time the applicant chooses
  (`HrInterview`, `HrMyInterview`, `HrApplicantInterview`, `HrInterviewClash`, `HrInterviewsWaiting` and their requests) and time on
  projects (`HrProject`, `HrMyProjectWeek`, `HrProjectTimeReport` and their requests).
- The next minor after `0.246.0` adds two features to `@iveri/contracts/hr`: papers HR asks somebody for (`HrDocumentRequest`,
  `HrMyDocumentRequest`, `HrDocumentRequestStatus`) and something wrong at the workplace (`HrWorkplaceProblem`,
  `HrMyWorkplaceProblems`, `HrWorkplaceProblemKind`, `HrWorkplaceProblemStatus`), with their refusals, and
  `HrWaitingView.documentRequests`, which a BFF building that view must fill.
- The next minor after `0.246.0` adds, to `@iveri/contracts/unibox`, a reply sent at a chosen time (`ScheduledReply`,
  `CreateScheduledReplyBody`, `Conversation.scheduledReplies`) and who else is in a thread (`PresenceState`,
  `RealtimePresenceRequest`, `ConversationPresenceMessage`); and to `@iveri/contracts/conduit`, a destination that pauses itself
  while its receiver is down (`DestinationAutoPause`, `AutomaticPause`) and an alarm for a silent endpoint
  (`Endpoint.quietSince`, `EndpointLongestGap`).
- The next minor after `0.259.0` adds, to `@iveri/contracts/unibox`, how long a customer has waited: `Conversation.waitingSince`,
  which **every built `Conversation` must now carry**, and `isWaiting` and `hideClosed` on `GetConversationsQuery`.
- The next minor after `0.265.0` adds two features to `@iveri/contracts/queue`: sending a person on to another service with the
  same number (`SendQueueTicketOnRequest`, `sentOnAt`) and letting somebody go first (`goesFirst`, `QueueTicketAction.GO_FIRST`).
- The next minor after `0.272.0` adds two features to `@iveri/contracts/queue`: a visitor who lets people go before them
  (`LetQueuePassRequest`, `letPassUpTo`) and a service that takes nobody new once the wait no longer fits before closing
  (`StopQueueBeforeClosingRequest`, `isFullNow`).
- The next minor after `0.284.0` adds to `@iveri/contracts/dealer-crm` what is owed and was paid to each supplier (`DealerSupplierReport`), the
  names offered while a bill is typed (`DealerSupplierNames`, `DEALER_LIMITS.supplierNames`) and an order for the staff's list of cars
  (`DealerCarSort`). Additions only.
- The next minor after `0.280.0` adds, to `@iveri/contracts/conduit`, pausing an outbound connection (`ConnectionPause`,
  `PauseConnectionBody`, `ResumeConnectionBody`, `HeldDispatchesGroup`). **A built `Connection` and `Dispatch` must now carry**
  `pause` and `isHeld`.
- The next minor after `0.302.0` adds several invitation links for one group to `@iveri/contracts/chat`: `ChatInviteLink`,
  `CreateChatInviteLinkRequest`, `ChatInviteLinkRefusal`, `CHAT_INVITE_LINKS_PER_GROUP`, `CHAT_INVITE_LINK_NAME_MAX_LENGTH`,
  `CHAT_INVITE_LINK_MAX_HOURS` and `CHAT_INVITE_LINK_MAX_USES`. `ChatConversation.inviteCode` stays, and is now the oldest link
  that still lets people in.
- The next minor after `0.314.0` adds `isPassengerEmailed` to `TaxiBoardRide`; taxi-api goes out before the panel reads it.
- `0.314.0` adds `user:email:read` and `user:email:read-any`, and `UserEmailAddress` under
  `@iveri/contracts/identity`: the address a person signs in with and when they confirmed it, for a product about to write to them.
