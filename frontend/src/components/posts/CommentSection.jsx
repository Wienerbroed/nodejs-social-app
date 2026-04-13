import { useState } from "react";
import apiClient from "../../api/apiClient";

export default function CommentSection({ postId }) {
    const [textContent, setTextContent] = useState("");

    const handleComment = async () => {
        await apiClient.post(`/comments/${postId}`, { textContent });
    };

    return (
        <div className="mt-3">
            <input
                className="border p-2 w-full"
                placeholder="Write a comment..."
                onChange={e => setTextContent(e.target.value)}
            />

            <button onClick={handleComment}>Comment</button>
        </div>
    );
}