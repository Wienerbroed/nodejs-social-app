import { useState } from "react";
import apiClient from "../api/apiClient";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        emailAddress: "",
        password: ""
    });

    const handleSubmit = async () => {
        await apiClient.post("/auth/register", formData);
        navigate("/login");
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <div className="bg-white p-6 rounded shadow w-80">
                <h2 className="text-xl mb-4">Register</h2>

                {Object.keys(formData).map(key => (
                    <input
                        key={key}
                        className="w-full mb-2 p-2 border"
                        placeholder={key}
                        onChange={e =>
                            setFormData({ ...formData, [key]: e.target.value })
                        }
                    />
                ))}

                <button className="w-full bg-green-500 text-white p-2"
                    onClick={handleSubmit}
                >
                    Register
                </button>
            </div>
        </div>
    );
}