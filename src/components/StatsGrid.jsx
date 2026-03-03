import StatCard from "./StatCard";
import { HiHeart, HiX, HiEmojiHappy, HiOfficeBuilding } from "react-icons/hi";

export default function StatsGrid({ data }) {
    if (!data) return null;

    const stats = [
        {
            label: "Total Positif",
            value: data.positive,
            color: "red",
            icon: <HiHeart />,
        },
        {
            label: "Total Kematian",
            value: data.death,
            color: "darkred",
            icon: <HiX />,
        },
        {
            label: "Total Pulih",
            value: data.recovered,
            color: "green",
            icon: <HiEmojiHappy />,
        },
        {
            label: "Dirawat Inap",
            value: data.hospitalized,
            color: "orange",
            icon: <HiOfficeBuilding />,
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s) => (
                <StatCard
                    key={s.label}
                    label={s.label}
                    value={s.value}
                    color={s.color}
                    icon={s.icon}
                />
            ))}
        </div>
    );
}
