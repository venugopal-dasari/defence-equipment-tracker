import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { EquipmentItem } from "../data/equipmentData";

interface EquipmentCardProps {
  item: EquipmentItem;
  onClick?: () => void;
  highlight?: boolean;
  menuSlot?: ReactNode;
}

const statusTone: Record<EquipmentItem["status"], string> = {
  Operational: "success",
  "Under Maintenance": "warning",
  Service: "success",
  "Being Phased Out": "info",
  Retired: "muted",
};

const fallbackImage = "/assets/army_logo.png";

export const EquipmentCard = ({
  item,
  onClick,
  highlight = false,
  menuSlot,
}: EquipmentCardProps) => {
  const [imgSrc, setImgSrc] = useState(item.image);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    setImgSrc(item.image);
  }, [item.image]);

  return (
    <article
      className={["equipment-card", highlight ? "highlight" : ""]
        .join(" ")
        .trim()}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : -1}
    >
      {menuSlot && <div className="card-menu">{menuSlot}</div>}
      <div className="equipment-media">
        <img
          src={imgSrc}
          alt={item.name}
          onError={() => setImgSrc(fallbackImage)}
          onClick={(event) => {
            event.stopPropagation();
            setShowPreview(true);
          }}
        />
      </div>
      <div className="equipment-body">
        <h4>{item.name}</h4>
        <p className="category">{item.category}</p>
        <p className={`status ${statusTone[item.status]}`}>{item.status}</p>
        <div className="meta">
          <span>Serial: {item.serial}</span>
          <span>
            Induction: {new Date(item.inductionDate).toLocaleDateString()}
          </span>
          <span>Unit: {item.assignedUnit}</span>
        </div>
      </div>
      {showPreview && (
        <div className="image-popup" onClick={() => setShowPreview(false)}>
          <div
            className="image-popup__inner"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close image preview"
              onClick={() => setShowPreview(false)}
            >
              ×
            </button>
            <img src={imgSrc} alt={item.name} />
            <div className="image-popup__details">
              <div>
                <span>Status</span>
                <strong>{item.status}</strong>
              </div>
              <div>
                <span>Location</span>
                <strong>{item.location}</strong>
              </div>
              <div>
                <span>Unit</span>
                <strong>{item.assignedUnit}</strong>
              </div>
            </div>
            <p className="image-popup__description">{item.description}</p>
          </div>
        </div>
      )}
    </article>
  );
};
