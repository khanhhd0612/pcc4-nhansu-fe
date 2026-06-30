export interface Employee {
    _id: string;
    employeeCode: string;
    fullName: string;
    email: string;
    phone: string;
    dateOfBirth?: string;
    gender?: "Nam" | "Nữ" | "Khác";
    profileImage?: string;
    position: string;
    department?: Department;
    employmentType?: EmploymentType;
    hireDate?: string;
    leaveDate?: string;
    status?: EmployeeStatus;
    level?: string;
    addresses?: {
        hometown?: Address;
        permanent?: Address;
    };
    idNumber?: string;
    idIssuedDate?: string;
    idIssuedPlace?: string;
    emergencyContact?: EmergencyContact;
    salary?: SalaryInfo;
    projectAssignments?: ProjectAssignment[];
    workHistory?: WorkHistoryEntry[];
    createdAt?: string;
    updatedAt?: string;
}

export interface Department {
    _id?: string;
    departmentName?: string;
    name?: string;
    code?: string;
}

export interface Address {
    detail?: string;
    province?: string;
    district?: string;
    ward?: string;
}

export interface EmergencyContact {
    name?: string;
    relationship?: string;
    phone?: string;
}

export interface SalaryInfo {
    salaryGrade?: string;
    salaryGroup?: string;
    salaryBasic?: number;
    paymentFrequency?: PaymentFrequency;
}

export interface ProjectAssignment {
    projectId: string;
    role: string;
    joinedAt?: string;
}

export interface WorkHistoryEntry {
    department?: string;
    position?: string;
    startDate?: string;
    endDate?: string;
    type?: string;
}

export type EmploymentType = "full-time" | "part-time" | "contract" | "temporary";

export type EmployeeStatus = "active" | "inactive" | "on_leave" | "terminated";

export type PaymentFrequency = "monthly" | "weekly" | "daily";

export interface CreateEmployeePayload {
    fullName: string;
    email: string;
    phone: string;
    dateOfBirth?: string;
    gender?: string;
    profileImage?: File | null;
    addresses?: {
        hometown?: Address;
        permanent?: Address;
    };
    idNumber?: string;
    idIssuedDate?: string;
    idIssuedPlace?: string;
    position: string;
    department: string;
    employmentType?: EmploymentType;
    hireDate: string;
    leaveDate?: string | null;
    level?: string;
    emergencyContact?: EmergencyContact;
}

export interface UpdateEmployeePayload extends Partial<CreateEmployeePayload> {}
