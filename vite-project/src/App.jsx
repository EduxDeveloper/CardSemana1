import { useState } from 'react'
import './App.css'
import ProfileCard from './Components/PerfilCard'

function App() {

  return (
    <>
      <div className="container mt-5 d-flex justify-content-center">
      <ProfileCard
        nombre="Salvador Martínez"
        edad={17}
        profesion="Desarrollador Web"
        ciudad="San Salvador"
      />
    </div>
    </>
  )
}

export default App
