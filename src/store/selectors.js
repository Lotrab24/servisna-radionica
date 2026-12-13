import { createSelector } from "@reduxjs/toolkit"
import { withClientNames } from "../logic/devices"
import { combineStatus } from "../logic/requestStatus"

const selectDevices = (state) => state.devices.items
const selectClients = (state) => state.clients.items

export const selectDeviceRows = createSelector([selectDevices, selectClients], withClientNames)

export const selectListStatus = (state) => combineStatus(state.devices.status, state.clients.status)

export const selectListError = (state) => state.devices.error ?? state.clients.error