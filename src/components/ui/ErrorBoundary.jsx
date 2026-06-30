import { Component } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTriangleExclamation } from "@fortawesome/free-solid-svg-icons";

export default class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("ErrorBoundary caught an error:", error, errorInfo);
    }

    handleReset = () => {
        this.setState({ hasError: false, error: null });
        this.props.onReset?.();
    };

    render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback({
                    error: this.state.error,
                    resetError: this.handleReset,
                });
            }

            return (
                <div className="min-h-[60vh] flex items-center justify-center">
                    <div className="flex flex-col items-center justify-center gap-4 text-center max-w-md p-6">
                        <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
                            <FontAwesomeIcon
                                icon={faTriangleExclamation}
                                className="text-3xl text-red-500 dark:text-red-400"
                            />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-1">
                                Đã xảy ra lỗi
                            </h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                                {this.state.error?.message || "Vui lòng thử lại sau."}
                            </p>
                        </div>
                        <button
                            onClick={this.handleReset}
                            className="px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
                        >
                            Thử lại
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
