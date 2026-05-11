import { Outlet, redirect } from "@tanstack/react-router";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import { useAuth } from "../hooks/useAuth";

export default function DashboardLayout() {
    const {userData, loading} = useAuth();

    if(loading) {
        return (
            <div>loading</div>
        );
    }

    if(!userData) {
        throw redirect({ to: "/login"});
    }

    return (
        <div className="flex h-screen" >
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <Topbar/>
                <main className="flex-1 overflow-y-auto p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
