import type React from "react";
import type { SetStateAction } from "react";

export function Chip({
    text,
    selectedCategory,
    // setSelectedCategory,
    handleSelectCategory
}: {
    text: string;
    selectedCategory: string;
    // setSelectedCategory: React.Dispatch<React.SetStateAction<string>>;
    handleSelectCategory: (value: string) => void;
}) {
    const isActive = selectedCategory === text;
    return (
        <button onClick={() => handleSelectCategory(text)} className={`bg-slate-100 py-1 px-3.5 rounded-xl text-slate-700 hover:text-black hover:bg-slate-300 cursor-pointer text-sm ${isActive ? "bg-slate-900 text-white hover:bg-slate-950 hover:text-white" : ""}`}>
            {text}
        </button>
    );
}