export function withClientNames(devices, clients) {
  const names = new Map(clients.map((client) => [client.id, client.name]))
  return devices.map((device) => ({ ...device, clientName: names.get(device.clientId) ?? "—" }))
}