import React, { useState } from 'react';

import logo from '../assets/images/logo.svg';
import arrowDown from '../assets/images/icon-arrow-down.svg';
import arrowUp from '../assets/images/icon-arrow-up.svg';
import todoIcon from '../assets/images/icon-todo.svg';
import calendarIcon from '../assets/images/icon-calendar.svg';
import remindersIcon from '../assets/images/icon-reminders.svg';
import planningIcon from '../assets/images/icon-planning.svg';
import menuBar from '../assets/images/icon-menu.svg';
import closeMenu from '../assets/images/icon-close-menu.svg'


function Header() {
  const [featuresOpen, setfeaturesOpen] = useState(false);
  const [companyOpen, setcompanyOpen] = useState(false);
  const [menuOpen, setmenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="left-section">
        <img src={logo} alt="snap" className="logo" />
        
        <nav className="navbar">
          <ul className="nav-links">
            
            <li className="nav-item" onClick={() => setfeaturesOpen(!featuresOpen)}>
              <span className="nav-text">
                Features 
                <img src={featuresOpen ? arrowUp : arrowDown} alt="" className="arrow-icon"/>
              </span>
              
              {featuresOpen && (
                <div className="dropdown-menu">
                  <div className="dropdown-item"><img src={todoIcon} alt="" /> Todo List</div>
                  <div className="dropdown-item"><img src={calendarIcon} alt="" /> Calendar</div>
                  <div className="dropdown-item"><img src={remindersIcon} alt="" /> Reminders</div>
                  <div className="dropdown-item"><img src={planningIcon} alt="" /> Planning</div>
                </div>
              )}
            </li>

            <li className="nav-item" onClick={() => setcompanyOpen(!companyOpen)}>
              <span className="nav-text">
                Company 
                <img src={companyOpen ? arrowUp : arrowDown} alt="" className="arrow-icon"/>
              </span>

              {companyOpen && (
                <div className="dropdown-menu">
                  <div className="dropdown-item">History</div>
                  <div className="dropdown-item">Our Team</div>
                  <div className="dropdown-item">Blog</div>
                </div>
              )}
            </li>

            <li className="nav-item">Careers</li>
            <li className="nav-item">About</li>
          </ul>
        </nav>
      </div>

      <div className="right-section">
        <button className="login-btn">Login</button>
        <button className="register-btn">Register</button>
      </div>

      <div className="mobile-menu-icon" onClick={() => setmenuOpen(true)}>
        <img src={menuBar} alt="menu" />
      </div>
      <div className={`mobile-overlay ${menuOpen ? 'open' : ''}`} onClick={() => setmenuOpen(false)}></div>

      <div className={`mobile-sidebar ${menuOpen ? 'open' : ''}`}>
    
        <div className="close-icon-container">
            <img src={closeMenu} alt="close" onClick={() => setmenuOpen(false)} />
        </div>

        <div className="mobile-links">
            <div className="mobile-link-group">
                <div className="mobile-link-header" onClick={() => setfeaturesOpen(!featuresOpen)}>
                    Features <img src={featuresOpen ? arrowUp : arrowDown} />
                </div>
                {featuresOpen && (
                    <div className="mobile-sub-menu">
                        <div className="mobile-sub-item"><img src={todoIcon} /> Todo List</div>
                        <div className="mobile-sub-item"><img src={calendarIcon} /> Calendar</div>
                        <div className="mobile-sub-item"><img src={remindersIcon} /> Reminders</div>
                        <div className="mobile-sub-item"><img src={planningIcon} /> Planning</div>
                    </div>
                )}
            </div>

            <div className="mobile-link-group">
                <div className="mobile-link-header" onClick={() => setcompanyOpen(!companyOpen)}>
                    Company <img src={companyOpen ? arrowUp : arrowDown} />
                </div>
                {companyOpen && (
                    <div className="mobile-sub-menu">
                        <div className="mobile-sub-item">History</div>
                        <div className="mobile-sub-item">Our Team</div>
                        <div className="mobile-sub-item">Blog</div>
                    </div>
                )}
            </div>

            <div className="mobile-link-item">Careers</div>
            <div className="mobile-link-item">About</div>

            <div className="mobile-auth-buttons">
                <button className="login-btn">Login</button>
                <button className="register-btn">Register</button>
            </div>
        </div>
      </div>
      
    </header>
  );
}

export default Header;