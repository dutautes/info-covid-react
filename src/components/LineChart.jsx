import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

export default function LineChart({ dailyData, stateCode }) {
    // dailyData: array dari API /states/{code}/daily.json, urutan terbaru duluan
    const sorted = [...dailyData].reverse().slice(-60); // 60 hari terakhir

    const labels = sorted.map((d) => {
        const raw = String(d.date); // 20210307
        return `${raw.slice(4, 6)}/${raw.slice(6, 8)}/${raw.slice(0, 4)}`;
    });

    const positiveData = sorted.map((d) => d.positive || 0);
    const deathData = sorted.map((d) => d.death || 0);
    const hospitalizedData = sorted.map((d) => d.hospitalizedCurrently || 0);

    const data = {
        labels,
        datasets: [
            {
                label: "Kasus Positif",
                data: positiveData,
                borderColor: "#ef4444",
                backgroundColor: "rgba(239,68,68,0.1)",
                fill: true,
                tension: 0.3,
                pointRadius: 0,
                borderWidth: 2,
            },
            {
                label: "Kematian",
                data: deathData,
                borderColor: "#7f1d1d",
                backgroundColor: "rgba(127,29,29,0.1)",
                fill: true,
                tension: 0.3,
                pointRadius: 0,
                borderWidth: 2,
            },
            {
                label: "Dirawat Inap",
                data: hospitalizedData,
                borderColor: "#f97316",
                backgroundColor: "rgba(249,115,22,0.1)",
                fill: true,
                tension: 0.3,
                pointRadius: 0,
                borderWidth: 2,
            },
        ],
    };

    const options = {
        responsive: true,
        interaction: { mode: "index", intersect: false },
        plugins: {
            legend: {
                labels: { color: "#d1d5db", font: { size: 12 } },
            },
            title: {
                display: true,
                text: `Tren Harian — ${stateCode.toUpperCase()} (60 Hari Terakhir)`,
                color: "#f3f4f6",
                font: { size: 14, weight: "bold" },
            },
            tooltip: {
                callbacks: {
                    label: (ctx) =>
                        `${ctx.dataset.label}: ${Number(ctx.parsed.y).toLocaleString("en-US")}`,
                },
            },
        },
        scales: {
            x: {
                ticks: {
                    color: "#9ca3af",
                    maxTicksLimit: 10,
                    maxRotation: 0,
                    font: { size: 10 },
                },
                grid: { color: "rgba(75,85,99,0.3)" },
            },
            y: {
                ticks: {
                    color: "#9ca3af",
                    font: { size: 10 },
                    callback: (v) =>
                        v >= 1000000
                            ? `${(v / 1000000).toFixed(1)}M`
                            : v >= 1000
                            ? `${(v / 1000).toFixed(0)}K`
                            : v,
                },
                grid: { color: "rgba(75,85,99,0.3)" },
            },
        },
    };

    return (
        <div className="bg-gray-800 rounded-xl p-5 shadow-md">
            <Line data={data} options={options} />
        </div>
    );
}
