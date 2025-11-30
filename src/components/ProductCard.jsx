const {useNavigate} = require("react-router-dom");

const ProductCard = ({ product }) => {
    const navigate = useNavigate();
    return (
        <li style={{ border: "1px solid #ccc", padding: "16px", margin: "16px", borderRadius: "8px" }}>
            <h2>{product.name}</h2> 
            <p>{product.description}</p>
            <p>Price: ${product.price}</p>
            <img src={product.imageUrl} alt={product.name} style={{ width: "100px", height: "100px" }} />
            <p>Category: {product.category}</p>
            <ul>
                {product.sizes.map((size, index) => (
                    <li key={index}>{size}</li>
                ))}
            </ul>
            <p>Stock: {product.stock}</p>
            <button onClick={() => navigate(`/productDetail:${product._id}`)}>View Product</button>
            <button>Add to Cart</button>
        </li>
    );
}

export default ProductCard;