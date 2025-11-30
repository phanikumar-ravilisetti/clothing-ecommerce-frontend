import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {  
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <nav style={{display: "flex", justifyContent: "space-between", padding: "10px", borderBottom: "1px solid #ccc"}}>
            <div>
                <button onClick={() => navigate("/")}>Home</button>
                <input type="text" placeholder="Search products..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                <select>
                    <option>T-shirts</option>
                    <option>Hoodies</option>
                    <option>Jeans</option>
                    <option>Dresses</option>
                    <option>Jackets</option>
                </select>
            </div>

            <div>
                <button onClick={() => navigate("/login")}>Login</button>
                <button onClick={() => navigate("/register")}>Register</button>
            </div>
        </nav>
    );
}   

export default Navbar;