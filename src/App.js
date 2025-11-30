import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Register from "./pages/Register";    
import Login from "./pages/Login";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";

const App = () => { 
    return ( 
        <Router>
        <Routes>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Home />} />
            <Route path="/productDetail/:id" element={<ProductDetail />} />
        </Routes>
        </Router>
    );
}

export default App;
