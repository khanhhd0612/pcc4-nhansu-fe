import img404 from "@/assets/images/error/404.svg"
import img404Dark from "@/assets/images/error/404-dark.svg"
import { Link } from "react-router-dom"
import { useUiStore } from "@/store/uiStore";

export default function NotFoundPage() {
    const { isDark } = useUiStore();
    return (
        <div className={isDark ? "dark bg-gray-900" : ""}>
            <div className="relative z-1 flex min-h-screen flex-col items-center justify-center overflow-hidden p-6">
                <div className="mx-auto w-full max-w-[242px] text-center sm:max-w-[472px]">
                    <h1 className="mb-8 text-title-md font-bold text-gray-800 dark:text-white/90 xl:text-title-2xl">
                        ERROR
                    </h1>

                    <img src={img404} alt="404" className="mx-auto dark:hidden" />
                    <img src={img404Dark} alt="404" className="mx-auto hidden dark:block" />

                    <p className="mb-6 mt-10 text-base text-gray-700 dark:text-gray-400 sm:text-lg">
                        We can’t seem to find the page you are looking for!
                    </p>

                    <Link to="/"
                        className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-5 py-3.5 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
                        Back to Home Page
                    </Link>
                </div>
            </div>
        </div>
    )
}