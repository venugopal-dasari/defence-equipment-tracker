import { useMemo, useState } from "react";
import { useEquipment } from "../context/EquipmentContext";
import { indianUnits, unitIntel } from "../data/equipmentData";
import { EquipmentCard } from "../components/EquipmentCard";
import { Modal } from "../components/Modal";

export const Units = () => {
  const { equipment } = useEquipment();
  const [selectedUnit, setSelectedUnit] = useState(indianUnits[0]);
  const [showImageModal, setShowImageModal] = useState(false);
  const intel = unitIntel[selectedUnit] ?? {
    theater: "All India",
    motto: "Service Before Self",
    role: "Combined Arms",
    crest: "/assets/army_logo.png",
  };

  const assigned = useMemo(
    () => equipment.filter((item) => item.assignedUnit === selectedUnit),
    [equipment, selectedUnit]
  );

  return (
    <section className="page units-page">
      <header className="page-head">
        <div>
          <p>Unit Deployment</p>
          <h1>Indian Army Units</h1>
        </div>
        <select
          value={selectedUnit}
          onChange={(event) => setSelectedUnit(event.target.value)}
        >
          {indianUnits.map((unit) => (
            <option key={unit} value={unit}>
              {unit}
            </option>
          ))}
        </select>
      </header>

      <section className="unit-hero">
        <img 
          src={intel.crest || "/assets/army_logo.png"} 
          alt={selectedUnit}
          onClick={() => setShowImageModal(true)}
          className="unit-hero-image-clickable"
        />
        <div>
          <h2>{selectedUnit}</h2>
          <p className="unit-role">{intel.role}</p>
          <ul>
            <li>
              <span>Primary Theatre</span>
              <strong>{intel.theater}</strong>
            </li>
            <li>
              <span>Motto</span>
              <strong>{intel.motto}</strong>
            </li>
            <li>
              <span>Assets Assigned</span>
              <strong>{assigned.length}</strong>
            </li>
          </ul>
        </div>
      </section>

      {assigned.length === 0 ? (
        <div className="empty-state">
          <p>No equipment found for this unit.</p>
        </div>
      ) : (
        <div className="equipment-grid">
          {assigned.map((item) => (
            <EquipmentCard key={item.id} item={item} />
          ))}
        </div>
      )}

      {showImageModal && (
        <Modal
          title={selectedUnit}
          onClose={() => setShowImageModal(false)}
          width={700}
        >
          <div className="unit-image-modal">
            <img 
              src={intel.crest || "/assets/army_logo.png"} 
              alt={selectedUnit}
              className="unit-modal-image"
            />
            <div className="unit-modal-details">
              <div className="unit-modal-info">
                <div>
                  <span>Primary Theatre</span>
                  <strong>{intel.theater}</strong>
                </div>
                <div>
                  <span>Motto</span>
                  <strong>{intel.motto}</strong>
                </div>
                <div>
                  <span>Role</span>
                  <strong>{intel.role}</strong>
                </div>
                <div>
                  <span>Assets Assigned</span>
                  <strong>{assigned.length}</strong>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
