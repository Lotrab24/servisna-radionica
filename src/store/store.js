import { configureStore } from "@reduxjs/toolkit"
import devicesReducer from "./devicesSlice"
import clientsReducer from "./clientsSlice"

export const store = configureStore({
  reducer: {
    devices: devicesReducer,
    clients: clientsReducer,
  },
})