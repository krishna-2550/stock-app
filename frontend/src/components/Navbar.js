import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/">📍 GPS Management</Link>
        </div>
        <ul className="navbar-menu">
          <li><Link to="/" className={isActive('/')}>Dashboard</Link></li>
          <li><Link to="/gps" className={isActive('/gps')}>GPS Stock</Link></li>
          <li><Link to="/sim" className={isActive('/sim')}>SIM Cards</Link></li>
          <li><Link to="/software" className={isActive('/software')}>Software</Link></li>
          <li><Link to="/users" className={isActive('/users')}>Users</Link></li>
          <li><Link to="/purchases" className={isActive('/purchases')}>Purchases</Link></li>
          <li><Link to="/service-calls" className={isActive('/service-calls')}>Service Calls</Link></li>
          <li><Link to="/renewals" className={isActive('/renewals')}>Renewals</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

