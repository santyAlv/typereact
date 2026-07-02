import React from 'react'
import Header from './Components/Header'
import {ListarPokemon} from './db/arrays'
import Tarjetas from './Components/Tarjetas.tsx'
import './Components/layouts.css'

function App() {
  return (
    <>
      <Header />
      <div className="cards-container">
        {ListarPokemon.map(Pokemon=>(
          <Tarjetas key={Pokemon.id} pokemon={Pokemon}/>
        ))}
      </div>
    </>
  )
}

export default App