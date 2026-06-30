import { useState, useRef } from "react";
import { NavLink } from "react-router-dom";
import MenuItem from "./MenuItem";

const NAV_GROUPS = [
    {
        label: "MENU",
        items: [
            {
                key: "Trang chủ",
                label: "Trang chủ",
                icon: "dashboard",
                children: [
                    { label: "Tổng quan", path: "/" },
                    { label: "Dự án", path: "/projects" },
                    { label: "Nhân viên", path: "/employees" },
                    { label: "Reports", path: "/reports" },
                ],
            },
            {
                key: "Bảng lương",
                label: "Bảng lương",
                icon: "dashboard",
                children: [
                    { label: "Bảng lương", path: "/salary-scales" },
                ],
            },
        ],
    }
];

export default function Sidebar({ open }) {
    const [openKey, setOpenKey] = useState("Dashboard");
    const ref = useRef(null);

    return (
        <aside
            ref={ref}
            className={`sticky top-0 h-screen w-[290px] flex flex-col border-r border-gray-200bg-white px-5 dark:border-gray-800 dark:bg-black duration-300 ease-linear ${open ? "lg:w-[290px]" : "lg:w-[90px]"} `}
        >
            <div className={`sidebar-header flex items-center gap-2 pb-7 pt-8 ${open ? "justify-between" : "justify-center"}`}>
                <NavLink to="/" className="flex items-center gap-2">
                    <span className={`logo font-bold text-gray-900 dark:text-white text-lg ${open ? "" : "hidden"}`}>
                        PM Admin
                    </span>
                    <span className={`logo-icon w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center text-white font-bold text-sm ${open ? "hidden" : "lg:flex hidden"}`}>
                        P
                    </span>
                </NavLink>
            </div>

            <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear">
                <nav>
                    {NAV_GROUPS.map((group) => (
                        <div key={group.label} className="mb-6">
                            <h3 className="mb-4 text-xs uppercase leading-[20px] text-gray-400">
                                <span className={`menu-group-title ${open ? "" : "lg:hidden"}`}>
                                    {group.label}
                                </span>
                            </h3>

                            <ul className="flex flex-col gap-4">
                                {group.items.map((item) => (
                                    <MenuItem
                                        key={item.key}
                                        item={item}
                                        collapsed={!open}
                                        openKey={openKey}
                                        setOpenKey={setOpenKey}
                                    />
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>
            </div>
        </aside>
    );
}