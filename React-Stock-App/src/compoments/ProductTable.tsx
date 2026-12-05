import { LayoutGrid } from "lucide-react";
import { CATEGORIES } from "../lib/data";
import { Chip } from "./Chip";
import { Select } from "./Select";
import { useState } from "react";
import type { Product } from "../lib/types";


const categoryOptions = [
    {
        label: "All Status",
        value: "all"
    },
    {
        label: "In Stock",
        value: "in"
    },
    {
        label: "Low Stock",
        value: "low"
    },
    {
        label: "Out of Stock",
        value: "out"
    }
]


const sortingOptions = [
    {
        label: "Name : A - Z",
        value: "name-asc"
    },
    {
        label: "Name : Z - A",
        value: "name-desc"
    },
    {
        label: "Price : Low - High",
        value: "price-asc"
    },
    {
        label: "Price : High - Low",
        value: "price-desc"
    },
    {
        label: "Stock : Low - High",
        value: "stock-asc"
    },
    {
        label: "Stock : High - Low",
        value: "stock-desc"
    }

]
type tableType = "grid" | "table";
export function ProductTable({products} : {products : Product[]} ) {
    const [table, setTable] = useState<"grid" | "table">("grid");

    const handleTable = (value: tableType) => {
        setTable(value);
    }
    return (
        <div className="bg-slate-50 py-6">
            <div className="max-w-7xl w-full m-auto bg-white p-5 rounded-xl ">
                <div className="flex justify-between">
                    <div className="flex items-center gap-1.5">
                        {CATEGORIES.map((cat) => <Chip key={cat} text={cat} />)}
                    </div>
                    <div className="flex gap-2">
                        <Select options={categoryOptions} />
                        <Select options={sortingOptions} />
                        <div className="bg-slate-100 px-3 py-1 rounded-lg flex border border-indigo-200">
                            <button className={`px-2 py-1 flex gap-2 items-center text-sm rounded-lg  cursor-pointer ${table === "grid" && "bg-white"}`} onClick={() => handleTable("grid")}>
                                <LayoutGrid className="size-3" />Grid</button>
                            <button className={`px-2 py-1 flex gap-2 items-center text-sm rounded-lg  cursor-pointer ${table === "table" && "bg-white"}`} onClick={() => handleTable("table")}>
                                <LayoutGrid className="size-3" />Table</button>
                        </div>
                    </div>
                </div>
                <hr className="border border-slate-100 my-2" />
                <span className="text-slate-500 text-xs">Showing <span className="text-black font-bold">9</span> of <span className="text-black font-bold">{products.length}</span> products</span>
            </div>
        </div>
    )
}