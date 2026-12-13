import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { getDevices } from "../services/devicesService"
import { toMessage } from "../logic/errorMessage"

export const fetchDevices = createAsyncThunk("devices/fetchAll", async (_, { rejectWithValue }) => {
  try {
    return await getDevices()
  } catch (error) {
    return rejectWithValue(toMessage(error))
  }
})

const initialState = { items: [], status: "idle", error: null }

const devicesSlice = createSlice({
  name: "devices",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDevices.pending, (state) => ({ ...state, status: "loading", error: null }))
      .addCase(fetchDevices.fulfilled, (state, action) => ({ ...state, status: "succeeded", items: action.payload }))
      .addCase(fetchDevices.rejected, (state, action) => ({ ...state, status: "failed", error: action.payload }))
  },
})

export default devicesSlice.reducer