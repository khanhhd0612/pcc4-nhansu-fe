import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { Toaster } from "react-hot-toast";


export default function App() {
    if (localStorage.getItem("darkMode") === "true") {
        document.documentElement.classList.add("dark");
    }
    return (
        <>
            <Toaster
                position="bottom-right"
                containerStyle={{ zIndex: 9999 }}
                toastOptions={{
                    className:
                        "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-2xl shadow-xl px-4 py-3 text-sm",
                    success: {
                        className:
                            "bg-white dark:bg-slate-800 border border-green-200 dark:border-green-700 text-green-600 dark:text-green-400 rounded-2xl shadow-xl px-4 py-3 text-sm",
                    },
                    error: {
                        className:
                            "bg-white dark:bg-slate-800 border border-red-200 dark:border-red-700 text-red-600 dark:text-red-400 rounded-2xl shadow-xl px-4 py-3 text-sm",
                    },
                    loading: {
                        className:
                            "bg-white dark:bg-slate-800 border border-blue-200 dark:border-blue-700 text-blue-600 dark:text-blue-400 rounded-2xl shadow-xl px-4 py-3 text-sm",
                    },
                }}
            />
            <RouterProvider router={router} />
        </>
    )

}