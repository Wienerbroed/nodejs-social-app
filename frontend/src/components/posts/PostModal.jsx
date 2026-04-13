import { useState } from "react";
import apiClient from "../../api/apiClient";

export default function PostModal({ onClose, refresh }) {
    const [textContent, setTextContent] = useState("");
    const [files, setFiles] = useState([]);
    const [previewUrls, setPreviewUrls] = useState([]);

    const handleFiles = (event) => {
        const selected = Array.from(event.target.files);
        setFiles(selected);

        const previews = selected.map(file => URL.createObjectURL(file));
        setPreviewUrls(previews);
    };

    const handleSubmit = async () => {
        const formData = new FormData();
        formData.append("textContent", textContent);

        files.forEach(file => formData.append("mediaFiles", file));

        await apiClient.post("/posts", formData);
        refresh();
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-6 rounded-xl w-96">
                <h2 className="font-bold mb-4">Create Post</h2>

                <textarea
                    className="w-full border p-2 mb-2"
                    onChange={e => setTextContent(e.target.value)}
                />

                <input type="file" multiple onChange={handleFiles} />

                <div className="grid grid-cols-3 gap-2 mt-2">
                    {previewUrls.map(url => (
                        <img key={url} src={url} className="rounded" />
                    ))}
                </div>

                <div className="flex justify-between mt-4">
                    <button onClick={onClose}>Cancel</button>
                    <button onClick={handleSubmit}>Post</button>
                </div>
            </div>
        </div>
    );
}