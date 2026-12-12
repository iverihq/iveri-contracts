import type { BackofficeTenantSummary } from '../../platform/backoffice.type.js';

import type { SocialBackofficeCompanyPart } from './social-backoffice-company-part.type.js';

/** One company on social-backoffice-web's list: its figures from social-api, and identity's name for it. */
export interface SocialBackofficeCompanyRow extends BackofficeTenantSummary, SocialBackofficeCompanyPart {}
