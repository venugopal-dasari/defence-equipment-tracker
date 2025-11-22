import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEquipment } from "../context/EquipmentContext";
import { StatCard } from "../components/StatCard";
import { Modal } from "../components/Modal";
import { EquipmentCard } from "../components/EquipmentCard";
import {
  activityFeed,
  indianUnits,
} from "../data/equipmentData";
import type { EquipmentStatus } from "../data/equipmentData";

const statusOrder: EquipmentStatus[] = [
  "Operational",
  "Under Maintenance",
  "Service",
  "Being Phased Out",
  "Retired",
];

export const Dashboard = () => {
  const navigate = useNavigate();
  const { equipment, byStatus } = useEquipment();
  const [selectedUnit, setSelectedUnit] = useState("");
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [activeTab, setActiveTab] = useState<EquipmentStatus>("Operational");

  const filtered = useMemo(
    () =>
      selectedUnit
        ? equipment.filter((item) => item.assignedUnit === selectedUnit)
        : equipment,
    [equipment, selectedUnit]
  );

  const total = filtered.length;
  const operationalCount = filtered.filter(
    (item) => item.status === "Operational" || item.status === "Service"
  ).length;
  const dueMaintenance = filtered.filter(
    (item) => item.status === "Under Maintenance"
  ).length;
  const alerts = filtered.filter(
    (item) => item.status !== "Operational" && item.status !== "Service"
  ).length;
  const healthPercent = total
    ? Math.round((operationalCount / total) * 100)
    : 0;

  const globalTotal = equipment.length || 1;
  const donutSegments = statusOrder.map((status) => ({
    status,
    count: byStatus[status].length,
    percent: Math.round((byStatus[status].length / globalTotal) * 100),
  }));
  const [opPercent, maintPercent, phasePercent] = donutSegments.map(
    (segment) => segment.percent
  );
  const gradientStops = [
    opPercent,
    opPercent + maintPercent,
    opPercent + maintPercent + phasePercent,
  ];

  return (
    <section className="page dashboard">
      <header className="page-head">
        <div>
          <p>Welcome to</p>
          <h1>Defence Equipment Tracker</h1>
        </div>
        <div className="unit-select">
          <label htmlFor="unit-select">Indian Army Units:</label>
          <select
            id="unit-select"
            value={selectedUnit}
            onChange={(event) => setSelectedUnit(event.target.value)}
          >
            <option value="">-- Select Unit --</option>
            {indianUnits.map((unit) => (
              <option key={unit} value={unit}>
                {unit}
              </option>
            ))}
          </select>
        </div>
      </header>

      <div className="stats-grid">
        <StatCard
          title="Total Equipment"
          value={total}
          subtitle={`Types Used: ${equipment.length}`}
        />
        <StatCard
          title="Due for Maintenance"
          value={dueMaintenance}
          tone="warning"
          onClick={() => navigate("/due-maintenance")}
        />
        <StatCard title="Active Alerts" value={alerts} tone="danger" />
        <StatCard
          title="Equipment Health"
          value={`${healthPercent}%`}
          subtitle="Operational"
          tone="success"
          onClick={() => setShowBreakdown(true)}
        />
      </div>

      <div className="dashboard-panels">
        <div className="panel">
          <div className="panel-head">
            <h3>Recent Activity</h3>
            <button type="button" onClick={() => navigate("/reports")}>
              View Reports
            </button>
          </div>
          <ul className="timeline">
            {activityFeed.map((activity) => (
              <li key={activity.timestamp}>
                <span>{new Date(activity.timestamp).toLocaleDateString()}</span>
                <p>{activity.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="panel equipment-strip">
        <div className="panel-head">
          <h3>Mission Ready Assets</h3>
          <button type="button" onClick={() => navigate("/equipment")}>
            View All
          </button>
        </div>
        <div className="equipment-scroll">
          {filtered.slice(0, 6).map((item) => (
            <EquipmentCard key={item.id} item={item} />
          ))}
        </div>
      </div>

      {showBreakdown && (
        <Modal
          title="Equipment Health Breakdown"
          onClose={() => setShowBreakdown(false)}
          width={640}
        >
          <div className="breakdown">
            <div
              className="donut"
              style={{
                background: `conic-gradient(
                  var(--tone-success) 0 ${gradientStops[0]}%,
                  var(--tone-warning) ${gradientStops[0]}% ${gradientStops[1]}%,
                  var(--tone-info) ${gradientStops[1]}% ${gradientStops[2]}%,
                  var(--tone-muted) ${gradientStops[2]}% 100%
                )`,
              }}
            >
              <div>
                <strong>{healthPercent}%</strong>
                <span>Operational</span>
              </div>
            </div>
            <div className="tabs">
              <div className="tab-list">
                {statusOrder.map((status) => (
                  <button
                    type="button"
                    key={status}
                    className={activeTab === status ? "active" : ""}
                    onClick={() => setActiveTab(status)}
                  >
                    {status} ({byStatus[status].length})
                  </button>
                ))}
              </div>
              <div className="tab-panel">
                <ul>
                  {byStatus[activeTab].map((item) => (
                    <li key={item.id}>
                      <span>{item.name}</span>
                      <small>{item.assignedUnit}</small>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
