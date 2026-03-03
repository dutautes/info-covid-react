import { NavbarBrand } from "flowbite-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import { HiStatusOnline, HiMenu, HiX } from "react-icons/hi";
import { CovidContext } from "../context/CovidContext";

export default function NavbarComp() {
    const location = useLocation();
    const navigate = useNavigate();
    const { isLoggedIn, handleLogout } = useContext(CovidContext);
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    // Monitor posisi scroll
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    function isActive(path) {
        return location.pathname === path
            ? "text-blue-400 font-bold"
            : "text-gray-300 hover:text-white transition-all";
    }

    function handleLogoutClick() {
        handleLogout();
        navigate("/");
    }

    return (
        <nav 
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex justify-center 
            ${isScrolled ? "pt-4 px-4" : "pt-0 px-0"}`}
        >
            <div 
                className={`transition-all duration-300 w-full flex items-center justify-between px-6 py-3
                ${isScrolled 
                    ? "max-w-5xl bg-[#0a0a0c]/80 backdrop-blur-lg border border-gray-800 rounded-full shadow-2xl" 
                    : "max-w-full bg-gray-900 border-b border-gray-800"
                }`}
            >
                
                {/* Brand / Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <HiStatusOnline className={`h-6 w-6 ${isScrolled ? "text-blue-500" : "text-red-500"}`} />
                    <span className="text-white font-bold text-lg tracking-tight">
                        Info<span className={isScrolled ? "text-blue-500" : "text-red-500"}>COVID</span>
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <Link to="/" className={`text-sm uppercase tracking-wider ${isActive("/")}`}>Dashboard</Link>
                    <Link to="/about" className={`text-sm uppercase tracking-wider ${isActive("/about")}`}>Tentang</Link>
                    {isLoggedIn ? (
                        <button 
                            onClick={handleLogoutClick}
                            className="text-sm uppercase tracking-wider px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors"
                        >
                            Logout
                        </button>
                    ) : (
                        <Link to="/login" className={`text-sm uppercase tracking-wider px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors`}>
                            Login
                        </Link>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button 
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-white p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                    {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
                </button>

                {/* Staggered Mobile Menu (Melayang) */}
                {isOpen && (
                    <div className="md:hidden absolute top-20 left-4 right-4 bg-[#0a0a0c] border border-gray-800 rounded-2xl p-4 flex flex-col gap-2 shadow-2xl animate-in fade-in zoom-in duration-200">
                        <Link 
                            to="/" 
                            onClick={() => setIsOpen(false)}
                            className={`p-4 rounded-xl hover:bg-white/5 transition-all ${isActive("/")}`}
                        >
                            Dashboard
                        </Link>
                        <hr className="border-gray-800 mx-2" />
                        <Link 
                            to="/about" 
                            onClick={() => setIsOpen(false)}
                            className={`p-4 rounded-xl hover:bg-white/5 transition-all ${isActive("/about")}`}
                        >
                            Tentang
                        </Link>
                        <hr className="border-gray-800 mx-2" />
                        {isLoggedIn ? (
                            <button 
                                onClick={() => {
                                    handleLogoutClick();
                                    setIsOpen(false);
                                }}
                                className="p-4 rounded-xl hover:bg-red-500/20 transition-all text-red-400 hover:text-red-300 text-left"
                            >
                                Logout
                            </button>
                        ) : (
                            <Link 
                                to="/login" 
                                onClick={() => setIsOpen(false)}
                                className={`p-4 rounded-xl hover:bg-white/5 transition-all ${isActive("/login")}`}
                            >
                                Login
                            </Link>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
}