import { HiInformationCircle, HiGlobe, HiCode, HiDatabase } from "react-icons/hi";

export default function About() {
    const techStack = [
        { name: "React 19 + Vite", desc: "Framework & build tool utama" },
        { name: "React Router DOM", desc: "Client-side routing" },
        { name: "Context API", desc: "Global state management" },
        { name: "Fetch API", desc: "HTTP requests tanpa library eksternal" },
        { name: "Tailwind CSS", desc: "Utility-first styling" },
        { name: "Flowbite React", desc: "UI component library" },
        { name: "Chart.js", desc: "Visualisasi data time-series" },
    ];

    return (
        <div className="max-w-3xl mx-auto px-4 py-10">
            {/* Header */}
            <div className="mb-8 flex items-start mt-8 gap-4">
                <HiInformationCircle className="text-blue-400 w-10 h-10 shrink-0 mt-1" />
                <div>
                    <h1 className="text-3xl font-extrabold text-white">Tentang Project</h1>
                    <p className="text-gray-400 mt-1 text-sm">
                        InfoCOVID — Dashboard Data COVID-19 Amerika Serikat
                    </p>
                </div>
            </div>

            {/* Deskripsi */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 mb-6">
                <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                    <HiGlobe className="text-blue-400" /> Deskripsi Project
                </h2>
                <p className="text-gray-300 text-sm leading-6">
                    InfoCOVID adalah dashboard visualisasi data pandemi COVID-19 di Amerika
                    Serikat. Project ini menampilkan statistik nasional dan per-state seperti
                    jumlah kasus positif, kematian, pemulihan, dan pasien rawat inap beserta
                    tren historis dalam bentuk grafik interaktif.
                </p>
                <p className="text-gray-400 text-sm mt-3 leading-6">
                    Konsep tampilan terinspirasi dari dashboard publik seperti{" "}
                    <a
                        href="https://kawalcovid19.id"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:underline"
                    >
                        kawalcovid19.id
                    </a>
                    . Data bersifat arsip (terakhir diperbarui Maret 2021) dari{" "}
                    <a
                        href="https://covidtracking.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:underline"
                    >
                        The COVID Tracking Project
                    </a>
                    .
                </p>
            </div>

            {/* Sumber data */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 mb-6">
                <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                    <HiDatabase className="text-green-400" /> Sumber Data
                </h2>
                <ul className="text-sm text-gray-300 space-y-2">
                    <li>
                        <span className="text-gray-400">Nasional:</span>{" "}
                        <code className="text-blue-300 text-xs bg-gray-700 px-1 py-0.5 rounded">
                            GET /v1/us/current.json
                        </code>
                    </li>
                    <li>
                        <span className="text-gray-400">Semua State:</span>{" "}
                        <code className="text-blue-300 text-xs bg-gray-700 px-1 py-0.5 rounded">
                            GET /v1/states/current.json
                        </code>
                    </li>
                    <li>
                        <span className="text-gray-400">Historis State:</span>{" "}
                        <code className="text-blue-300 text-xs bg-gray-700 px-1 py-0.5 rounded">
                            GET /v1/states/{"code"}/daily.json
                        </code>
                    </li>
                </ul>
            </div>

            {/* Tech stack */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <HiCode className="text-purple-400" /> Tech Stack
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {techStack.map((t) => (
                        <div key={t.name} className="flex items-start gap-3">
                            <span className="mt-1 w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                            <div>
                                <p className="text-sm font-semibold text-white">{t.name}</p>
                                <p className="text-xs text-gray-400">{t.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
