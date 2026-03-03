import { createContext, useState, useEffect } from "react";

export const CovidContext = createContext();

export default function CovidProvider({ children }) {
    const [nationalData, setNationalData] = useState(null);
    const [statesData, setStatesData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    async function fetchAllData() {
        setLoading(true);
        setError(null);
        try {
            const [nationalRes, statesRes] = await Promise.all([
                fetch("https://api.covidtracking.com/v1/us/current.json"),
                fetch("https://api.covidtracking.com/v1/states/current.json"),
            ]);

            if (!nationalRes.ok) throw new Error(`National API error: ${nationalRes.status}`);
            if (!statesRes.ok) throw new Error(`States API error: ${statesRes.status}`);

            const nationalJson = await nationalRes.json();
            const statesJson = await statesRes.json();

            setNationalData(nationalJson[0]);
            setStatesData(statesJson);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        
    }, []);

    useEffect(() => {
        fetchAllData();
        // cek user login
        const token = localStorage.getItem("access_token");
        setIsLoggedIn(!!token);
    }, []);

    function handleLogout() {
        localStorage.removeItem("access_token");
        setIsLoggedIn(false);
    }

    return (
        <CovidContext.Provider value={{ nationalData, statesData, loading, error, fetchAllData, isLoggedIn, setIsLoggedIn, handleLogout }}>
            {children}
        </CovidContext.Provider>
    );
}
