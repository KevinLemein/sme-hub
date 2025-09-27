export default function LoginPage() {
    return (
        <div className="flex items-center justify-center h-screen bg-gray-100">
            <div className="bg-white shadow-lg rounded-lg p-8 w-96">
                <h2 className="text-xl font-bold mb-4">Login</h2>
                <form className="flex flex-col gap-4">
                    <input type="email" placeholder="Email" className="border p-2 rounded" />
                    <input type="password" placeholder="Password" className="border p-2 rounded" />
                    <button className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}
