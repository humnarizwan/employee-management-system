
import { Bell, Users, ChevronDown } from 'lucide-react';
import './Header.css';

function Header() {
  return (
    <header className="top-header">
      <div className="header-left">
        <div className="header-logo">
          <Users size={23} />
        </div>

        <div>
          <h2>People<span>Hub</span></h2>
          <p>EMPLOYEE MANAGEMENT</p>
        </div>
      </div>

      <div className="header-right">
        <button className="notification-btn" aria-label="Notifications">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>

          <div className="admin-info">
            <h4>Admin User</h4>
            <p>Administrator</p>
          </div>

          <ChevronDown size={17} />
        </div>
      </div>
    </header>
  );
}

export default Header;
