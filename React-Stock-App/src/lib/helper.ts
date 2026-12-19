import type { Product } from "./types";

export const checkStatus = (selectedStatus: string, product: Product) => {

    switch (selectedStatus) {
        case "all":
            return true;
        case "in":
            return product.stock > 0;
        case "low":
            return product.stock > 0 && product.stock < product.reorderThreshold;
        case "out":
            return product.stock === 0;
        default:
            return true;
    }
}


export const sortProducts = (a: Product, b: Product, selectedSorting: string) => {
    // sorting logic
    switch (selectedSorting) {
        case "name-asc":
            return a.name.localeCompare(b.name);
        case "name-desc":
            return b.name.localeCompare(a.name);
        case "price-asc":
            return a.price - b.price;
        case "price-desc":
            return b.price - a.price;
        case "stock-asc":
            return a.stock - b.stock;
        case "stock-desc":
            return b.stock - a.stock;
        default:
            return 0;
    }
}