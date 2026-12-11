import type {
    PublicGym,
    PublicGymBranch,
    PublicGymClassType,
    PublicGymPlan,
    PublicGymTrainer,
} from '../gym-public.type.js';

/**
 * Everything public the gym app shows about its gym, in one answer from `gym-app-bff`.
 *
 * Read by anybody, signed in or not: it is the same five reads `gym-api` serves under `/public/:slug`, gathered so the
 * app opens with one request instead of five.
 */
export interface GymAppCatalogueView {
    gym: PublicGym;
    branches: PublicGymBranch[];
    plans: PublicGymPlan[];
    classTypes: PublicGymClassType[];
    trainers: PublicGymTrainer[];
}
