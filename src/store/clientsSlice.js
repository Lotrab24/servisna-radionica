import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { getClients } from "../services/clientsService"
import { toMessage } from "../logic/errorMessage"

export const fetchClients = createAsyncThunk("clients/fetchAll", async (_, { rejectWithValue }) => {
  try {
    return await getClients()
  } catch (error) {
    return rejectWithValue(toMessage(error))
  }
})

const initialState = { items: [], status: "idle", error: null }

const clientsSlice = createSlice({
  name: "clients",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchClients.pending, (state) => ({ ...state, status: "loading", error: null }))
      .addCase(fetchClients.fulfilled, (state, action) => ({ ...state, status: "succeeded", items: action.payload }))
      .addCase(fetchClients.rejected, (state, action) => ({ ...state, status: "failed", error: action.payload }))
  },
})

export default clientsSlice.reducer