import { faCloudArrowUp, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRef, useState } from "react";
import toast from "react-hot-toast";

export default function AvatarUpload({ preview, currentUrl, onChange }) {
    const inputRef = useRef(null);
    const [dragging, setDragging] = useState(false);

    const display = preview || currentUrl;

    const processFile = (file) => {
        if (!file) return;
        if (!file.type.startsWith("image/")) { toast.error("Vui lòng chọn file ảnh."); return; }
        if (file.size > 5 * 1024 * 1024) { toast.error("Ảnh tối đa 5MB."); return; }
        const reader = new FileReader();
        reader.onload = e => onChange(file, e.target.result);
        reader.readAsDataURL(file);
    };

    if (display) return (
        <div className="flex items-center gap-4 p-4 rounded-lg
            border border-slate-200 dark:border-slate-700
            bg-slate-50 dark:bg-slate-800/40">
            <img src={display} alt="avatar"
                className="w-14 h-14 rounded-full object-cover shrink-0
                    ring-2 ring-indigo-200 dark:ring-indigo-700" />
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    {preview ? "Ảnh mới đã chọn" : "Ảnh hiện tại"}
                </p>
                <button type="button" onClick={() => inputRef.current?.click()}
                    className="text-xs text-indigo-500 hover:text-indigo-600 mt-0.5">
                    Đổi ảnh khác
                </button>
            </div>
            {preview && (
                <button type="button"
                    onClick={() => { onChange(null, ""); if (inputRef.current) inputRef.current.value = ""; }}
                    className="w-7 h-7 flex items-center justify-center rounded-full shrink-0
                        bg-red-100 dark:bg-red-900/40 text-red-500
                        hover:bg-red-200 dark:hover:bg-red-900/60 transition-colors">
                    <FontAwesomeIcon icon={faXmark} className="text-xs" />
                </button>
            )}
            <input ref={inputRef} type="file" accept="image/*" className="hidden"
                onChange={e => processFile(e.target.files?.[0])} />
        </div>
    );

    return (
        <div
            onClick={() => inputRef.current?.click()}
            onDrop={(e) => { e.preventDefault(); setDragging(false); processFile(e.dataTransfer.files?.[0]); }}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            className={`w-full flex flex-col items-center justify-center gap-2 py-7 rounded-lg
                border-2 border-dashed cursor-pointer transition-colors
                ${dragging
                    ? "border-indigo-400 bg-indigo-50 dark:bg-indigo-900/20"
                    : "border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 hover:border-indigo-400 hover:bg-indigo-50/50 dark:hover:bg-indigo-900/10"
                }`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors
                ${dragging ? "bg-indigo-100 dark:bg-indigo-900/40" : "bg-slate-200 dark:bg-slate-700"}`}>
                <FontAwesomeIcon icon={faCloudArrowUp}
                    className={`text-lg ${dragging ? "text-indigo-500" : "text-slate-400"}`} />
            </div>
            <div className="text-center">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Kéo thả ảnh vào đây</p>
                <p className="text-xs text-slate-400 mt-0.5">
                    hoặc <span className="text-indigo-500">click để chọn</span> · JPG, PNG, WEBP · tối đa 5MB
                </p>
            </div>
            <input ref={inputRef} type="file" accept="image/*" className="hidden"
                onChange={e => processFile(e.target.files?.[0])} />
        </div>
    );
}