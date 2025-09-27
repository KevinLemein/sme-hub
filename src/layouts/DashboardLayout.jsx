import { Outlet, Link } from "react-router-dom";

export default function DashboardLayout() {
    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-md p-4">
                <h2 className="text-2xl font-bold mb-6">Inventory</h2>
                <nav className="flex flex-col gap-2">
                    <Link to="/" className="hover:bg-gray-200 p-2 rounded">Dashboard</Link>
                    <Link to="/users" className="hover:bg-gray-200 p-2 rounded">Users</Link>
                    <Link to="/inventory" className="hover:bg-gray-200 p-2 rounded">Inventory</Link>
                </nav>
            </aside>

            {/* Main */}
            <main className="flex-1 p-6 overflow-y-auto">
                <Outlet />
            </main>
        </div>
    );
}
