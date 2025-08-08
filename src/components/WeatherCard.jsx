import { useSelector } from 'react-redux'

const WeatherCard = () => {
  const { currentWeather } = useSelector((state) => state.weather)

  if (!currentWeather) return null

  const { location, current } = currentWeather

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md mx-auto">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {location.name}, {location.country}
        </h2>
        <p className="text-gray-600 mb-4">
          {new Date(location.localtime).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </div>

      <div className="flex items-center justify-center mb-6">
        <img
          src={current.condition.icon}
          alt={current.condition.text}
          className="w-16 h-16 mr-4"
        />
        <div>
          <p className="text-4xl font-bold text-gray-800">
            {Math.round(current.temp_c)}°C
          </p>
          <p className="text-gray-600">{current.condition.text}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-center">
        <div className="bg-blue-50 rounded-lg p-3">
          <p className="text-blue-600 text-sm font-medium">Feels Like</p>
          <p className="text-xl font-bold text-blue-800">
            {Math.round(current.feelslike_c)}°C
          </p>
        </div>
        <div className="bg-green-50 rounded-lg p-3">
          <p className="text-green-600 text-sm font-medium">Humidity</p>
          <p className="text-xl font-bold text-green-800">
            {current.humidity}%
          </p>
        </div>
        <div className="bg-yellow-50 rounded-lg p-3">
          <p className="text-yellow-600 text-sm font-medium">Wind</p>
          <p className="text-xl font-bold text-yellow-800">
            {current.wind_kph} km/h
          </p>
        </div>
        <div className="bg-purple-50 rounded-lg p-3">
          <p className="text-purple-600 text-sm font-medium">UV Index</p>
          <p className="text-xl font-bold text-purple-800">
            {current.uv}
          </p>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard
