import { useMemo } from "react";
import { useEquipment } from "../context/EquipmentContext";
import type { EquipmentItem, EquipmentStatus } from "../data/equipmentData";

export const Reports = () => {
  const { byStatus } = useEquipment();
  const dueMaintenance = byStatus["Under Maintenance"];
  const statusEntries = Object.entries(byStatus) as [
    EquipmentStatus,
    EquipmentItem[]
  ][];

  const csv = useMemo(() => {
    const headers = [
      "Name",
      "Serial",
      "Status",
      "Unit",
      "Location",
      "Induction",
    ];
    const rows = dueMaintenance.map((item) => [
      item.name,
      item.serial,
      item.status,
      item.assignedUnit,
      item.location,
      item.inductionDate,
    ]);
    return [headers, ...rows].map((row) => row.join(",")).join("\n");
  }, [dueMaintenance]);

  const handleExport = () => {
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "maintenance-report.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="page reports-page">
      <header className="page-head">
        <div>
          <p>Command View</p>
          <h1>Reports & Analytics</h1>
        </div>
        <button type="button" onClick={handleExport} className="primary">
          Export CSV
        </button>
      </header>

      <div className="reports-grid">
        {statusEntries.map(([status, list]) => (
          <article key={status}>
            <h3>{status}</h3>
            <p>{list.length} tracked assets</p>
          </article>
        ))}
      </div>

      <div className="panel">
        <div className="panel-head">
          <h3>Due for Maintenance</h3>
          <span>{dueMaintenance.length} records</span>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Equipment</th>
                <th>Unit</th>
                <th>Location</th>
                <th>Induction</th>
              </tr>
            </thead>
            <tbody>
              {dueMaintenance.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.name}</strong>
                    <span>{item.serial}</span>
                  </td>
                  <td>{item.assignedUnit}</td>
                  <td>{item.location}</td>
                  <td>{new Date(item.inductionDate).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
