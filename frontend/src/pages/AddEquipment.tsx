import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { useEquipment } from "../context/EquipmentContext";
import {
  indianUnits,
  type EquipmentItem,
  type EquipmentStatus,
} from "../data/equipmentData";

const statuses: EquipmentStatus[] = [
  "Operational",
  "Under Maintenance",
  "Service",
  "Being Phased Out",
  "Retired",
];

const maintenanceLocations = [
  "Pune",
  "Delhi",
  "Ahmedabad",
  "Chennai",
  "Kolkata",
];

const operationalLocations = [
  "Uri",
  "Kupwara",
  "Baramulla",
  "Bandipora",
  "Srinagar",
  "Ganderbal",
  "Budgam",
  "Poonch",
  "Anantnag",
  "Jaisalmer",
  "Barmer",
  "Bikaner",
  "Ganganagar",
  "Punjab",
];

export const AddEquipment = () => {
  const { equipment, addEquipment, typeGroups } = useEquipment();
  const modelOptions = useMemo(
    () => Array.from(new Set(equipment.map((item) => item.name))),
    [equipment]
  );
  const [message, setMessage] = useState<{
    tone: "error" | "success";
    text: string;
  }>();

  const [form, setForm] = useState<Omit<EquipmentItem, "id">>({
    name: modelOptions[0] ?? "",
    typeGroup: typeGroups[0] ?? "Weapons",
    category: "",
    type: "",
    serial: "",
    manufacturer: "",
    origin: "Indian",
    inductionDate: "",
    assignedUnit: "",
    location: "",
    status: "Operational",
    description: "",
    image: "",
    resumeDate: "",
  });

  const selectedModel = equipment.find((item) => item.name === form.name);
  const previewImage =
    form.image || selectedModel?.image || "/assets/Pinaka MBRL.png";

  const availableLocations = useMemo(() => {
    if (form.status === "Under Maintenance") {
      return maintenanceLocations;
    } else if (form.status === "Operational" || form.status === "Service") {
      return operationalLocations;
    }
    return [...maintenanceLocations, ...operationalLocations];
  }, [form.status]);

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => {
      const updated = { ...prev, [field]: value };
      // Reset location when status changes
      if (field === "status") {
        updated.location = "";
      }
      return updated;
    });
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const payload = {
      ...form,
      resumeDate: form.resumeDate || undefined,
      assignedUnit: form.assignedUnit || "Field Trials",
    };
    const result = addEquipment(payload);
    if (result.success) {
      setMessage({ tone: "success", text: "Equipment added to local list." });
    } else {
      setMessage({ tone: "error", text: result.error });
    }
  };

  return (
    <section className="page add-page">
      <header className="page-head">
        <div>
          <p>Digital Form</p>
          <h1>Add New Equipment</h1>
        </div>
      </header>
      {message && (
        <div className={`banner ${message.tone}`}>{message.text}</div>
      )}
      <div className="add-layout">
        <form onSubmit={handleSubmit} className="add-form">
          <label>
            Type Group
            <select
              value={form.typeGroup}
              onChange={(event) =>
                handleChange("typeGroup", event.target.value)
              }
            >
              {typeGroups.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
          </label>
          <label>
            Model Name
            <select
              value={form.name}
              onChange={(event) => handleChange("name", event.target.value)}
            >
              {modelOptions.map((model) => (
                <option key={model} value={model}>
                  {model}
                </option>
              ))}
            </select>
          </label>
          <label>
            Category
            <input
              value={form.category}
              onChange={(event) => handleChange("category", event.target.value)}
              placeholder="Main Battle Tanks"
            />
          </label>
          <label>
            Type
            <input
              value={form.type}
              onChange={(event) => handleChange("type", event.target.value)}
              placeholder="Armour / Infantry Weapon"
            />
          </label>
          <label>
            Serial Number
            <input
              value={form.serial}
              onChange={(event) => handleChange("serial", event.target.value)}
              required
            />
          </label>
          <label>
            Manufacturer
            <input
              value={form.manufacturer}
              onChange={(event) =>
                handleChange("manufacturer", event.target.value)
              }
            />
          </label>
          <label>
            Origin
            <input
              value={form.origin}
              onChange={(event) => handleChange("origin", event.target.value)}
            />
          </label>
          <label>
            Date of Induction
            <input
              type="date"
              value={form.inductionDate}
              onChange={(event) =>
                handleChange("inductionDate", event.target.value)
              }
              required
            />
          </label>
          <label>
            Assigned Unit/Location
            <select
              value={form.assignedUnit}
              onChange={(event) =>
                handleChange("assignedUnit", event.target.value)
              }
            >
              <option value="">-- Select Unit --</option>
              {indianUnits.map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </label>
          <label>
            Current Status / Phase
            <select
              value={form.status}
              onChange={(event) =>
                handleChange("status", event.target.value as EquipmentStatus)
              }
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
          <label>
            Location
            <select
              value={form.location}
              onChange={(event) => handleChange("location", event.target.value)}
              required
            >
              <option value="">-- Select Location --</option>
              {availableLocations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </label>
          <label>
            Resume / Return to Service Date
            <input
              type="date"
              value={form.resumeDate || ""}
              onChange={(event) =>
                handleChange("resumeDate", event.target.value)
              }
              disabled={form.status === "Operational" || form.status === "Service"}
            />
          </label>
          <label>
            Description
            <textarea
              value={form.description}
              rows={3}
              onChange={(event) =>
                handleChange("description", event.target.value)
              }
            />
          </label>
          <label>
            Custom Image URL
            <input
              value={form.image}
              onChange={(event) => handleChange("image", event.target.value)}
              placeholder="/assets/filename.jpg"
            />
          </label>
          <button type="submit" className="primary">
            Save Equipment
          </button>
        </form>
        <div className="preview-card large">
          <img src={previewImage} alt={form.name || "Preview"} />
          <h3>{form.name || "Selected Model"}</h3>
          <p>{form.category || "Category TBD"}</p>
          <p className="preview-meta">
            {form.status} · {form.assignedUnit || "Unit TBD"}
          </p>
          {form.resumeDate && (
            <p className="preview-meta warning">
              Resume: {new Date(form.resumeDate).toLocaleDateString()}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
