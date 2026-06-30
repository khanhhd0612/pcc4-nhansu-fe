import { Suspense } from "react";
import LoadingState from "./LoadingState";

export function withSuspense(WrappedComponent, { fallback, text = "Đang tải..." } = {}) {
    return function SuspendedComponent(props) {
        return (
            <Suspense fallback={fallback || <LoadingState fullScreen text={text} />}>
                <WrappedComponent {...props} />
            </Suspense>
        );
    };
}

export function AsyncDataView({
    data,
    isLoading,
    error,
    onRetry,
    loadingText = "Đang tải...",
    errorText = "Đã xảy ra lỗi",
    children,
}) {
    if (isLoading) {
        return <LoadingState fullScreen text={loadingText} />;
    }

    if (error) {
        return (
            <LoadingState fullScreen>
                <div className="flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-400">
                    <p className="text-sm">{errorText}</p>
                    {onRetry && (
                        <button onClick={onRetry} className="text-xs text-indigo-500 hover:underline">
                            Thử lại
                        </button>
                    )}
                </div>
            </LoadingState>
        );
    }

    return children(data);
}
