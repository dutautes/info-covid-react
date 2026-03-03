import { useContext, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { CovidContext } from "./context/CovidContext";
import SpinnerComp from "./components/SpinnerComp";
import ErrorComp from "./components/ErrorComp";
import StatsGrid from "./components/StatsGrid";
import StateDropdown from "./components/StateDropdown";
import { HiExternalLink, HiSearch, HiChevronLeft, HiChevronRight } from "react-icons/hi";

export default function App() {
    const { nationalData, statesData, loading, error, fetchAllData } = useContext(CovidContext);
    const [searchParams] = useSearchParams();
    const selectedState = searchParams.get("state") || "";

    // --- State untuk Search & Pagination ---
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    if (loading) return <SpinnerComp message="Memuat data COVID-19..." />;
    if (error) return <ErrorComp message={error} onRetry={fetchAllData} />;

    const activeData = selectedState
        ? statesData.find((s) => s.state === selectedState) || null
        : nationalData;

    const pageTitle = selectedState
        ? `Statistik — ${selectedState}`
        : "Statistik Nasional (Amerika Serikat)";

    // --- Logika Filtering & Pagination ---
    const filteredStates = statesData.filter((s) =>
        s.state.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.ceil(filteredStates.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentRows = filteredStates.slice(indexOfFirstItem, indexOfLastItem);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1); // Reset ke hal 1 saat mengetik
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 ">
            {/* Header */}
            <div className="mb-8 mt-8">
                <h1 className="text-3xl font-extrabold text-white mb-1">Dashboard COVID-19</h1>
                <p className="text-gray-400 text-sm">
                    Data dari The COVID Tracking Project · Terakhir diperbarui: Maret 2021
                </p>
            </div>

            {/* Filter dropdown */}
            <div className="bg-gray-800 rounded-xl p-4 mb-6 flex flex-wrap items-center justify-between gap-3 border border-gray-700">
                <StateDropdown />
                {selectedState && (
                    <Link
                        to={`/state/${selectedState.toLowerCase()}`}
                        className="flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                    >
                        Lihat Grafik Detail <HiExternalLink className="w-4 h-4" />
                    </Link>
                )}
            </div>

            <h2 className="text-lg font-bold text-gray-200 mb-4">{pageTitle}</h2>

            {/* Stat Cards */}
            {activeData ? <StatsGrid data={activeData} /> : (
                <p className="text-gray-500 text-sm">Data tidak ditemukan.</p>
            )}

            {/* Tabel Section */}
            <div className="mt-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
                    <h2 className="text-lg font-bold text-gray-200">Ringkasan Per State</h2>
                    
                    {/* Input Search */}
                    <div className="relative w-full md:w-64">
                        <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input 
                            type="text"
                            placeholder="Cari state..."
                            className="w-full bg-gray-900 border border-gray-700 text-white text-sm rounded-lg pl-10 pr-4 py-2 focus:ring-blue-500 focus:border-blue-500"
                            value={searchTerm}
                            onChange={handleSearch}
                        />
                    </div>
                </div>

                <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-gray-400 uppercase bg-gray-700/50">
                                <tr>
                                    <th className="px-4 py-3">State</th>
                                    <th className="px-4 py-3 text-red-400">Positif</th>
                                    <th className="px-4 py-3 text-red-600">Kematian</th>
                                    <th className="px-4 py-3 text-green-400">Pulih</th>
                                    <th className="px-4 py-3 text-orange-400">Dirawat</th>
                                    <th className="px-4 py-3">Detail</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-700">
                                {currentRows.map((s) => (
                                    <tr
                                        key={s.state}
                                        className={`hover:bg-gray-700/40 transition-colors ${
                                            s.state === selectedState ? "bg-blue-900/30" : ""
                                        }`}
                                    >
                                        <td className="px-4 py-3 font-bold text-white">{s.state}</td>
                                        <td className="px-4 py-3 text-red-400">{s.positive?.toLocaleString() || "—"}</td>
                                        <td className="px-4 py-3 text-red-600">{s.death?.toLocaleString() || "—"}</td>
                                        <td className="px-4 py-3 text-green-400">{s.recovered?.toLocaleString() || "—"}</td>
                                        <td className="px-4 py-3 text-orange-400">{s.hospitalized?.toLocaleString() || "—"}</td>
                                        <td className="px-4 py-3">
                                            <Link to={`/state/${s.state.toLowerCase()}`} className="text-blue-400 hover:underline text-xs">
                                                Grafik →
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination Controls */}
                    <div className="px-4 py-3 border-t border-gray-700 flex items-center justify-between bg-gray-800/50">
                        <span className="text-xs text-gray-400">
                            Halaman <span className="text-white font-medium">{currentPage}</span> dari <span className="text-white font-medium">{totalPages || 1}</span>
                        </span>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className="p-1.5 rounded-md border border-gray-700 text-gray-400 hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                                <HiChevronLeft size={20} />
                            </button>
                            <button
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages || totalPages === 0}
                                className="p-1.5 rounded-md border border-gray-700 text-gray-400 hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                                <HiChevronRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}