import { typeLabel } from "./deviceTypes"

export const DEVICE_SEARCH_FIELDS = ["brand", "model", "serialNumber", "clientName", "typeName"]

export function toDeviceRows(devices, clients) {
  const names = new Map(clients.map((client) => [client.id, client.name]))
  return devices.map((device) => ({
    ...device,
    clientName: names.get(device.clientId) ?? "—",
    typeName: typeLabel(device.type),
  }))
}