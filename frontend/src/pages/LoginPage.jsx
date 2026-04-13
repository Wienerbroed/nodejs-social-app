import { useState, useContext } from "react";
import apiClient from "../api/apiClient";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const [emailAddress, setEmailAddress] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async () => {
        const response = await apiClient.post("/auth/login", {
            emailAddress,
            password
        });

        login(response.data.token);
        navigate("/");
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <div className="bg-white p-6 rounded shadow w-80">
                <h2 className="text-xl mb-4">Login</h2>

                <input className="w-full mb-2 p-2 border"
                    placeholder="Email"
                    onChange={e => setEmailAddress(e.target.value)}
                />

                <input className="w-full mb-4 p-2 border"
                    type="password"
                    placeholder="Password"
                    onChange={e => setPassword(e.target.value)}
                />

                <button className="w-full bg-blue-500 text-white p-2"
                    onClick={handleSubmit}
                >
                    Login
                </button>
            </div>
        </div>
    );
}