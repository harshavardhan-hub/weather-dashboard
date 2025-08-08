import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getWeatherData, clearError } from '../store/weatherSlice'

const SearchBar = () => {
  const [cityName, setCityName] = useState('')
  const dispatch = useDispatch()
  const { loading } = useSelector((state) => state.weather)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (cityName.trim()) {
      dispatch(clearError()) // Clear any previous errors
      dispatch(getWeatherData(cityName.trim()))
      setCityName('') // Clear input after search
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto mb-8">
      <div className="flex gap-2">
        <input
          type="text"
          value={cityName}
          onChange={(e) => setCityName(e.target.value)}
          placeholder="Enter city name..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !cityName.trim()}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>
    </form>
  )
}

export default SearchBar
