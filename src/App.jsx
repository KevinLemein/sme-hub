import {BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";

import LoginPage from "./pages/Login";
import UserPage from "./pages/Users";
import InventoryPage from "./pages/Inventory";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route element = {<DashboardLayout />} />
                <Route path="/user" element={<UserPage />} />
                <Route path="/inventory" element={<InventoryPage />} />
            </Routes>
        </Router>
    );
}
export default App;
