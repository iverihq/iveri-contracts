/**
 * A known bank's statement layout, read from its header row. The Bank of Georgia and TBC presets are written from the
 * banks' published descriptions, not a real export, so they are `isConfirmed: false` until one has been read.
 */
export enum ParcelBankPreset {
    GENERIC = 'generic',
    BANK_OF_GEORGIA = 'bank-of-georgia',
    TBC = 'tbc',
}
