import {useState, useEffect} from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const ProductDetail = () => {
    const { id } = useParams();
    console.log("Product ID from params:", id);
    const [product, setProduct] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/products/${id}`);
            console.log("Product detail response:", res.data);
            setProduct(res.data);
                return      
            } catch (error) {
                console.log("Error fetching product details:", error);
            }
        };
        fetchProduct();
    }, [id]);   

    return (
        <div>
            <h1>Product Details</h1>
            {product && (
                <div>
                    <h2>{product.name}</h2>
                    <p>{product.description}</p>
                    <p>Price: ${product.price}</p>
                    <img src={product.imageUrl} alt={product.name} style={{ width: "200px", height: "200px" }} />
                    <p>Category: {product.category}</p>
                    <ul>Sizes: {product.sizes.map(size => (<li key={size}>{size}</li>))}</ul>
                    <p>Stock: {product.stock}</p>
                </div>
            )}
        </div>
    );
}

export default ProductDetail;