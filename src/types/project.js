export interface Project {
    _id?: string;
    id?: string;
    projectCode: string;
    projectName: string;
    description?: string;
    status?: ProjectStatus;
    startDate?: string;
    endDate?: string;
    estimatedDuration?: number;
    location?: Location;
    client?: Client;
    budget?: Budget;
    progress?: Progress;
    team?: TeamMember[];
    stages?: Stage[];
    managerId?: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface Location {
    address?: string;
    district?: string;
    city?: string;
    provinceCode?: string;
    districtCode?: string;
    coordinates?: Coordinates;
}

export interface Coordinates {
    lat?: number;
    lng?: number;
}

export interface Client {
    name?: string;
    contactPerson?: string;
    phone?: string;
    email?: string;
}

export interface Budget {
    currency?: string;
    estimatedBudget?: number;
    approvedBudget?: number;
    actualExpense?: number;
}

export interface Progress {
    percentage?: number;
    lastUpdated?: string;
}

export interface TeamMember {
    employeeId: string;
    role: string;
    joinedAt?: string;
    employee?: {
        _id: string;
        fullName: string;
        email: string;
        position?: string;
        profileImage?: string;
    };
}

export interface Stage {
    name: string;
    description?: string;
    startDate?: string;
    endDate?: string;
    status?: "pending" | "in_progress" | "completed";
    progress?: number;
}

export type ProjectStatus = "planning" | "in_progress" | "completed" | "paused" | "cancelled";

export interface CreateProjectPayload {
    projectCode: string;
    projectName: string;
    description?: string;
    startDate: string;
    endDate: string;
    estimatedDuration?: number;
    location?: Partial<Location>;
    client?: Partial<Client>;
    budget?: Partial<Budget>;
}

export interface UpdateProjectPayload extends Partial<CreateProjectPayload> {}

export interface ProjectStats {
    totalBudget?: number;
    budgetUsed?: number;
    timelineProgress?: number;
    teamSize?: number;
    completedStages?: number;
    totalStages?: number;
}
