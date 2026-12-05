import { Boxes, CircleX, DollarSign, TriangleExclamationPoint } from "lucide-react";
import { Card } from "./Card";
import type { Product } from "../lib/types";
import { ProductTable } from "./ProductTable";

type Props = {
    products: Product[]
}

export function Summary({ products }: Props) {

    const totalInventoryAmount = products.reduce((pv, cv) => {
        const totalAmount = cv.stock * cv.price;
        return totalAmount + pv;
    }, 0);


    const lowStockItems = products.filter((item) => item.stock < item.reorderThreshold && item.stock > 0);


    const outOfStock = products.filter((item) => item.stock === 0);

    return (
        <div className="bg-slate-50 py-6">
            <div className="max-w-7xl w-full m-auto grid grid-cols-4 gap-4">
                {/* card */}
                {/* <div className="flex flex-col bg-white rounded-xl shadow p-5 border border-slate-200 gap-4">
            <div className="flex justify-between items-center">
              <h2 className="text-slate-500 text-2 font-bold">Total Catalog SKUs</h2>
              <button className="bg-indigo-100 text-indigo-700 p-3 rounded-xl">
                <Boxes className="size-4"/>
              </button>
            </div>
            <div>
              <span className="text-2xl font-bold">9</span>
              <span className="ml-2.5 text-sm text-slate-500">active products</span>
            </div>
            
          </div> */}
                <Card
                    title="Total Catalog SKUs"
                    icon={
                        <button className="bg-indigo-100 text-indigo-700 p-3 rounded-xl">
                            <Boxes className="size-4" />
                        </button>
                    }
                    value={products.length}
                    label={
                        <span className="ml-2.5 text-sm text-slate-500">active products</span>
                    }
                />
                <Card
                    title="Total Inventory Value"
                    icon={
                        <button className="bg-emerald-100 text-emerald-700 p-3 rounded-xl">
                            <DollarSign className="size-4" />
                        </button>
                    }
                    value={`$ ${totalInventoryAmount.toFixed(2)}`}
                    label={
                        <span className="ml-2.5 text-sm text-emerald-600">retail valuation</span>
                    }
                />
                <Card
                    title="Low Stock Alerts"
                    icon={
                        <button className="bg-amber-100 text-amber-700 p-3 rounded-xl">
                            <TriangleExclamationPoint className="size-4" />
                        </button>
                    }
                    value={lowStockItems.length}
                    label={
                        <span className="ml-2.5 text-sm text-amber-600">at or below threshold</span>
                    }
                />
                <Card
                    title="Out of Stock Items"
                    icon={
                        <button className="bg-rose-100 text-rose-700 p-3 rounded-xl">
                            <CircleX className="size-4" />
                        </button>
                    }
                    value={outOfStock.length}
                    label={
                        <span className="ml-2.5 text-sm text-rose-600">requires restock</span>
                    }
                />
            </div>

        </div>
    )
}