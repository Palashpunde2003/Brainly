import { Outlet } from "@tanstack/react-router";
import LandingHeader from "../components/layout/LandingHeader";
import Footer from "../components/layout/Footer";

export default function PublicLayout() {
    return (
        <>
            <LandingHeader />
            <Outlet />
            <Footer />
        </>
    )
}