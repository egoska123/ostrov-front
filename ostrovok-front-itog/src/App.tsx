
import { Route, Routes } from 'react-router-dom'
import './App.css'
import MainPage from './pages/MainPage/MainPage'
import ApplyPage from './pages/ApplictaionPage/ApplyPage'
import HotelSurveyPage from './pages/HotelSurveyPage/HotelSurveyPage'
import HotellCard from './pages/HotellCard/HotellCard'

function App() {

  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/application" element={<ApplyPage />} />
      <Route path="/hotel-survey" element={<HotelSurveyPage />} />
      <Route path="/hotel-card" element={<HotellCard />} />
  </Routes>
  )
}

export default App
