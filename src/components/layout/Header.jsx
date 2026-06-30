import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faBars,
    faTimes,
    faSun,
    faMoon,
} from "@fortawesome/free-solid-svg-icons";

import { useUiStore } from "@/store/uiStore";
import UserDropdown from "./UserDropdown";
import NotificationDropdown from "./NotificationDropdown";

export default function Header({ sidebarOpen, setSidebarOpen }) {
    const { isDark, toggleDark } = useUiStore();

    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
            <div className="flex h-16 items-center justify-between px-4 lg:px-6">

                <div className="flex items-center gap-3">

                    <button
                        onClick={() => setSidebarOpen(v => !v)}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 dark:border-gray-800 dark:text-gray-400 dark:hover:bg-gray-800"
                    >
                        <FontAwesomeIcon
                            icon={sidebarOpen ? faTimes : faBars}
                            className="text-lg"
                        />
                    </button>

                    <span className="font-semibold text-gray-900 dark:text-white lg:hidden">
                        PM Admin
                    </span>
                </div>

                <div className="flex items-center gap-3">

                    <button
                        onClick={toggleDark}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-600 hover:bg-gray-100 dark:border-gray-800 dark:text-gray-400 dark:hover:bg-gray-800"
                    >
                        {isDark ?
                            <FontAwesomeIcon
                                icon={faSun}
                                className="hidden dark:block"
                            />
                            :
                            <FontAwesomeIcon
                                icon={faMoon}
                                className="dark:hidden"
                            />}


                    </button>

                    <NotificationDropdown />
                    <UserDropdown />
                </div>
            </div>
        </header>
    );
}
