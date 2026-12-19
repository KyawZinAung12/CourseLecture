import { Moon, Package, Plus, Search } from "lucide-react";

export function Navbar() {
    return (
        <div className="border-b border-slate-200">
            {/* Navbar */}
            <div className="max-w-7xl w-full m-auto py-3 flex justify-between">
                {/* left side */}
                <div className="flex gap-4">
                    <button className="bg-indigo-600 p-3 justify-items-center text-white rounded-xl">
                        <Package />
                    </button>
                    <div>
                        {/* title */}
                        <p className="flex gap-2 items-center">
                            <span className="font-bold text-lg">StockPulse</span>
                            <span className="bg-indigo-100 text-indigo-700 text-xs px-1.5 py-0.5 rounded-lg">v1.0</span>
                        </p>
                        <p className="text-slate-500 text-sm">
                            React + TypeScript + Tailwind CSS v4 Capstone Architecture
                        </p>
                    </div>
                </div>
                {/* right side */}
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3 relative">
                        <Search className="absolute size-4 text-slate-500 left-3" />
                        <input type="text" placeholder="Search product or SKU... " className="border border-slate-200 py-2 pl-10 pr-30 rounded-xl bg-slate-50 focus:outline-none text-sm focus:border-indigo-400" />
                    </div>
                    <button className="p-2.5 border border-slate-300 rounded-xl duration-300 hover:bg-slate-100 cursor-pointer">
                        <Moon className="size-4" />
                    </button>
                    <button className="flex items-center px-3 py-1.5 gap-2 bg-indigo-600 duration-300 rounded-xl text-white hover:bg-indigo-500 cursor-pointer">
                        <Plus className="size-4" />Add Product
                    </button>
                </div>
            </div>
        </div>
    )
}