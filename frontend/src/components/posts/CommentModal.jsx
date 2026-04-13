import { useState } from "react";
import apiClient from "../../api/apiClient";

export default function CommentModal({ post, onClose }) {
    const [textContent, setTextContent] = useState("");

    const handleComment = async () => {
        await apiClient.post(`/comments/${post._id}`, { textContent });
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white w-96 p-4 rounded-xl">
                <h2 className="font-bold mb-3">Comments</h2>

                <div className="max-h-60 overflow-y-auto mb-3">
                    {post.comments?.map(c => (
                        <p key={c._id}>{c.textContent}</p>
                    ))}
                </div>

                <input
                    className="w-full border p-2 mb-2"
                    placeholder="Write a comment..."
                    onChange={e => setTextContent(e.target.value)}
                />

                <div className="flex justify-between">
                    <button onClick={onClose}>Close</button>
                    <button onClick={handleComment}>Post</button>
                </div>
            </div>
        </div>
    );
}