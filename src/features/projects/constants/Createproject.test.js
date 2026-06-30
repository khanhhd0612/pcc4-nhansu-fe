import { describe, it, expect } from 'vitest';
import { validateField, validateAll, INITIAL_VALUES } from './Createproject';

describe('Project Validation - validateField', () => {
    describe('projectCode', () => {
        it('should return error for empty project code', () => {
            expect(validateField('projectCode', '')).toBe('Mã dự án không được để trống');
        });

        it('should return error for whitespace-only project code', () => {
            expect(validateField('projectCode', '   ')).toBe('Mã dự án không được để trống');
        });

        it('should return empty string for valid project code', () => {
            expect(validateField('projectCode', 'PRJ-2026-001')).toBe('');
        });
    });

    describe('projectName', () => {
        it('should return error for empty project name', () => {
            expect(validateField('projectName', '')).toBe('Tên dự án không được để trống');
        });

        it('should return empty string for valid project name', () => {
            expect(validateField('projectName', 'Dự án Website')).toBe('');
        });
    });

    describe('startDate', () => {
        it('should return error for empty start date', () => {
            expect(validateField('startDate', '')).toBe('Ngày bắt đầu không được để trống');
        });

        it('should return empty string for valid start date', () => {
            expect(validateField('startDate', '2026-01-01')).toBe('');
        });
    });

    describe('endDate', () => {
        it('should return error for empty end date', () => {
            expect(validateField('endDate', '')).toBe('Ngày kết thúc không được để trống');
        });

        it('should return empty string for valid end date', () => {
            expect(validateField('endDate', '2026-12-31')).toBe('');
        });
    });

    describe('client.name', () => {
        it('should return error for empty client name', () => {
            expect(validateField('client.name', '')).toBe('Tên khách hàng không được để trống');
        });

        it('should return empty string for valid client name', () => {
            expect(validateField('client.name', 'Công ty ABC')).toBe('');
        });
    });

    describe('client.email', () => {
        it('should return empty string for empty email (optional)', () => {
            expect(validateField('client.email', '')).toBe('');
        });

        it('should return empty string for valid email', () => {
            expect(validateField('client.email', 'contact@company.com')).toBe('');
        });

        it('should return error for invalid email', () => {
            expect(validateField('client.email', 'invalid-email')).toBe('Email không hợp lệ');
        });

        it('should return error for email without domain', () => {
            expect(validateField('client.email', 'test@')).toBe('Email không hợp lệ');
        });
    });

    describe('client.phone', () => {
        it('should return empty string for empty phone (optional)', () => {
            expect(validateField('client.phone', '')).toBe('');
        });

        it('should return empty string for valid phone (10 digits)', () => {
            expect(validateField('client.phone', '0901234567')).toBe('');
        });

        it('should return empty string for valid phone (10 digits)', () => {
            expect(validateField('client.phone', '0901234567')).toBe('');
        });

        it('should return error for invalid phone (too short)', () => {
            expect(validateField('client.phone', '090123')).toBe('Số điện thoại không hợp lệ');
        });

        it('should return error for invalid phone (with letters)', () => {
            expect(validateField('client.phone', '09012abcde')).toBe('Số điện thoại không hợp lệ');
        });
    });

    describe('budget.estimatedBudget', () => {
        it('should return empty string for empty budget', () => {
            expect(validateField('budget.estimatedBudget', '')).toBe('');
        });

        it('should return empty string for zero budget', () => {
            expect(validateField('budget.estimatedBudget', '0')).toBe('');
        });

        it('should return empty string for positive budget', () => {
            expect(validateField('budget.estimatedBudget', '1000000')).toBe('');
        });

        it('should return error for negative budget', () => {
            expect(validateField('budget.estimatedBudget', '-100')).toBe('Ngân sách không hợp lệ');
        });
    });
});

describe('Project Validation - validateAll', () => {
    it('should return errors for all required empty fields', () => {
        const errors = validateAll(INITIAL_VALUES);
        
        expect(errors.projectCode).toBe('Mã dự án không được để trống');
        expect(errors.projectName).toBe('Tên dự án không được để trống');
        expect(errors.startDate).toBe('Ngày bắt đầu không được để trống');
        expect(errors.endDate).toBe('Ngày kết thúc không được để trống');
        expect(errors['client.name']).toBe('Tên khách hàng không được để trống');
    });

    it('should return error when end date is before start date', () => {
        const values = {
            ...INITIAL_VALUES,
            projectCode: 'PRJ-001',
            projectName: 'Test Project',
            startDate: '2026-12-31',
            endDate: '2026-01-01',
            client: { name: 'Client Name' },
        };

        const errors = validateAll(values);
        expect(errors.endDate).toBe('Ngày kết thúc phải sau ngày bắt đầu');
    });

    it('should return empty errors for valid data', () => {
        const values = {
            ...INITIAL_VALUES,
            projectCode: 'PRJ-001',
            projectName: 'Test Project',
            startDate: '2026-01-01',
            endDate: '2026-12-31',
            client: { name: 'Client Name' },
        };

        const errors = validateAll(values);
        expect(Object.keys(errors)).toHaveLength(0);
    });
});
