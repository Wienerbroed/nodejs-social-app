import { Link } from "react-router-dom";

export default function Sidebar() {
    return (
        <aside className="w-64 hidden md:block">
            <div className="bg-white p-4 rounded-xl shadow">
                <nav className="flex flex-col gap-4">
                    <Link to="/">🏠 Home</Link>
                    <Link to="/profile">👤 Profile</Link>
                    <Link to="#">🔥 Trending</Link>
                </nav>
            </div>
        </aside>
    );
}