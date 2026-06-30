import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { projectService } from "@/api/projectService";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowTrendUp,
    faCalendarDays,
    faChartLine,
    faClock,
    faMoneyBill,
    faPlus,
} from "@fortawesome/free-solid-svg-icons";
import { StatCard } from "@/features/projects/components/StatCard";
import ProjectTable from "@/features/projects/components/ProjectTable";
import Button from "@/components/ui/Button";
import LoadingState from "@/components/ui/LoadingState";
import ErrorState from "@/components/ui/ErrorState";
import Pagination from "@/components/ui/Pagination";

export default function ProjectsPage() {
    const [searchParams, setSearchParams] = useSearchParams();

    const page = Number(searchParams.get("page")) || 1;
    const limit = Number(searchParams.get("limit")) || 10;
    const status = searchParams.get("status") ?? "";
    const keyword = searchParams.get("keyword") ?? "";
    const sortBy = searchParams.get("sortBy") ?? "createdAt:desc";
    const managerId = searchParams.get("managerId") ?? "";

    const { data, isLoading, error, isFetching } = useQuery({
        queryKey: ["projects", "list", { page, limit, status, keyword, sortBy, managerId }],
        queryFn: () => projectService.getAll({ page, limit, status, keyword, sortBy, ...(managerId && { managerId }) }),
        select: (res) => res.data,
    });

    const projects = data?.results ?? [];
    const totalResults = data?.totalResults ?? 0;
    const totalPages = data?.totalPages ?? 1;

    const handlePageChange = (newPage) => {
        setSearchParams((prev) => {
            prev.set("page", String(newPage));
            return prev;
        });
    };

    return (
        <div className="min-h-screen dark:bg-slate-950 transition-colors duration-300">

            <div className="flex justify-between items-end mb-8">
                <div>
                    <h1 className="text-3xl tracking-tight text-slate-900 dark:text-white">
                        Chi tiết dự án
                    </h1>
                    <p className="mt-1 text-slate-600 dark:text-slate-400">
                        Tổng quan theo thời gian thực về dữ liệu dự án đang hoạt động và hiệu suất.
                    </p>
                </div>

                <Link to="/projects/create">
                    <Button variant="secondary">
                        <FontAwesomeIcon icon={faPlus} className="mr-2" />
                        Thêm dự án mới
                    </Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatCard
                    stat={{
                        id: 1,
                        title: "Total Budget",
                        icon: faMoneyBill,
                        value: "5.000.000.000",
                        unit: "VND",
                        trend: "+0% this month",
                        trendIcon: faArrowTrendUp,
                        trendColor: "text-emerald-500",
                    }}
                />
                <StatCard
                    stat={{
                        id: 2,
                        title: "Active Projects",
                        icon: faChartLine,
                        value: String(projects.filter(p => p.status === "in_progress").length),
                        trend: "Running stable",
                        trendIcon: faArrowTrendUp,
                        trendColor: "text-emerald-500",
                    }}
                />
                <StatCard
                    stat={{
                        id: 3,
                        title: "Upcoming Milestone",
                        icon: faCalendarDays,
                        value: "31/12/2026",
                        trend: "Deadline scheduled",
                        trendIcon: faClock,
                        trendColor: "text-slate-500",
                    }}
                />
            </div>

            <ProjectTable
                data={projects}
                isLoading={isLoading || isFetching}
                page={page}
                limit={limit}
                totalPages={totalPages}
                totalResults={totalResults}
            />

            <Pagination
                page={page}
                totalPages={totalPages}
                totalResults={totalResults}
                limit={limit}
                onPageChange={handlePageChange}
                isLoading={isLoading || isFetching}
            />
        </div>
    );
}
