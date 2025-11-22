import { Route, Routes, Navigate } from "react-router-dom";
import { NavBar } from "./components/NavBar";
import { EquipmentProvider } from "./context/EquipmentContext";
import { Dashboard } from "./pages/Dashboard";
import { Equipment } from "./pages/Equipment";
import { Weapons } from "./pages/Weapons";
import { Vehicles } from "./pages/Vehicles";
import { AddEquipment } from "./pages/AddEquipment";
import { Units } from "./pages/Units";
import { Reports } from "./pages/Reports";
import { DueMaintenance } from "./pages/DueMaintenance";

const App = () => {
  return (
    <EquipmentProvider>
      <div className="app-shell">
        <NavBar />
        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/equipment" element={<Equipment />} />
            <Route path="/due-maintenance" element={<DueMaintenance />} />
            <Route path="/weapons" element={<Weapons />} />
            <Route path="/vehicles" element={<Vehicles />} />
            <Route path="/add" element={<AddEquipment />} />
            <Route path="/units" element={<Units />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </EquipmentProvider>
  );
};

export default App;
