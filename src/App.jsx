import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AddTeam from './components/AddTeam'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AddTeam />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
