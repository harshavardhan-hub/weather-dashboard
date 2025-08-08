import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchWeatherData } from '../services/weatherAPI'

// Async thunk for fetching weather data
export const getWeatherData = createAsyncThunk(
  'weather/getWeatherData',
  async (cityName, { rejectWithValue }) => {
    try {
      const data = await fetchWeatherData(cityName)
      return { data, cityName }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const weatherSlice = createSlice({
  name: 'weather',
  initialState: {
    currentWeather: null,
    searchHistory: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    clearWeather: (state) => {
      state.currentWeather = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getWeatherData.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getWeatherData.fulfilled, (state, action) => {
        state.loading = false
        state.currentWeather = action.payload.data
        
        // Add to search history (avoid duplicates)
        const cityName = action.payload.cityName
        const existingIndex = state.searchHistory.findIndex(
          city => city.toLowerCase() === cityName.toLowerCase()
        )
        
        if (existingIndex > -1) {
          // Move to front if already exists
          state.searchHistory.splice(existingIndex, 1)
        }
        
        state.searchHistory.unshift(cityName)
        
        // Keep only last 5 searches
        if (state.searchHistory.length > 5) {
          state.searchHistory = state.searchHistory.slice(0, 5)
        }
      })
      .addCase(getWeatherData.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Failed to fetch weather data'
      })
  },
})

export const { clearError, clearWeather } = weatherSlice.actions
export default weatherSlice.reducer
