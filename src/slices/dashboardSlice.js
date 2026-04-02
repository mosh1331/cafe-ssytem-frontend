import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { mainAPI } from '../services/api'
import { dummyDashboardData } from '../utils/dummyData'

// FAKe Call
export const fetchDashboard = createAsyncThunk(
  'dashboard/fetchDashboard',
  async (_, thunkAPI) => {
    try {
      // Simulate network delay
      // await new Promise((resolve) => setTimeout(resolve, 800));
      return dummyDashboardData
    } catch (error) {
      return thunkAPI.rejectWithValue('Failed to load dashboard')
    }
  }
)
/* =========================================
   ASYNC THUNK - FETCH DASHBOARD DATA
========================================= */
// export const fetchDashboard = createAsyncThunk(
//   "dashboard/fetchDashboard",
//   async (_, thunkAPI) => {
//     try {
//       const response = await mainAPI.get("/dashboard");
//       return response.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error.response?.data || "Something went wrong"
//       );
//     }
//   }
// );

/* =========================================
   INITIAL STATE
========================================= */
const initialState = {
  data: {
    todaySales: 0,
    monthlySales: 0,
    todayOrders: 0,
    pendingOrders: 0,
    lowStockCount: 0,
    todayWastageCost: 0,
    topItems: [],
    recentOrders: []
  },
  isLoading: false,
  isError: false,
  errorMessage: ''
}

/* =========================================
   SLICE
========================================= */
const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    resetDashboard: state => {
      return initialState
    }
  },
  extraReducers: builder => {
    builder
      /* ---- PENDING ---- */
      .addCase(fetchDashboard.pending, state => {
        state.isLoading = true
        state.isError = false
      })

      /* ---- SUCCESS ---- */
      .addCase(fetchDashboard.fulfilled, (state, action) => {
        state.isLoading = false
        console.log(action.payload, 'action.payload')
        state.data.todaySales = action.payload.todaySales || 0
        state.data.monthlySales = action.payload.monthlySales || 0
        state.data.todayOrders = action.payload.todayOrders || 0
        state.data.pendingOrders = action.payload.pendingOrders || 0
        state.data.lowStockCount = action.payload.lowStockCount || 0
        state.data.todayWastageCost = action.payload.todayWastageCost || 0

        state.data.topItems = action.payload.topItems || []
        state.data.recentOrders = action.payload.recentOrders || []
      })

      /* ---- ERROR ---- */
      .addCase(fetchDashboard.rejected, (state, action) => {
        state.isLoading = false
        state.isError = true
        state.errorMessage = action.payload
      })
  }
})

/* =========================================
   EXPORTS
========================================= */
export const { resetDashboard } = dashboardSlice.actions
export default dashboardSlice.reducer
