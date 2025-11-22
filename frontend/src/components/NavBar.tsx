import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Dashboard" },
  { to: "/equipment", label: "Equipment" },
  { to: "/due-maintenance", label: "Due Maintenance" },
  { to: "/weapons", label: "Weapons" },
  { to: "/vehicles", label: "Vehicles" },
  { to: "/add", label: "Add Equipment" },
  { to: "/units", label: "Indian Army Units" },
  { to: "/reports", label: "Reports" },
];

export const NavBar = () => {
  return (
    <header className="nav-shell">
      <div className="nav-brand">
        <img src="/assets/army_logo.png" alt="Indian Army crest" />
        <div>
          <p className="super">Defence Equipment Tracker</p>
          <span>कर्तव्यं शौर्यं धर्मः</span>
        </div>
      </div>
      <nav>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }: { isActive: boolean }) =>
              ["nav-link", isActive ? "active" : ""].join(" ").trim()
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
};
