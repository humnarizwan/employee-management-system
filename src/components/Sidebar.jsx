
import { useState } from 'react';

import {
  LayoutDashboard,
  Users,
  UserPlus,
  Building2,
  Settings,
  CircleHelp,
  LogOut,
  ChevronRight
} from 'lucide-react';

import './Sidebar.css';

function Sidebar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { title: 'Dashboard', icon: LayoutDashboard, link: '#dashboard' },
    { title: 'Employees', icon: Users, link: '#employees' },
    { title: 'Add Employee', icon: UserPlus, link: '#add-employee' },
    { title: 'Departments', icon: Building2, link: '#departments' }
  ];

  const supportItems = [
    { title: 'Settings', icon: Settings, link: '#settings' },
    { title: 'Help Center', icon: CircleHelp, link: '#help' }
  ];

  function closeMenu() {
    setMenuOpen(false);
  }

  function renderLinks(items, activeFirst = false) {
    return items.map((item, index) => {
      const Icon = item.icon;

      return (
        <a
          href={item.link}
          className={`sidebar-link ${activeFirst && index === 0 ? 'active' : ''}`}
          key={item.title}
          onClick={closeMenu}
        >
          <Icon size={19} />
          <span>{item.title}</span>
          {activeFirst && index === 0 && <ChevronRight size={15} />}
        </a>
      );
    });
  }

  return (
    <>
      <button
        className="sidebar-menu-button"
        onClick={() => setMenuOpen(true)}
        aria-label="Open sidebar"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div
        className={`sidebar-overlay ${menuOpen ? 'show' : ''}`}
        onClick={closeMenu}
      ></div>

      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>

        <div className="sidebar-mobile-heading">
          <h3>PeopleHub.</h3>
          <button onClick={closeMenu} aria-label="Close sidebar">
            &times;
          </button>
        </div>

        <div className="sidebar-top">
          <p className="sidebar-section-title">MAIN MENU</p>

          <nav className="sidebar-nav">
            {renderLinks(menuItems, true)}
          </nav>

          <p className="sidebar-section-title support-title">
            PREFERENCES
          </p>

          <nav className="sidebar-nav">
            {renderLinks(supportItems)}
          </nav>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-help-card">
            <div className="help-icon">
              <CircleHelp size={20} />
            </div>
            <h4>Need Help?</h4>
            <p>Have questions about managing your team?</p>
            <a href="#help" onClick={closeMenu}>Visit Help Center</a>
          </div>

          <a href="#logout" className="sidebar-link logout-link" onClick={closeMenu}>
            <LogOut size={19} />
            <span>Logout</span>
          </a>

          <p className="sidebar-version">PeopleHub v1.0.0</p>
        </div>

      </aside>
    </>
  );
}

export default Sidebar;
