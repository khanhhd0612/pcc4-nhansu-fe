export interface ApiResponse<T = unknown> {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
}

export interface PaginatedResponse<T> {
    results: T[];
    totalResults: number;
    totalPages: number;
    page: number;
    limit: number;
}

export interface ApiError {
    message: string;
    code?: string;
    status?: number;
}

export interface QueryParams {
    page?: number;
    limit?: number;
    sortBy?: string;
    search?: string;
    keyword?: string;
    status?: string;
}
