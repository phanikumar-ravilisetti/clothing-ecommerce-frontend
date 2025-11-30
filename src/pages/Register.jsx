import {useState} from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    }); 

    const [errors, setErrors] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [successMessage, setSuccessMessage] = useState("");

    const validateField = (field, value) => { 
            switch (field) {
                case "name":
                    return value.length < 3 ? "Name must be at least 3 characters long." : "";
                case "email":
                    if (!value) return "Email is required.";
                    if (!emailRegex.test(value)) return "Please enter a valid email.";
                    return "";
                case "password":    
                     if (!value) return "Password is required.";
                        if (value.length < 6) return "Password must be at least 6 characters long.";    
                    return "";
                default:
                    return "";
            }    
    }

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

    const isFomValid = () => {
        const nameError = validateField("name", formData.name);
        const emailError = validateField("email", formData.email);
        const passwordError = validateField("password", formData.password);

        setErrors({
            name: nameError,
            email: emailError,
            password: passwordError,
        });
        return !nameError && !emailError && !passwordError;
    }   


    const submitForm =  async (e) => {
        e.preventDefault();
        setSuccessMessage("");
        setErrors({
            name: "",
            email: "",
            password: "",
        });

        if (!isFomValid()) {
            return;
        }

        try {   
            const response = await axios.post("http://localhost:5000/api/auth/register", formData, {
                headers: {
                    "Content-Type": "application/json",
                },
            });

            const data = response.data;

            setSuccessMessage(data.message || "Registration successful! You can now log in.");
            setFormData({
                name: "",
                email: "",
                password: "",
            });
            navigate("/login");

        } catch (error) {
            console.log("Registeration error:", error);
            setErrors(prevErrors => ({
                ...prevErrors,
                email: error.response?.data?.message || "Registration failed. Please try again.",
            }));
        }
        
    };

    return (
        <form onSubmit={submitForm} style={{display: "flex", flexDirection: "column", width: "300px", margin: "0 auto"}} >
            <h1>Register Page</h1>
            <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="name"
            />
            {errors.name && <span style={{color: "red"}}>{errors.name}</span>}

            <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
            />
            {errors.email && <span style={{color: "red"}}>{errors.email}</span>}

            <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
            />
            {errors.password && <span style={{color: "red"}}>{errors.password}</span>}

            {successMessage && <span style={{color: "green"}}>{successMessage}</span>}

            <button type="submit">Register</button>
        </form>
    );
};

export default Register;