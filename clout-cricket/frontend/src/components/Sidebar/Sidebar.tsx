import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, Package, X, LogOut } from "lucide-react";

import "./Sidebar.css";
import toast from "react-hot-toast";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");

        toast.success("Logged out successfully");

        onClose();

        navigate("/admin/login", { replace: true });
    };

    return (
        <>
            {isOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={onClose}
                />
            )}

            <aside className={`admin-sidebar ${isOpen ? "sidebar-open" : ""}`}>

                <div className="sidebar-header">
                    <h2>CLOUT<span> CRICKET</span></h2>

                    <button
                        className="sidebar-close"
                        onClick={onClose}
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="sidebar-menu">

                    <p className="sidebar-label">MENU</p>

                    <NavLink
                        to="/admin"
                        end
                        onClick={onClose}
                        className={({ isActive }) =>
                            isActive ? "sidebar-link active" : "sidebar-link"
                        }
                    >
                        <LayoutDashboard size={19} />
                        <span>Dashboard</span>
                    </NavLink>

                    <NavLink
                        to="/admin/products"
                        onClick={onClose}
                        className={({ isActive }) =>
                            isActive ? "sidebar-link active" : "sidebar-link"
                        }
                    >
                        <Package size={19} />
                        <span>Products</span>
                    </NavLink>

                </div>

                {/* Sidebar Footer */}
                <div className="sidebar-footer">

                    <button
                        className="sidebar-logout"
                        onClick={handleLogout}
                    >
                        <LogOut size={19} />
                        <span>Logout</span>
                    </button>

                    <p>Clout Cricket Admin</p>
                    <span>Management Panel</span>

                </div>

            </aside>
        </>
    );
};

export default Sidebar;