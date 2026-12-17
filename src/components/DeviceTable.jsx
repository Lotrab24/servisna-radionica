import DeviceRow from "./DeviceRow"
import SortableHeader from "./SortableHeader"

const COLUMNS = [
  { key: "brand", label: "Proizvođač" },
  { key: "model", label: "Model" },
  { key: "typeName", label: "Vrsta" },
  { key: "serialNumber", label: "Serijski broj" },
  { key: "clientName", label: "Klijent" },
]

export default function DeviceTable({ devices, sort, onSort }) {
  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <thead>
          <tr>
            {COLUMNS.map((column) => (
              <SortableHeader
                key={column.key}
                column={column.key}
                label={column.label}
                sort={sort}
                onSort={onSort}
              />
            ))}
          </tr>
        </thead>
        <tbody>
          {devices.map((device) => (
            <DeviceRow key={device.id} device={device} />
          ))}
        </tbody>
      </table>
    </div>
  )
}