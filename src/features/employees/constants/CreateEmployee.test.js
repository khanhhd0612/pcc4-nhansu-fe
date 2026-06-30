import { describe, it, expect } from 'vitest';
import { INITIAL } from './CreateEmployee';

describe('Employee Constants', () => {
    describe('INITIAL', () => {
        it('should have correct default values', () => {
            expect(INITIAL.fullName).toBe('');
            expect(INITIAL.email).toBe('');
            expect(INITIAL.phone).toBe('');
            expect(INITIAL.gender).toBe('Nam');
            expect(INITIAL.employmentType).toBe('full-time');
            expect(INITIAL.department).toBe('');
        });

        it('should have nested objects initialized', () => {
            expect(INITIAL.addresses).toBeDefined();
            expect(INITIAL.addresses.hometown).toBeDefined();
            expect(INITIAL.addresses.permanent).toBeDefined();
            expect(INITIAL.emergencyContact).toBeDefined();
        });

        it('should have correct emergency contact structure', () => {
            expect(INITIAL.emergencyContact.name).toBe('');
            expect(INITIAL.emergencyContact.relationship).toBe('');
            expect(INITIAL.emergencyContact.phone).toBe('');
        });
    });

    describe('GENDER_OPTIONS', () => {
        it('should have correct options', () => {
            const { GENDER_OPTIONS } = require('./CreateEmployee');
            expect(GENDER_OPTIONS).toHaveLength(3);
            expect(GENDER_OPTIONS[0]).toEqual({ value: 'Nam', label: 'Nam' });
            expect(GENDER_OPTIONS[1]).toEqual({ value: 'Nữ', label: 'Nữ' });
            expect(GENDER_OPTIONS[2]).toEqual({ value: 'Khác', label: 'Khác' });
        });
    });

    describe('TYPE_OPTIONS', () => {
        it('should have correct employment type options', () => {
            const { TYPE_OPTIONS } = require('./CreateEmployee');
            expect(TYPE_OPTIONS).toHaveLength(4);
            expect(TYPE_OPTIONS.find(o => o.value === 'full-time')?.label).toBe('Toàn thời gian');
            expect(TYPE_OPTIONS.find(o => o.value === 'part-time')?.label).toBe('Bán thời gian');
            expect(TYPE_OPTIONS.find(o => o.value === 'contract')?.label).toBe('Hợp đồng');
            expect(TYPE_OPTIONS.find(o => o.value === 'temporary')?.label).toBe('Tạm thời');
        });
    });

    describe('RELATION_OPTIONS', () => {
        it('should have first option as empty placeholder', () => {
            const { RELATION_OPTIONS } = require('./CreateEmployee');
            expect(RELATION_OPTIONS[0].value).toBe('');
            expect(RELATION_OPTIONS[0].label).toBe('-- Chọn quan hệ --');
        });

        it('should include common relationships', () => {
            const { RELATION_OPTIONS } = require('./CreateEmployee');
            const values = RELATION_OPTIONS.map(o => o.value);
            expect(values).toContain('Vợ');
            expect(values).toContain('Chồng');
            expect(values).toContain('Bố');
            expect(values).toContain('Mẹ');
            expect(values).toContain('Con');
        });
    });

    describe('PAY_OPTIONS', () => {
        it('should have correct payment frequency options', () => {
            const { PAY_OPTIONS } = require('./CreateEmployee');
            expect(PAY_OPTIONS).toHaveLength(3);
            expect(PAY_OPTIONS.find(o => o.value === 'monthly')?.label).toBe('Hàng tháng');
            expect(PAY_OPTIONS.find(o => o.value === 'weekly')?.label).toBe('Hàng tuần');
            expect(PAY_OPTIONS.find(o => o.value === 'daily')?.label).toBe('Hàng ngày');
        });
    });
});
