import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useEquipment } from "../context/EquipmentContext";
import { EquipmentCard } from "../components/EquipmentCard";
import { Modal } from "../components/Modal";
import type { EquipmentStatus } from "../data/equipmentData";

const statusOptions: EquipmentStatus[] = [
  "Operational",
  "Under Maintenance",
  "Service",
  "Being Phased Out",
  "Retired",
];

export const Equipment = () => {
  const { equipment, categories, byStatus } = useEquipment();
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<EquipmentStatus | "All">(
    "All"
  );

  const statusParam = searchParams.get("status");
  useEffect(() => {
    if (!statusParam) return;
    const match = statusOptions.find((status) => status === statusParam);
    if (match) {
      setStatusFilter(match);
    }
  }, [statusParam]);

  const filtered = useMemo(() => {
    return equipment.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const matchesStatus =
        statusFilter === "All" ? true : item.status === statusFilter;
      const matchesQuery = item.name
        .toLowerCase()
        .includes(query.toLowerCase());
      return matchesCategory && matchesStatus && matchesQuery;
    });
  }, [equipment, category, query, statusFilter]);

  const activeItem = filtered.find((item) => item.id === activeId);

  return (
    <section className="page equipment-page">
      <header className="page-head compact">
        <div>
          <p>Inventory</p>
          <h1>Equipment & Weapons</h1>
        </div>
        <button type="button" onClick={() => setCategory("All")}>
          Reset
        </button>
      </header>
      <div className="filters">
        <label>
          Filter by Category:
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
        <input
          type="search"
          placeholder="Search by name..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <div className="status-pills">
        {["All", ...statusOptions].map((status) => (
          <button
            key={status}
            type="button"
            className={["status-pill", statusFilter === status ? "active" : ""]
              .join(" ")
              .trim()}
            onClick={() =>
              setStatusFilter(
                status === "All" ? "All" : (status as EquipmentStatus)
              )
            }
          >
            <span>{status}</span>
            <strong>
              {status === "All"
                ? equipment.length
                : byStatus[status as EquipmentStatus].length}
            </strong>
          </button>
        ))}
      </div>

      <div className="equipment-grid">
        {filtered.map((item) => (
          <EquipmentCard
            key={item.id}
            item={item}
            onClick={() => setActiveId(item.id)}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <p>No equipment matched the filters.</p>
        </div>
      )}

      {activeItem && (
        <Modal
          title={activeItem.name}
          onClose={() => setActiveId(null)}
          width={520}
        >
          <div className="equipment-modal">
            <img src={activeItem.image} alt={activeItem.name} />
            <ul>
              <li>
                <span>Serial</span>
                <p>{activeItem.serial}</p>
              </li>
              <li>
                <span>Status</span>
                <p>{activeItem.status}</p>
              </li>
              <li>
                <span>Assigned Unit</span>
                <p>{activeItem.assignedUnit}</p>
              </li>
              <li>
                <span>Location</span>
                <p>{activeItem.location}</p>
              </li>
              <li>
                <span>Induction Date</span>
                <p>{new Date(activeItem.inductionDate).toLocaleDateString()}</p>
              </li>
              {activeItem.resumeDate && (
                <li>
                  <span>Resume Date</span>
                  <p>{new Date(activeItem.resumeDate).toLocaleDateString()}</p>
                </li>
              )}
              <li>
                <span>Description</span>
                <p>{activeItem.description}</p>
              </li>
            </ul>
          </div>
        </Modal>
      )}
    </section>
  );
};
