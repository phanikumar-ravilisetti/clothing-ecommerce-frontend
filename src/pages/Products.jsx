import axios from "axios";
import { useState, useEffect } from "react";

import ProductCard from "../components/ProductCard";

const Products = () => {

    const [products, setProducts] = useState([]);
    console.log("Products state:", products);
     useEffect(() => {
        try {
            const fetchProducts = async () => {
                const response = await axios.get("http://localhost:5000/api/products");
                setProducts(response.data);
            };
            fetchProducts();
        } catch (error) {
            console.log("Error fetching products:", error);
        }
    }, []);

    return (
        <div>   
            <h1>Products List</h1>
            {products.length === 0 ? (
                <p>No products available.</p>
            ) : (
                <ul>
                    {products.map((eachProduct) => (
                        <ProductCard key={eachProduct.id} product={eachProduct} />
                    ))}
                </ul>
            )}
        </div>
    );
}

export default Products;