import type { PublicArticleSummary } from '../clinic-article.type.js';
import type {
    PublicBranch,
    PublicClinic,
    PublicPromotion,
    PublicReviewList,
    PublicSpecialist,
    PublicSpecialty,
    PublicTreatment,
} from '../clinic-public.type.js';

import type { ClinicAppViewPart } from './clinic-app-view-part.type.js';

/**
 * The clinic's public face as the app first draws it, in one answer from `clinic-app-bff`: what the home tab, the
 * treatment list, a treatment and the booking screen read. Public: a client browses before they are anybody.
 *
 * **The clinic is the screen**: `clinic-api`'s 404 (an unknown clinic, or one not taking bookings here) is the whole
 * answer. Every list is a part, so one unreadable list costs only that list, which the app then asks for itself.
 */
export interface ClinicAppCatalogueView {
    clinic: PublicClinic;
    specialties: ClinicAppViewPart<PublicSpecialty[]>;
    treatments: ClinicAppViewPart<PublicTreatment[]>;
    branches: ClinicAppViewPart<PublicBranch[]>;
    specialists: ClinicAppViewPart<PublicSpecialist[]>;
    promotions: ClinicAppViewPart<PublicPromotion[]>;
    reviews: ClinicAppViewPart<PublicReviewList>;
    articles: ClinicAppViewPart<PublicArticleSummary[]>;
}
