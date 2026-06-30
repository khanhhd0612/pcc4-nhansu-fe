export interface SalaryScale {
    _id: string;
    code: string;
    name: string;
    description?: string;
    isActive?: boolean;
    effectiveDate?: string;
    groups?: SalaryGroup[];
    createdAt?: string;
    updatedAt?: string;
}

export interface SalaryGroup {
    _id: string;
    code: string;
    name: string;
    description?: string;
    scaleCode?: string;
    levels?: SalaryLevel[];
    isActive?: boolean;
    createdAt?: string;
    updatedAt?: string;
}

export interface SalaryLevel {
    _id: string;
    levelCode: string;
    levelName: string;
    baseSalary: number;
    description?: string;
    groupCode?: string;
    isActive?: boolean;
    createdAt?: string;
    updatedAt?: string;
}

export interface CreateSalaryScalePayload {
    code: string;
    name: string;
    description?: string;
    effectiveDate?: string;
}

export interface UpdateSalaryScalePayload extends Partial<CreateSalaryScalePayload> {}

export interface CreateSalaryGroupPayload {
    code: string;
    name: string;
    scaleCode: string;
    description?: string;
}

export interface UpdateSalaryGroupPayload extends Partial<CreateSalaryGroupPayload> {}

export interface CreateSalaryLevelPayload {
    levelCode: string;
    levelName: string;
    baseSalary: number;
    groupCode: string;
    description?: string;
}

export interface UpdateSalaryLevelPayload extends Partial<Omit<CreateSalaryLevelPayload, "groupCode">> {}
