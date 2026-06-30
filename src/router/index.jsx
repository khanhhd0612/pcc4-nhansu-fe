import { createBrowserRouter } from "react-router-dom";
import RootLayout from "@/components/layout/RootLayout";
import MainLayout from "@/components/layout/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
import GuestRoute from "./GuestRoute";
import ProjectsPage from "@/pages/ProjectsPage";
import LoginPage from "@/pages/LoginPage";
import NotFoundPage from "@/pages/NotFoundPage";
import ProfilePage from "@/pages/ProfilePage";
import CreateProjectPage from "@/features/projects/pages/CreateProjectPage";
import ProjectDetailPage from "@/features/projects/pages/ProjectDetailPage";
import UpdateProjectPage from "@/features/projects/pages/UpdateProjectPage";
import EmployeePage from "@/features/employees/pages/EmployeePage";
import EmployeeDetailPage from "@/features/employees/pages/EmployeeDetailPage";
import CreateEmployeePage from "@/features/employees/pages/CreateEmployeePage";
import UpdateEmployeePage from "@/features/employees/pages/UpdateEmployeePage";
import SalaryScalePage from "@/features/salary/pages/SalaryScalePage";
import SalaryScaleDetailPage from "@/features/salary/pages/SalaryScaleDetailPage";
import SalaryLevelPage from "@/features/salary/pages/SalaryLevelPage";

export const router = createBrowserRouter([
    {
        element: <RootLayout />,
        children: [
            {
                path: "/login",
                element: (
                    <GuestRoute>
                        <LoginPage />
                    </GuestRoute>
                ),
            },

            {
                path: "/",
                element: (
                    <ProtectedRoute>
                        <MainLayout />
                    </ProtectedRoute>
                ),
                children: [
                    { path: "projects", element: <ProjectsPage /> },
                    { path: "projects/create", element: <CreateProjectPage /> },
                    { path: "projects/:id", element: <ProjectDetailPage /> },
                    { path: "projects/:id/edit", element: <UpdateProjectPage /> },
                    { path: "employees", element: <EmployeePage /> },
                    { path: "employees/create", element: <CreateEmployeePage /> },
                    { path: "employees/:id", element: <EmployeeDetailPage /> },
                    { path: "employees/:id/edit", element: <UpdateEmployeePage /> },
                    { path: "salary-scales", element: <SalaryScalePage /> },
                    { path: "/salary-groups/:groupCode/salary-levels", element: <SalaryLevelPage /> },
                    { path: "/salary-scales/:code/salary-groups", element: <SalaryScaleDetailPage /> },
                    
                    { path: "profile", element: <ProfilePage /> },
                ],
            },

            { path: "*", element: <NotFoundPage /> },
        ],
    },
]);