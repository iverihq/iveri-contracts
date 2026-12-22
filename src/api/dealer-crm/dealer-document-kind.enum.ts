/**
 * What a deal's paper is. **There is no identity paper here, on purpose**: no copy of an identity card, a passport or a
 * driving licence is kept.
 */
export enum DealerDocumentKind {
    CONTRACT = 'contract',
    INVOICE = 'invoice',
    RECEIPT = 'receipt',
    CUSTOMS = 'customs',
    REGISTRATION = 'registration',
    HANDOVER = 'handover',
    OTHER = 'other',
}
