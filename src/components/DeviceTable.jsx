import DeviceRow from "./DeviceRow"

export default function DeviceTable({ devices }) {
  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <thead>
          <tr>
            <th scope="col">Proizvođač</th>
            <th scope="col">Model</th>
            <th scope="col">Vrsta</th>
            <th scope="col">Serijski broj</th>
            <th scope="col">Klijent</th>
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