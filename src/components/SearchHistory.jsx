import { useSelector, useDispatch } from 'react-redux'
import { getWeatherData } from '../store/weatherSlice'

const SearchHistory = () => {
  const { searchHistory, loading } = useSelector((state) => state.weather)
  const dispatch = useDispatch()

  if (searchHistory.length === 0) return null

  const handleCityClick = (cityName) => {
    if (!loading) {
      dispatch(getWeatherData(cityName))
    }
  }

  return (
    <div className="w-full max-w-md mx-auto mt-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-3 text-center">
        Recent Searches
      </h3>
      <div className="flex flex-wrap gap-2 justify-center">
        {searchHistory.map((city, index) => (
          <button
            key={`${city}-${index}`}
            onClick={() => handleCityClick(city)}
            disabled={loading}
            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  )
}

export default SearchHistory
