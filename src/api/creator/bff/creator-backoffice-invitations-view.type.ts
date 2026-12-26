import type { CreatorInvitations, CreatorSignUpSwitch } from '../creator-sign-up.type.js';

/**
 * `GET /api/v1/screens/invitations?state=&search=&page=&limit=` of `creator-backoffice-bff`: the page in one answer.
 *
 * `POST /api/v1/invitations`, `POST /api/v1/invitations/:id/send-again`, `POST /api/v1/invitations/:id/withdraw` and
 * `PUT /api/v1/sign-up` take and answer what `creator-api` takes and answers under `/platform`.
 */
export interface CreatorBackofficeInvitationsView {
    invitations: CreatorInvitations;
    signUp: CreatorSignUpSwitch;
}
