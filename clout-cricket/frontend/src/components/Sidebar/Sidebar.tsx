import {NavLink} from "react-router-dom";
import { LayoutDashboard, Package, X } from "lucide-react";
import './Sidebar.css';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const sidebar = ({ isOpen, onClose }: SidebarProps) => {
    return (
    <>
      {isOpen && (
        <div className="sidebar-overlay" onClick={onClose} />
      )}

      <aside className={`admin-sidebar ${isOpen ? "sidebar-open" : ""}`}>

        <div className="sidebar-header">
          <h2>CLOUT<span> CRICKET</span></h2>

          <button className="sidebar-close" onClick={onClose}>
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

        <div className="sidebar-footer">
          <p>Clout Cricket Admin</p>
          <span>Management Panel</span>
        </div>

      </aside>
    </>
  );
}

export default sidebar;