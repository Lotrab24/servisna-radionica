import { typeLabel } from "../logic/deviceTypes"

export default function DeviceRow({ device }) {
  return (
    <tr>
      <td>{device.brand}</td>
      <td>{device.model}</td>
      <td>{typeLabel(device.type)}</td>
      <td><code>{device.serialNumber}</code></td>
      <td>{device.clientName}</td>
    </tr>
  )
}