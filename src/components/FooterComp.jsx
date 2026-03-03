export default function FooterComp() {
    return (
        <footer className="bg-gray-800 border-t border-gray-700 mt-12 py-6 text-center text-sm text-gray-500">
            <p>
                Data dari{" "}
                <a
                    href="https://covidtracking.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:underline"
                >
                    The COVID Tracking Project
                </a>{" "}
                — Data terakhir: Maret 2021
            </p>
            <p className="mt-1">
                ⚠️ Data bersifat arsip, tidak lagi diperbarui secara aktif
            </p>
        </footer>
    );
}
