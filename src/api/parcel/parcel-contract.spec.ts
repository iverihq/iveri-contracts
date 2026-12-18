import { describe, expect, it } from 'vitest';

import { ALL_USER_PERMISSIONS, PLATFORM_PERMISSIONS, UserPermission } from '../../enum/user-permission.enum.js';

import {
    PARCEL_HOME_CURRENCY,
    PARCEL_IMPORT_FORMAT,
    PARCEL_IMPORT_VERSION,
    PARCEL_LIMITS,
    PARCEL_IMPORT_ARCHIVE_ENTRY,
    ParcelFeeBasis,
    ParcelTariffSource,
    ParcelImportEntity,
    ParcelAccountAddressSource,
    ParcelDeclaredCheck,
    ParcelLinkMethod,
    ParcelWarehouseAddressSource,
    ParcelOrderStatus,
    ParcelRefusal,
    ParcelStatus,
    ParcelTrackedField,
    ParcelTrackingFailure,
    ParcelTrackingLinkStatus,
    type ParcelFileLinkMethod,
    type ParcelFileOrderStatus,
    type ParcelFileParcelStatus,
} from './index.js';

/** The file's snake_case value for an API kebab-case one, as the importer maps them. */
const toFileValue = (value: string): string => value.replaceAll('-', '_');

describe('parcel contract', () => {
    it('keeps the parcel status wire values', () => {
        expect(Object.values(ParcelStatus)).toEqual([
            'expected',
            'at-warehouse',
            'in-transit',
            'arrived',
            'delivered',
            'lost',
        ]);
    });

    it('maps every API status to a value the version-1 file knows', () => {
        const parcelValues: ParcelFileParcelStatus[] = Object.values(ParcelStatus).map(
            (value) => toFileValue(value) as ParcelFileParcelStatus,
        );
        const orderValues: ParcelFileOrderStatus[] = Object.values(ParcelOrderStatus).map(
            (value) => toFileValue(value) as ParcelFileOrderStatus,
        );
        const methods: ParcelFileLinkMethod[] = Object.values(ParcelLinkMethod);

        expect(parcelValues).toContain('at_warehouse');
        expect(orderValues).toContain('at_warehouse');
        expect(methods).toEqual(['tracking', 'declaration', 'suggested', 'manual', 'hand']);
    });

    it('names the version-1 file', () => {
        expect(PARCEL_IMPORT_FORMAT).toBe('parcel-import');
        expect(PARCEL_IMPORT_VERSION).toBe(1);
        expect(PARCEL_HOME_CURRENCY).toBe('GEL');
        expect(Object.isFrozen(PARCEL_LIMITS)).toBe(true);
    });

    it('names the zip entry, the fee bases and the file count', () => {
        expect(PARCEL_IMPORT_ARCHIVE_ENTRY).toBe('kvali-import-v1.json');
        expect(Object.values(ParcelFeeBasis)).toEqual(['actual', 'volumetric']);
        expect(Object.values(ParcelTariffSource)).toEqual(['account', 'catalogue']);
        expect(ParcelImportEntity.FILE).toBe('file');
        expect(PARCEL_LIMITS.importArchiveBytes).toBeGreaterThan(PARCEL_LIMITS.importFileBytes);
    });

    it('keeps the catalogue a platform permission no household can hold', () => {
        expect(PLATFORM_PERMISSIONS).toContain(UserPermission.PARCEL_CATALOG_MANAGE_ANY);
        expect(ALL_USER_PERMISSIONS).not.toContain(UserPermission.PARCEL_CATALOG_MANAGE_ANY);
    });

    it('keeps refusal reasons kebab-case and unique', () => {
        const values = Object.values(ParcelRefusal);

        expect(new Set(values).size).toBe(values.length);
        for (const value of values) expect(value).toMatch(/^[a-z]+(-[a-z0-9]+)*$/);
    });
    it('keeps the address, declaration and hand-link wire values', () => {
        expect(Object.values(ParcelWarehouseAddressSource)).toEqual(['verified', 'not-published', 'demo']);
        expect(Object.values(ParcelAccountAddressSource)).toEqual(['household', 'verified', 'not-published', 'demo']);
        expect(Object.values(ParcelDeclaredCheck)).toEqual([
            'matches',
            'differs',
            'wrong-currency',
            'reference-is-order-number',
            'rate-pending',
            'nothing-to-compare',
        ]);
        expect(ParcelRefusal.NOTHING_TO_LINK).toBe('nothing-to-link');
        expect(ParcelRefusal.NOT_HAND_LINKED).toBe('not-hand-linked');
        expect(PARCEL_LIMITS.declaredToleranceLariMinor).toBe(200);
        expect(PARCEL_LIMITS.declaredToleranceBasisPoints).toBe(300);
    });

    it('keeps the tracking wire values', () => {
        expect(Object.values(ParcelTrackedField)).toEqual([
            'status',
            'weight',
            'volumetric-weight',
            'fee-billed-by',
            'flight',
            'arrived-on',
            'fee',
        ]);
        expect(Object.values(ParcelTrackingLinkStatus)).toEqual(['active', 'retrying', 'stopped']);
        expect(Object.values(ParcelTrackingFailure)).toEqual([
            'conduit-unavailable',
            'connection-gone',
            'forwarder-refused',
            'forwarder-unavailable',
            'unreadable-answer',
        ]);
    });
});
