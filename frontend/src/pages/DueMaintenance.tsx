import { useMemo, useState } from "react";
import { EquipmentCard } from "../components/EquipmentCard";
import { useEquipment } from "../context/EquipmentContext";

export const DueMaintenance = () => {
  const { equipment, categories, removeEquipment } = useEquipment();
  const [category, setCategory] = useState("All");

  const dueList = useMemo(
    () => equipment.filter((item) => item.status === "Under Maintenance"),
    [equipment]
  );

  const filtered = useMemo(() => {
    if (category === "All") {
      return dueList;
    }
    return dueList.filter((item) => item.category === category);
  }, [category, dueList]);

  const handleRemove = (id: string) => {
    if (
      window.confirm(
        "Remove this equipment from the maintenance list? This cannot be undone."
      )
    ) {
      removeEquipment(id);
    }
  };

  return (
    <section className="page due-page">
      <header className="page-head">
        <div>
          <p>Workshop Queue</p>
          <h1>Due for Maintenance</h1>
        </div>
        <label>
          Filter by category
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="All">All</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>
      </header>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>No equipment currently marked under maintenance.</p>
        </div>
      ) : (
        <div className="equipment-grid vehicle-grid">
          {filtered.map((item) => (
            <EquipmentCard
              key={item.id}
              item={item}
              menuSlot={
                <button
                  type="button"
                  className="ghost-icon"
                  aria-label={`Remove ${item.name}`}
                  onClick={(event) => {
                    event.stopPropagation();
                    handleRemove(item.id);
                  }}
                >
                  🗑
                </button>
              }
            />
          ))}
        </div>
      )}
    </section>
  );
};
