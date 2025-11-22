import { useMemo } from "react";
import { useEquipment } from "../context/EquipmentContext";
import { EquipmentCard } from "../components/EquipmentCard";

export const Vehicles = () => {
  const { equipment } = useEquipment();
  const vehicles = useMemo(
    () => equipment.filter((item) => item.typeGroup === "Vehicles"),
    [equipment]
  );

  return (
    <section className="page vehicles-page">
      <header className="page-head centered">
        <h1>Vehicles</h1>
        <p>Main battle tanks, IFVs and tracked missile carriers in service.</p>
      </header>
      <div className="equipment-grid vehicle-grid">
        {vehicles.map((item) => (
          <EquipmentCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};
