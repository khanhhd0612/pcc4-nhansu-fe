import Button from "@/components/ui/Button";

export default function ModalOverlay({ title, onClose, children }) {
    return (
        <div className="fixed inset-0 bg-black/50 dark:bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl w-full max-w-md shadow-xl" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
                    <span className="font-semibold text-slate-800 dark:text-white">{title}</span>
                    <Button variant="red" onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-lg leading-none transition-colors">X</Button>
                </div>
                <div className="p-5 flex flex-col gap-4">{children}</div>
            </div>
        </div>
    );
}