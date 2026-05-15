import { LayoutContext } from "../context/LayoutContext";
import { useContext } from "react";

export function useLayout() {
    const context = useContext(LayoutContext);
    
    if(!context) {
        throw new Error('useLayout must be used inside Layout Provider');
    }

    return context;
}