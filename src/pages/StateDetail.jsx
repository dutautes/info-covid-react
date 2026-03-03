import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import SpinnerComp from "../components/SpinnerComp";
import ErrorComp from "../components/ErrorComp";
import LineChart from "../components/LineChart";
import StatsGrid from "../components/StatsGrid";
import { HiArrowLeft } from "react-icons/hi";

export default function StateDetail() {
    const { code } = useParams();
    const [dailyData, setDailyData] = useState([]);
    const [currentData, setCurrentData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    async function fetchStateData() {
        setLoading(true);
        setError(null);
        try {
            const [dailyRes, currentRes] = await Promise.all([
                fetch(`https://api.covidtracking.com/v1/states/${code}/daily.json`),
                fetch(`https://api.covidtracking.com/v1/states/${code}/current.json`),
            ]);

            if (!dailyRes.ok) throw new Error(`Daily API error: ${dailyRes.status}`);
            if (!currentRes.ok) throw new Error(`Current API error: ${currentRes.status}`);

            const dailyJson = await dailyRes.json();
            const currentJson = await currentRes.json();

            setDailyData(dailyJson);
            setCurrentData(currentJson);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchStateData();
    }, [code]);

    if (loading) return <SpinnerComp message={`Memuat data ${code.toUpperCase()}...`} />;
    if (error) return <ErrorComp message={error} onRetry={fetchStateData} />;

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            {/* Back button */}
            <Link
                to="/"
                className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-6 transition-colors"
            >
                <HiArrowLeft className="w-4 h-4" />
                Kembali ke Dashboard
            </Link>

            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-extrabold text-white">
                    Detail — {code.toUpperCase()}
                </h1>
                <p className="text-gray-400 text-sm mt-1">
                    Data historis dan ringkasan terkini · Sumber: COVID Tracking Project
                </p>
            </div>

            {/* Stat cards (current data) */}
            <div className="mb-8">
                <h2 className="text-md font-semibold text-gray-300 mb-3">Ringkasan Terkini</h2>
                <StatsGrid data={currentData} />
            </div>

            {/* Line chart */}
            {dailyData.length > 0 && (
                <div>
                    <h2 className="text-md font-semibold text-gray-300 mb-3">Grafik Tren Harian</h2>
                    <LineChart dailyData={dailyData} stateCode={code} />
                </div>
            )}
        </div>
    );
}
