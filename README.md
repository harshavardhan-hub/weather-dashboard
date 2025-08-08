# 🌤️ Weather Dashboard

A modern, responsive weather application built with **React**, **Redux**, and **RapidAPI** integration.

Weather Dashboard is a sleek, real-time weather application that provides instant weather information for any city worldwide. Built with modern React patterns and Redux for state management, this project demonstrates professional-grade development practices with clean architecture and responsive design.

---

## 🚀 Features

### Core Functionality
- 🔍 **Real-time Search**: Instant weather data for any city worldwide  
- 📊 **Comprehensive Weather Info**: Temperature, humidity, wind speed, UV index, and more  
- 🕒 **Smart History**: Automatically saves and manages your last 5 searches  
- ⚡ **Lightning Fast**: Optimized performance with Vite build tool  
- 📱 **Fully Responsive**: Perfect experience on desktop, tablet, and mobile  

### Technical Highlights
- **State Management**: Advanced Redux Toolkit implementation with async thunks  
- **Error Handling**: Robust error management with user-friendly messages  
- **Loading States**: Smooth UX with loading indicators and disabled states  
- **API Integration**: Professional RapidAPI integration with proper error handling  
- **Modern UI**: Clean, accessible interface built with Tailwind CSS  

---

## 🛠️ Tech Stack
- **Frontend**: React 18 + Vite  
- **State Management**: Redux Toolkit  
- **Styling**: Tailwind CSS  
- **HTTP Client**: Axios  
- **API**: RapidAPI WeatherAPI  
- **Build Tool**: Vite  

---

## 📁 Project Structure
weather-dashboard/
├── public/
│ └── vite.svg
├── src/
│ ├── components/
│ │ ├── SearchBar.jsx
│ │ ├── WeatherCard.jsx
│ │ ├── LoadingSpinner.jsx
│ │ └── SearchHistory.jsx
│ ├── store/
│ │ ├── index.js
│ │ └── weatherSlice.js
│ ├── services/
│ │ └── weatherAPI.js
│ ├── App.jsx
│ ├── main.jsx
│ └── index.css
├── .env
├── .gitignore
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md

yaml
Copy
Edit

---

## ⚡ Quick Start

### Prerequisites
- Node.js (v16 or higher)  
- npm or yarn  
- RapidAPI account (free tier available)  

### Installation
```bash
# 1. Clone the repository
git clone https://github.com/yourusername/weather-dashboard.git
cd weather-dashboard

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env and add your credentials:
VITE_RAPIDAPI_KEY=your_rapidapi_key_here
VITE_RAPIDAPI_HOST=weatherapi-com.p.rapidapi.com

# 4. Start development server
npm run dev

# 5. Open your browser
http://localhost:5173
🔑 API Setup
Visit RapidAPI WeatherAPI

Sign up for a free account

Subscribe to the WeatherAPI (free tier available)

Copy your API key from the dashboard

Add it to your .env file

Rate Limits:

Free Tier: 1,000 requests/month

Pro Tier: 10,000 requests/month

Ultra Tier: 100,000 requests/month

🎯 Usage
Basic Usage:

Enter any city name in the search bar

Press Enter or click Search

View comprehensive weather info

Click history items to re-search

Advanced Features:

Search History (last 5 searches)

Error handling for invalid inputs

Loading indicators

Responsive design

🏗️ Architecture
Redux State Management:

js
Copy
Edit
{
  weather: {
    currentWeather: null,
    searchHistory: [],
    loading: false,
    error: null
  }
}
Component Hierarchy:

nginx
Copy
Edit
App
├── SearchBar
├── WeatherCard
├── LoadingSpinner
└── SearchHistory
API Service Layer:

Centralized API calls in services/weatherAPI.js

Proper error handling and environment-based config

🧪 Available Scripts
npm run dev — Start development server

npm run build — Build for production

npm run preview — Preview build

npm run lint — Run ESLint

🎨 Customization
Styling:

Tailwind CSS theme customization in tailwind.config.js

Adding Features:

Add components to src/components/

Add Redux slices in src/store/

Update API in src/services/

🤝 Contributing
Fork the repository

Create a feature branch

Commit your changes

Push and create a PR

📝 License
MIT License

🙏 Acknowledgments
WeatherAPI

RapidAPI

Tailwind CSS

Redux Toolkit

📧 Contact
Harsha Vardhan Yanakandla

⭐ Star this repo if you found it helpful!