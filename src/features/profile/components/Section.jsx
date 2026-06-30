import { faPen } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Section({ title, fields, onEdit }) {
    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950 transition">
            <div className="flex flex-col gap-6 lg:flex-row lg:justify-between">

                <div>
                    <h3 className="mb-6 text-lg font-semibold text-gray-800 dark:text-white">
                        {title}
                    </h3>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        {fields.map((item, index) => (
                            <div key={index}>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                                    {item.label}
                                </p>
                                <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
                                    {item.value}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {onEdit && (
                    <button
                        onClick={onEdit}
                        className="flex items-center gap-2 self-start rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 transition"
                    >
                        <FontAwesomeIcon icon={faPen} />
                        Edit
                    </button>
                )}

            </div>
        </div>
    );
}

