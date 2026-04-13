import { motion } from "framer-motion";
import { useState } from "react";
import CommentModal from "./CommentModal";

export default function PostCard({ post, onLike }) {
    const [openComments, setOpenComments] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow mb-6"
        >
            <div className="flex items-center p-4">
                <img
                    src={post.author.profilePicture || "/default.png"}
                    className="w-10 h-10 rounded-full mr-3"
                />
                <span className="font-semibold">{post.author.username}</span>
            </div>

            <div className="px-4 pb-2">{post.textContent}</div>

            {post.mediaUrls?.map(url => (
                url.includes(".mp4") ?
                    <video key={url} src={url} controls /> :
                    <img key={url} src={url} />
            ))}

            <div className="p-4 flex justify-between">
                <motion.button whileTap={{ scale: 0.9 }} onClick={() => onLike(post._id)}>
                    ❤️ {post.likes.length}
                </motion.button>

                <button onClick={() => setOpenComments(true)}>
                    💬 Comments
                </button>
            </div>

            {openComments && (
                <CommentModal post={post} onClose={() => setOpenComments(false)} />
            )}
        </motion.div>
    );
}