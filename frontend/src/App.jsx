import React, { useEffect, useState } from "react";
import { NavLink, Routes, Route, Navigate } from "react-router-dom";
import {
  Cloud,
  LayoutDashboard,
  ScanLine,
  ChartNoAxesCombined,
  BookOpen,
  Satellite,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import Dashboard from "./pages/Dashboard";
import Segmentation from "./pages/Segmentation";
import Evaluation from "./pages/Evaluation";
import About from "./pages/About";
import { getHealth } from "./api";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/segmentation", label: "Segmentation", icon: ScanLine },
  { to: "/evaluation", label: "Model evaluation", icon: ChartNoAxesCombined },
  { to: "/about", label: "About research", icon: BookOpen },
];
export default function App() {
  const [health, setHealth] = useState(null),
    [mobile, setMobile] = useState(false);
  useEffect(() => {
    getHealth()
      .then(setHealth)
      .catch(() => setHealth({ model_loaded: false }));
  }, []);
  return (
    <div className="app-shell">
      {mobile && (
        <button
          className="backdrop"
          onClick={() => setMobile(false)}
          aria-label="Close navigation"
        />
      )}
      <aside className={`sidebar ${mobile ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <Cloud size={22} />
          </div>
          <div>
            <b>CloudScope</b>
            <small>RESEARCH PLATFORM</small>
          </div>
          <button
            className="mobile-close icon-btn"
            onClick={() => setMobile(false)}
          >
            <X />
          </button>
        </div>
        <div className="side-label">WORKSPACE</div>
        <nav>
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMobile(false)}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="side-note">
            <Satellite size={19} />
            <b>Sentinel-2 analysis</b>
            <p>Thin-cloud semantic segmentation across geographic regions.</p>
          </div>
          <a
            className="nav-link"
            href="https://zenodo.org/"
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={17} /> Zenodo archive
          </a>
          <small className="version">THIN CLOUD SEGMENTATION · v1.0</small>
        </div>
      </aside>
      <div className="main-column">
        <header className="topbar">
          <button
            className="mobile-menu icon-btn"
            onClick={() => setMobile(true)}
          >
            <Menu />
          </button>
          <div className="crumb">
            Research workspace <span>/</span> <b>Thin cloud segmentation</b>
          </div>
          <div className="top-right">
            <i className={health?.model_loaded ? "online" : ""} />
            <span>
              {health?.model_loaded ? "Model ready" : "Model not connected"}
            </span>
            <div className="avatar">TC</div>
          </div>
        </header>
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard health={health} />} />
            <Route
              path="/segmentation"
              element={<Segmentation health={health} />}
            />
            <Route path="/evaluation" element={<Evaluation />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <footer>
            CloudScope · Research prototype · Not for operational decisions
          </footer>
        </main>
      </div>
    </div>
  );
}
