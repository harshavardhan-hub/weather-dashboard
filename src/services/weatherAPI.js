import axios from 'axios'

const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY
const RAPIDAPI_HOST = import.meta.env.VITE_RAPIDAPI_HOST

const weatherAPI = axios.create({
  baseURL: `https://${RAPIDAPI_HOST}`,
  headers: {
    'X-RapidAPI-Key': RAPIDAPI_KEY,
    'X-RapidAPI-Host': RAPIDAPI_HOST,
  },
})

export const fetchWeatherData = async (cityName) => {
  try {
    const response = await weatherAPI.get('/current.json', {
      params: {
        q: cityName,
      },
    })
    return response.data
  } catch (error) {
    if (error.response?.status === 400) {
      throw new Error('City not found. Please check the spelling.')
    } else if (error.response?.status === 403) {
      throw new Error('API key invalid. Please check your configuration.')
    } else {
      throw new Error('Failed to fetch weather data. Please try again.')
    }
  }
}
