import { useEffect, useState } from "react";
import { Routes, Route, Link, NavLink, useLocation } from "react-router-dom";
import VehicleListPage from "./pages/VehicleListPage.jsx";
import VehicleDetailPage from "./pages/VehicleDetailPage.jsx";
import VehicleFormPage from "./pages/VehicleFormPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

// Layout copied from the PHP app: dark navy sidebar, white top bar, gold accents.
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu after every navigation
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="app-wrapper">
        <aside className={`app-sidebar ${menuOpen ? "open" : ""}`} id="appSidebar">
          <div className="sidebar-header">
            <Link to="/" className="sidebar-brand">
              <img src="/psu-logo.png" alt="" className="brand-logo-img" />
              <div className="brand-text-wrap">
                <h2 className="brand-main">PARSU-<span>GPass</span></h2>
                <span className="brand-sub">Gate Pass Portal</span>
              </div>
            </Link>
            <button type="button" className="sidebar-close-btn" onClick={() => setMenuOpen(false)} aria-label="Close menu">&times;</button>
          </div>
          <nav className="sidebar-nav" aria-label="Main">
            <div className="nav-section-title">Vehicle registry</div>
            <ul className="nav-list">
              <li className="nav-item"><NavLink to="/" end className="nav-link">All vehicles</NavLink></li>
              <li className="nav-item"><NavLink to="/vehicles/new" className="nav-link">Add vehicle</NavLink></li>
            </ul>
          </nav>
          <div className="sidebar-footer">
            <div className="sidebar-user-info">
              <span className="sidebar-user-role">ADMIN</span>
              <span className="sidebar-user-email">Vehicle records</span>
            </div>
          </div>
        </aside>
        <div className={`sidebar-backdrop ${menuOpen ? "active" : ""}`} onClick={() => setMenuOpen(false)} />

        <div className="app-main-content">
          <header className="app-topbar">
            <div className="topbar-left">
              <button type="button" className="sidebar-toggle-btn" onClick={() => setMenuOpen(true)}
                aria-label="Open menu" aria-expanded={menuOpen} aria-controls="appSidebar">
                <span className="hamburger-bar" /><span className="hamburger-bar" /><span className="hamburger-bar" />
              </button>
              <div className="topbar-brand-mobile">
                <img src="/psu-logo.png" alt="" />
                <span>PARSU-<span>GPass</span></span>
              </div>
            </div>
            <div className="topbar-right">
              <div className="user-greeting">
                <span className="greeting-role">ADMIN</span>
                <span className="greeting-name">Vehicle Registry</span>
              </div>
              <div className="avatar-circle" aria-hidden="true">V</div>
            </div>
          </header>

          <main id="main" className="content-body">
            <Routes>
              <Route path="/" element={<VehicleListPage />} />
              <Route path="/vehicles/new" element={<VehicleFormPage />} />
              <Route path="/vehicles/:id" element={<VehicleDetailPage />} />
              <Route path="/vehicles/:id/edit" element={<VehicleFormPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>

          <footer className="app-footer">
            <p>&copy; 2026 Partido State University - Online Vehicle Gate Pass System. All rights reserved.</p>
          </footer>
        </div>
      </div>
    </>
  );
}
