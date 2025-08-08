import { useSelector } from 'react-redux'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import LoadingSpinner from './components/LoadingSpinner'
import SearchHistory from './components/SearchHistory'

function App() {
  const { loading, error } = useSelector((state) => state.weather)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Weather Dashboard
          </h1>
          <p className="text-blue-100">
            Get real-time weather information for any city
          </p>
        </div>

        <SearchBar />

        {error && (
          <div className="w-full max-w-md mx-auto mb-6">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
              <p className="text-center">{error}</p>
            </div>
          </div>
        )}

        {loading && <LoadingSpinner />}

        {!loading && <WeatherCard />}

        <SearchHistory />
      </div>
    </div>
  )
}

export default App
