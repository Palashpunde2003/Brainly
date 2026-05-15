import { createContext, useContext, useState } from "react";

interface LayoutContextType {
    uploadOpen: boolean
    chatOpen: boolean
    openUpload: () => void
    closeUpload: () => void
    toggleChat: () => void
    closeChat: () => void
}

export const LayoutContext = createContext<LayoutContextType | null>(null);

export function LayoutProvider({ children }: { children: React.ReactNode }) {
    const [uploadOpen, setUploadOpen] = useState(false);
    const [chatOpen, setChatOpen] = useState(false);

    return (
        <LayoutContext.Provider value={{
            uploadOpen,
            chatOpen,
            openUpload: () => setUploadOpen(true),
            closeUpload: () => setUploadOpen(false),
            toggleChat: () => setChatOpen(c => !c),
            closeChat: () => setChatOpen(false),
        }}>
            {children}
        </LayoutContext.Provider>
    )
};