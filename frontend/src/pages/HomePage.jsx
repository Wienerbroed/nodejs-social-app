import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import PostCard from "../components/posts/PostCard";
import PostModal from "../components/posts/PostModal";
import Skeleton from "../components/ui/Skeleton";

export default function HomePage() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [openModal, setOpenModal] = useState(false);

    const fetchPosts = async () => {
        setLoading(true);
        const res = await apiClient.get("/posts");
        setPosts(res.data);
        setLoading(false);
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    return (
        <div>
            <button
                className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
                onClick={() => setOpenModal(true)}
            >
                Create Post
            </button>

            {loading
                ? Array(3).fill().map((_, i) => <Skeleton key={i} />)
                : posts.map(post => (
                    <PostCard key={post._id} post={post} onLike={fetchPosts} />
                ))
            }

            {openModal && (
                <PostModal onClose={() => setOpenModal(false)} refresh={fetchPosts} />
            )}
        </div>
    );
}