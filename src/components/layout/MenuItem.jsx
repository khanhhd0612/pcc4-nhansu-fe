import { NavLink, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faChartPie,
    faCalendar,
    faUser,
    faListCheck,
    faComments,
    faFileInvoice,
    faChartLine,
    faChevronDown,
} from "@fortawesome/free-solid-svg-icons";

const ICON_MAP = {
    dashboard: faChartPie,
    calendar: faCalendar,
    profile: faUser,
    task: faListCheck,
    chat: faComments,
    invoice: faFileInvoice,
    charts: faChartLine,
};

export default function MenuItem({ item, collapsed, openKey, setOpenKey }) {
    const location = useLocation();

    const hasChildren = !!item.children;

    const isActive = hasChildren
        ? item.children.some((c) => location.pathname === c.path)
        : location.pathname === item.path;

    const isOpen = openKey === item.key;

    const handleClick = () => {
        if (hasChildren) {
            setOpenKey(isOpen ? null : item.key);
        }
    };

    const icon = ICON_MAP[item.icon];

    return (
        <li>
            {hasChildren ? (
                <button
                    onClick={handleClick}
                    className={`
                        flex items-center w-full gap-3 px-3 py-2 rounded-lg
                        transition-colors duration-200
                        ${isActive
                            ? "bg-gray-100 text-brand-500 dark:bg-gray-800"
                            : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
                        }
                    `}
                >
                    <FontAwesomeIcon
                        icon={icon}
                        className="w-5 h-5"
                    />

                    {!collapsed && (
                        <>
                            <span className="flex-1 text-left">
                                {item.label}
                            </span>

                            <FontAwesomeIcon
                                icon={faChevronDown}
                                className={`
                                    text-xs transition-transform duration-200
                                    ${isOpen ? "rotate-180" : ""}
                                `}
                            />
                        </>
                    )}
                </button>
            ) : (
                <NavLink
                    to={item.path}
                    end={item.path === "/"}
                    className={({ isActive }) =>
                        `
                        flex items-center gap-3 px-3 py-2 rounded-lg
                        transition-colors duration-200
                        ${isActive
                            ? "bg-gray-100 text-brand-500 dark:bg-gray-800"
                            : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
                        }
                        `
                    }
                >
                    <FontAwesomeIcon
                        icon={icon}
                        className="w-5 h-5"
                    />

                    {!collapsed && (
                        <span>{item.label}</span>
                    )}
                </NavLink>
            )}

            {hasChildren && isOpen && !collapsed && (
                <ul className="mt-2 ml-8 flex flex-col gap-1">
                    {item.children.map((child) => (
                        <li key={child.path}>
                            <NavLink
                                to={child.path}
                                end
                                className={({ isActive }) =>
                                    `
                                    block px-3 py-2 rounded-md text-sm
                                    transition-colors duration-200
                                    ${isActive
                                        ? "text-brand-500 bg-gray-100 dark:bg-gray-800"
                                        : "text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
                                    }
                                    `
                                }
                            >
                                {child.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            )}
        </li>
    );
}
