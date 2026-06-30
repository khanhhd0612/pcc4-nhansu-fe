import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell, faXmark } from "@fortawesome/free-solid-svg-icons";
import NotificationItem from "./NotificationItem";

const NOTIFICATIONS = [
    { id: 1, name: "Terry Franci", project: "Nganter App", time: "5 min ago", online: true },
    { id: 2, name: "Alena Franci", project: "Nganter App", time: "8 min ago", online: true },
    { id: 3, name: "Jocelyn Kenter", project: "Nganter App", time: "15 min ago", online: true },
    { id: 4, name: "Brandon Philips", project: "Nganter App", time: "1 hr ago", online: false },
];

export default function NotificationDropdown() {
    const [open, setOpen] = useState(false);
    const [hasNew, setHasNew] = useState(true);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const toggleDropdown = () => {
        setOpen((prev) => !prev);
        setHasNew(false);
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={toggleDropdown}
                className="relative flex h-11 w-11 items-center justify-center rounded-full border 
                           border-gray-200 bg-white text-gray-600 transition
                           hover:bg-gray-100 dark:border-gray-800 
                           dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800"
            >
                {hasNew && (
                    <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-orange-400 animate-ping" />
                )}

                <FontAwesomeIcon icon={faBell} className="text-lg" />
            </button>

            {open && (
                <div className="absolute right-0 mt-4 w-[360px] 
                    z-50
                    rounded-2xl border border-gray-200 bg-white 
                    shadow-lg dark:border-gray-800 dark:bg-gray-900">

                    <div className="flex items-center justify-between border-b 
                                    border-gray-100 p-4 dark:border-gray-800">
                        <h5 className="text-lg font-semibold text-gray-800 dark:text-white">
                            Notifications
                        </h5>
                        <button
                            onClick={() => setOpen(false)}
                            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white"
                        >
                            <FontAwesomeIcon icon={faXmark} />
                        </button>
                    </div> 

                    <ul className="max-h-[350px] overflow-y-auto">
                        {NOTIFICATIONS.map((item) => (
                            <NotificationItem key={item.id} item={item} />
                        ))}
                    </ul>

                    <div className="p-3 border-t border-gray-100 dark:border-gray-800">
                        <button
                            className="w-full rounded-lg border border-gray-300 
                                       bg-white py-2 text-sm font-medium 
                                       text-gray-700 hover:bg-gray-50
                                       dark:border-gray-700 dark:bg-gray-800 
                                       dark:text-gray-300"
                        >
                            View All Notifications
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
