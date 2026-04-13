import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";

export default function ProfilePage() {
    const [profile, setProfile] = useState({});

    useEffect(() => {
        apiClient.get("/users/me").then(res => setProfile(res.data));
    }, []);

    const handleSave = async () => {
        await apiClient.put("/users/me", profile);
    };

    return (
        <div className="max-w-2xl mx-auto mt-6">
            <div className="bg-white p-6 shadow rounded">
                <h2 className="text-xl mb-4">My Profile</h2>

                <input className="w-full mb-2 p-2 border"
                    placeholder="Workplace"
                    value={profile.workplace || ""}
                    onChange={e => setProfile({...profile, workplace: e.target.value})}
                />

                <button className="bg-green-500 text-white px-4 py-2"
                    onClick={handleSave}
                >
                    Save
                </button>
            </div>
        </div>
    );
}