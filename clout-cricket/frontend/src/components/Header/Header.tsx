import { Menu, UserCircle } from 'lucide-react';
import './Header.css'

interface HeaderProps {
    onMenuClick: () => void;
}

const Header = ({ onMenuClick }: HeaderProps) => {
    return (
    <header className="admin-header">

      <div className="header-left">

        <button
          className="header-menu-btn"
          onClick={onMenuClick}
        >
          <Menu size={22} />
        </button>

        <div>
          <h2>Admin Panel</h2>
          <p>Welcome to Clout Cricket</p>
        </div>

      </div>

      <div className="header-right">
        <div className="admin-profile">
          <UserCircle size={23} />

          <div>
            <p>Administrator</p>
            <span>Admin</span>
          </div>
        </div>
      </div>

    </header>
  );
};

export default Header;