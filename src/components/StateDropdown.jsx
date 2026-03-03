import { useSearchParams, useNavigate } from "react-router-dom";
import US_STATES from "../data/usStates";

export default function StateDropdown() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const selectedState = searchParams.get("state") || "";

    function handleChange(e) {
        const value = e.target.value;
        if (value) {
            navigate(`/?state=${value}`);
        } else {
            navigate("/");
        }
    }

    return (
        <div className="flex items-center gap-3">
            <label htmlFor="state-select" className="text-sm text-gray-400 whitespace-nowrap">
                Filter State:
            </label>
            <select
                id="state-select"
                value={selectedState}
                onChange={handleChange}
                className="bg-gray-700 border border-gray-600 text-gray-200 text-sm rounded-lg
                           focus:ring-blue-500 focus:border-blue-500 px-3 py-2 min-w-[180px]
                           hover:border-gray-500 transition-colors"
            >
                <option value="">🇺🇸 Semua — Nasional</option>
                {US_STATES.map((s) => (
                    <option key={s.code} value={s.code}>
                        {s.code} — {s.name}
                    </option>
                ))}
            </select>
        </div>
    );
}
