import { useMemo } from "react";
import { useEquipment } from "../context/EquipmentContext";
import { EquipmentCard } from "../components/EquipmentCard";

export const Weapons = () => {
  const { equipment } = useEquipment();
  const weapons = useMemo(
    () => equipment.filter((item) => item.typeGroup === "Weapons"),
    [equipment]
  );
  const feature = weapons[0];

  return (
    <section className="page weapons-page">
      <header className="page-head centered">
        <h1>Weapons</h1>
        <p>Infantry weapons, special forces kits and heavy support firearms.</p>
      </header>
      {feature && (
        <div className="hero-weapon">
          <img src={feature.image} alt={feature.name} />
          <div>
            <h2>{feature.name}</h2>
            <p>{feature.category}</p>
            <p>{feature.description}</p>
          </div>
        </div>
      )}

      <div className="equipment-grid compact">
        {weapons.map((item) => (
          <EquipmentCard key={item.id} item={item} highlight />
        ))}
      </div>
    </section>
  );
};
