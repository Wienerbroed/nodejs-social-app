import { useState } from "react";
import apiClient from "../../api/apiClient";

export default function PostForm({ onPostCreated }) {
    const [textContent, setTextContent] = useState("");
    const [mediaFiles, setMediaFiles] = useState([]);

    const handleSubmit = async () => {
        const formData = new FormData();
        formData.append("textContent", textContent);

        for (let file of mediaFiles) {
            formData.append("mediaFiles", file);
        }

        await apiClient.post("/posts", formData);
        onPostCreated();
    };

    return (
        <div className="bg-white p-4 rounded shadow mb-4">
            <textarea
                className="w-full border p-2 mb-2"
                placeholder="What's on your mind?"
                onChange={e => setTextContent(e.target.value)}
            />

            <input type="file" multiple onChange={e => setMediaFiles(e.target.files)} />

            <button className="bg-blue-500 text-white px-4 py-2 mt-2"
                onClick={handleSubmit}
            >
                Post
            </button>
        </div>
    );
}