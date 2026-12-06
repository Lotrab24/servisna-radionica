import { request } from "./http"

const json = (data) => JSON.stringify(data)

export const getDevices = () => request("/devices")

export const getDevice = (id) => request(`/devices/${id}?_embed=client`)

export const createDevice = (device) =>
  request("/devices", { method: "POST", body: json(device) })

export const updateDevice = (id, device) =>
  request(`/devices/${id}`, { method: "PUT", body: json(device) })

export const deleteDevice = (id) => request(`/devices/${id}`, { method: "DELETE" })