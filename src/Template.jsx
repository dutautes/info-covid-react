import { Outlet } from "react-router-dom";
import NavbarComp from "./components/NavbarComp";
import FooterComp from "./components/FooterComp";

export default function Template() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <NavbarComp />
      <main className="flex-1">
        <Outlet />
      </main>
      <FooterComp />
    </div>
  );
}
