import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


const Login = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [errors, setErrors] = useState({
        email: "",
        password: "",
    });

    const [successMessage, setSuccessMessage] = useState("");

const validateField = (field, value) => { 
        switch (field) {
            case "email":   
                if (!value) return "Email is required.";
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) return "Please enter a valid email.";
                return "";
            case "password":    
                 if (!value) return "Password is required.";
                    if (value.length < 6) return "Password must be at least 6 characters long.";    
                return "";
            default:
                return "";
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });

        setErrors({ 
            ...errors,
            [name]: validateField(name, value),
        });
    };

    const isFormValid = () => {
        const emailError = validateField("email", formData.email);
        const passwordError = validateField("password", formData.password);

        setErrors({
            email: emailError,
            password: passwordError,
        });

        return !emailError && !passwordError;
    };

    const submitForm = async (e) => {
        e.preventDefault();
        setErrors({
            email: "",
            password: "",
        });

        if (!isFormValid()) {
            return;
        }

        try {
        const response = await axios.post("http://localhost:5000/api/auth/login", formData, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
        }); 

        const fetchData = response.data;
        console.log("Login successful:", fetchData);

        alert("Login successful!");
        setSuccessMessage("Login successful! Redirecting to home page...");
        navigate("/");  
    } catch (error) {
        console.log("Login error:", error);
        setErrors(prevErrors => ({
            ...prevErrors,
            email: error.response?.data?.message || "Invalid username. Please try again.",
            password: error.response?.data?.message || "Invalid password. Please try again.",
        }));
    }
}

    return (
        <div>
            <h1>Login Page</h1>
            <form onSubmit={submitForm} style={{display: "flex", flexDirection: "column", width: "300px"}}>
              
                <input type="email" placeholder="Email" value={formData.email} onChange={handleChange} name="email" />
                {errors.email && <span style={{color: "red"}}>{errors.email}</span>}
                
                <input type="password" placeholder="Password" value={formData.password} onChange={handleChange} name="password" />
                {errors.password && <span style={{color: "red"}}>{errors.password}</span>}
                
                <button type="submit">Login</button>  
                {successMessage && <span style={{color: "green"}}>{successMessage}</span>}  
            </form>
        </div>
    );
}   

export default Login;