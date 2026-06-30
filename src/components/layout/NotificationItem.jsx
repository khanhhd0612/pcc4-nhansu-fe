export default function NotificationItem({ item }) {
    const initials = item.name.split(" ").map(w => w[0]).slice(0, 2).join("");
    return (
        <li>
            <a className="flex gap-3 rounded-lg border-b border-gray-100 px-4.5 py-3 hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-white/5" href="#">
                <span className="relative z-1 block h-10 w-10 shrink-0 rounded-full bg-brand-100 dark:bg-brand-500/20 flex items-center justify-center text-brand-600 dark:text-brand-400 font-semibold text-sm">
                    {initials}
                    <span className={`absolute right-0 bottom-0 z-10 h-2.5 w-2.5 rounded-full border-[1.5px] border-white dark:border-gray-900 ${item.online ? "bg-success-500" : "bg-error-500"}`} />
                </span>
                <span className="block">
                    <span className="text-theme-sm mb-1.5 block text-gray-500 dark:text-gray-400">
                        <span className="font-medium text-gray-800 dark:text-white/90">{item.name}</span>
                        {" "}requests permission to change{" "}
                        <span className="font-medium text-gray-800 dark:text-white/90">Project - {item.project}</span>
                    </span>
                    <span className="text-theme-xs flex items-center gap-2 text-gray-500 dark:text-gray-400">
                        <span>Project</span>
                        <span className="h-1 w-1 rounded-full bg-gray-400" />
                        <span>{item.time}</span>
                    </span>
                </span>
            </a>
        </li>
    );
}