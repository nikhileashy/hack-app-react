import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ViewTeam from './components/ViewTeam'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="view" element={<ViewTeam />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
