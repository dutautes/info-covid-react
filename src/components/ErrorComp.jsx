import { HiExclamationCircle } from "react-icons/hi";

export default function ErrorComp({ message, onRetry }) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4 text-center px-4">
            <HiExclamationCircle className="w-16 h-16 text-red-500" />
            <h2 className="text-xl font-bold text-red-400">Gagal Memuat Data</h2>
            <p className="text-gray-400 max-w-md text-sm">{message}</p>
            {onRetry && (
                <button
                    onClick={onRetry}
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-colors"
                >
                    Coba Lagi
                </button>
            )}
        </div>
    );
}
