export default function StatCard({ label, value, color = "blue", icon }) {
    const colorMap = {
        red: {
            border: "border-red-500",
            text: "text-red-400",
            bg: "bg-red-500/10",
        },
        darkred: {
            border: "border-red-900",
            text: "text-red-700",
            bg: "bg-red-900/20",
        },
        green: {
            border: "border-green-500",
            text: "text-green-400",
            bg: "bg-green-500/10",
        },
        orange: {
            border: "border-orange-400",
            text: "text-orange-400",
            bg: "bg-orange-400/10",
        },
        blue: {
            border: "border-blue-500",
            text: "text-blue-400",
            bg: "bg-blue-500/10",
        },
    };

    const c = colorMap[color] || colorMap.blue;

    return (
        <div className={`rounded-xl border-l-4 ${c.border} ${c.bg} bg-gray-800 p-5 flex flex-col gap-1 shadow-md`}>
            <div className="flex items-center gap-2 mb-1">
                {icon && <span className={`text-xl ${c.text}`}>{icon}</span>}
                <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold">{label}</p>
            </div>
            <p className={`text-3xl font-extrabold ${c.text}`}>
                {value !== null && value !== undefined
                    ? Number(value).toLocaleString("en-US")
                    : "—"}
            </p>
        </div>
    );
}
