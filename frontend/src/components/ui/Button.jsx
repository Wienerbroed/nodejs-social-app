import { motion } from "framer-motion";

export default function Button({ children, onClick, className }) {
    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.2 }}
            onClick={onClick}
            className={`px-4 py-2 rounded ${className}`}
        >
            {children}
        </motion.button>
    );
}