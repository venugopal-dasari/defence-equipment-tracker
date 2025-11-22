import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type {
  EquipmentItem,
  EquipmentStatus,
  EquipmentTypeGroup,
} from "../data/equipmentData";
import { equipmentSeed as initialEquipment } from "../data/equipmentData";

type EquipmentInput = Omit<EquipmentItem, "id"> & { id?: string };

interface EquipmentContextShape {
  equipment: EquipmentItem[];
  addEquipment: (
    payload: EquipmentInput
  ) => { success: true } | { success: false; error: string };
  removeEquipment: (id: string) => void;
  byStatus: Record<EquipmentStatus, EquipmentItem[]>;
  categories: string[];
  typeGroups: EquipmentTypeGroup[];
}

const EquipmentContext = createContext<EquipmentContextShape | null>(null);

export const EquipmentProvider = ({ children }: { children: ReactNode }) => {
  const [equipment, setEquipment] = useState<EquipmentItem[]>(initialEquipment);

  const addEquipment = (payload: EquipmentInput) => {
    const normalizedName = payload.name.trim().toLowerCase();
    const duplicate = equipment.some(
      (item) =>
        item.name.trim().toLowerCase() === normalizedName ||
        item.serial === payload.serial
    );

    if (duplicate) {
      return {
        success: false as const,
        error: "Equipment with this name already exists.",
      };
    }

    const item: EquipmentItem = {
      ...payload,
      id: payload.id ?? `${payload.name.replace(/\s+/g, "-")}-${Date.now()}`,
    };

    setEquipment((prev) => [item, ...prev]);
    return { success: true as const };
  };

  const removeEquipment = (id: string) => {
    setEquipment((prev) => prev.filter((item) => item.id !== id));
  };

  const byStatus = useMemo(() => {
    return equipment.reduce(
      (acc, item) => {
        acc[item.status].push(item);
        return acc;
      },
      {
        Operational: [] as EquipmentItem[],
        "Under Maintenance": [] as EquipmentItem[],
        Service: [] as EquipmentItem[],
        "Being Phased Out": [] as EquipmentItem[],
        Retired: [] as EquipmentItem[],
      }
    );
  }, [equipment]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(equipment.map((item) => item.category)));
    return unique.sort((a, b) => a.localeCompare(b));
  }, [equipment]);

  const typeGroups = useMemo(() => {
    const unique = Array.from(
      new Set(equipment.map((item) => item.typeGroup))
    ) as EquipmentTypeGroup[];
    return unique.sort((a, b) => a.localeCompare(b));
  }, [equipment]);

  return (
    <EquipmentContext.Provider
      value={{
        equipment,
        addEquipment,
        removeEquipment,
        byStatus,
        categories,
        typeGroups,
      }}
    >
      {children}
    </EquipmentContext.Provider>
  );
};

export const useEquipment = () => {
  const ctx = useContext(EquipmentContext);
  if (!ctx) {
    throw new Error("useEquipment must be used within EquipmentProvider");
  }
  return ctx;
};
