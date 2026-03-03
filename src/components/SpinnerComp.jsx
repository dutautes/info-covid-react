import { Spinner } from "flowbite-react";

export default function SpinnerComp({ message = "Memuat data..." }) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[40vh] gap-3">
            <Spinner size="xl" color="info" aria-label="Loading" />
            <p className="text-gray-400 text-sm">{message}</p>
        </div>
    );
}
