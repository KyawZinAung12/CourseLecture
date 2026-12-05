import { INITIAL_PRODUCTS } from "./lib/data"
import { useState } from "react";
import { Navbar } from "./compoments/Navbar";
import { Summary } from "./compoments/Summary";
import { ProductTable } from "./compoments/ProductTable";

function App() {

  const [products , setProducts] = useState(INITIAL_PRODUCTS);

  
  return (
    <div>
      <Navbar />

      <Summary products={products} />
      <ProductTable products={products}/>
    </div>
  )
}

export default App
