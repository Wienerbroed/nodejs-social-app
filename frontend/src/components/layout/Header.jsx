import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="bg-white border-b sticky top-0 z-50">
            <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
                <h1 className="font-bold text-xl">SocialApp</h1>

                <input
                    placeholder="Search..."
                    className="border px-3 py-1 rounded-full w-64"
                />

                <div className="flex gap-4">
                    <Link to="/">🏠</Link>
                    <Link to="/profile">👤</Link>
                </div>
            </div>
        </header>
    );
}