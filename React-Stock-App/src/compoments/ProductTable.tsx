import { LayoutGrid } from "lucide-react";
import { CATEGORIES } from "../lib/data";
import { Chip } from "./Chip";
import { Select } from "./Select";
import { useMemo, useState } from "react";
import type { Product } from "../lib/types";
import { checkStatus, sortProducts } from "../lib/helper";
// import { FaEdit, FaTrash } from "react-icons/fa";


const statusOptions = [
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
export function ProductTable({ products }: { products: Product[] }) {
    const [table, setTable] = useState<"grid" | "table">("grid");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedStatus, setSelectedStatus] = useState("all");
    const [selectedSorting, setSelectedSorting] = useState("name-asc");

    // const filteredProducts = useMemo(() => {
    //     // logic
    //     // category filter
    //     const filteredData = products.filter((product) => {
    //         if (selectedCategory === "All") {
    //             return true;
    //         }
    //         return product.category === selectedCategory;
    //     }).filter((product) => {
    //         // status filter
    //         if (selectedStatus === "all") {
    //             return true;
    //         } else if (selectedStatus === "in") {
    //             return product.stock > 0;
    //         } else if (selectedStatus === "low") {
    //             return product.stock > 0 && product.stock < product.reorderThreshold;
    //         } else if (selectedStatus === "out") {
    //             return product.stock === 0;
    //         }
    //         return true;
    //     }).sort((a, b) => {
    //         // sorting logic
    //         if (selectedSorting === "name-asc") {
    //             return a.name.localeCompare(b.name);
    //         } else if (selectedSorting === "name-desc") {
    //             return b.name.localeCompare(a.name);
    //         } else if (selectedSorting === "price-asc") {
    //             return a.price - b.price;
    //         } else if (selectedSorting === "price-desc") {
    //             return b.price - a.price;
    //         } else if (selectedSorting === "stock-asc") {
    //             return a.stock - b.stock;
    //         } else if (selectedSorting === "stock-desc") {
    //             return b.stock - a.stock;
    //         }
    //         return 0;
    //     });

    //     return filteredData;

    // }, [products, selectedCategory, selectedStatus, selectedSorting]);


    const filteredProducts = useMemo(() => {
        // logic
        // category filter
        const filteredData = products.filter((product) => {
            if (selectedCategory === "All") {
                return true && checkStatus(selectedStatus, product);

            } else {
                return product.category === selectedCategory && checkStatus(selectedStatus, product);
            }
        }).sort((a, b) => sortProducts(a, b, selectedSorting));

        return filteredData;

    }, [products, selectedCategory, selectedStatus, selectedSorting]);

    const handleTable = (value: tableType) => {
        setTable(value);
    }

    const handleSelectCategory = (value: string) => {
        setSelectedCategory(value);
    }

    const handleSelectStatus = (value: string) => {
        setSelectedStatus(value);
    }

    const handleSelectSorting = (value: string) => {
        setSelectedSorting(value);
    }


    console.log("filteredProducts", filteredProducts);
    return (
        <div className="bg-slate-50 pb-6 space-y-5">
            <div className="max-w-7xl w-full mx-auto bg-white p-5 rounded-xl">
                <div className="flex justify-between">
                    <div className="flex items-center gap-1.5">
                        {CATEGORIES.map((cat) => <Chip
                            key={cat} text={cat}
                            selectedCategory={selectedCategory}
                            // setSelectedCategory={setSelectedCategory} 
                            handleSelectCategory={handleSelectCategory} />)}
                    </div>
                    <div className="flex gap-2">
                        <Select options={statusOptions} handleCallBack={handleSelectStatus} />
                        <Select options={sortingOptions} handleCallBack={handleSelectSorting} />
                        <div className="bg-slate-100 px-3 py-1 rounded-lg flex border border-indigo-200">
                            <button className={`px-2 py-1 flex gap-2 items-center text-sm rounded-lg  cursor-pointer ${table === "grid" && "bg-white"}`} onClick={() => handleTable("grid")}>
                                <LayoutGrid className="size-3" />Grid</button>
                            <button className={`px-2 py-1 flex gap-2 items-center text-sm rounded-lg  cursor-pointer ${table === "table" && "bg-white"}`} onClick={() => handleTable("table")}>
                                <LayoutGrid className="size-3" />Table</button>
                        </div>
                    </div>
                </div>
                <hr className="border border-slate-100 my-2" />
                <span className="text-slate-500 text-xs">Showing <span className="text-black font-bold">{filteredProducts.length}</span> of <span className="text-black font-bold">{products.length}</span> products</span>
            </div>

            <div className="max-w-7xl w-full mx-auto bg-white rounded-xl border-collapse border border-slate-200 overflow-hidden">
                <table className="table-auto w-full rounded-xl">
                    <thead>
                        <tr className="bg-slate-100 border-b border-slate-200 rounded-xl ">
                            <th className="text-left py-2 px-4 uppercase">SKU</th>
                            <th className="text-left py-2 px-4 uppercase">Product Name</th>
                            <th className="text-left py-2 px-4 uppercase">Category</th>
                            <th className="text-left py-2 px-4 uppercase">Unit Price</th>
                            <th className="text-left py-2 px-4 uppercase">Stock Level</th>
                            <th className="text-left py-2 px-4 uppercase">Status</th>
                            <th className="text-left py-2 px-4 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.map((product) => (
                            <tr key={product.sku} className="border-b border-slate-100 hover:bg-slate-50">
                                <td className="py-2 px-4 text-slate-500">{product.sku}</td>
                                <td className="py-2 px-4">{product.name}</td>
                                <td className="py-2 px-4">{product.category}</td>
                                <td className="py-2 px-4">${product.price.toFixed(2)}</td>
                                <td className="py-2 px-4">{product.stock}</td>
                                <td className="py-2 px-4">
                                    {product.stock === 0 ? (
                                        <span className="bg-red-100 text-red-700 px-2 py-1 rounded-lg text-xs">Out of Stock</span>
                                    ) : product.stock < product.reorderThreshold ? (
                                        <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-lg text-xs">Low Stock</span>
                                    ) : (
                                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-lg text-xs">In Stock</span>
                                    )}
                                </td>
                                <td className="py-2 px-4">
                                    <button className="bg-indigo-600 text-white px-3 py-1 rounded-lg text-sm">Edit</button>
                                    <button className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm ml-2">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}