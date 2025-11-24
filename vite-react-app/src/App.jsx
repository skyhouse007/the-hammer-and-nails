import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import OfficeChairs from './pages/OfficeChairs'
import ChairRepair from './pages/ChairRepair'
import Header from './components/Header'
import Footer from './components/Footer'

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />

        <main className="site-main">
          <Routes>
            <Route path="/" element={<OfficeChairs />} />
            <Route path="/repair" element={<ChairRepair />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  )
}
