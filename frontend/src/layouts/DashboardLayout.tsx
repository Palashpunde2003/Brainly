import { Outlet, redirect } from "@tanstack/react-router";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import { useAuth } from "../hooks/useAuth";
import { LayoutProvider } from "../context/LayoutContext";
import { useLayout } from "../hooks/useLayout";
import UploadContent from "../components/content/UploadContent";
import ChatBox from "../components/chat/ChatBox";

function DashboardContent() {
    const { uploadOpen, chatOpen, closeUpload, closeChat } = useLayout();

    return (
        <div className="flex h-screen" >
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0">
                <Topbar />
                <div className="flex flex-1 overflow-hidden">
                    <main className="flex-1 overflow-y-auto p-6">
                        <Outlet />
                    </main>
                    {chatOpen && <ChatBox onClose={closeChat} />}
                </div>
            </div>
            {uploadOpen && <UploadContent />}
        </div>
    )
}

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
        <LayoutProvider>
            <DashboardContent />
        </LayoutProvider>
        
    )
}
