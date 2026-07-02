import React from 'react'
import type {Pokemon} from '../db/arrays'

interface TodosPokemon{
    pokemon:Pokemon;
}

function Tarjetas({ pokemon }: TodosPokemon) {
  return (
    <div className="tarjetas">
      <img src={pokemon.Imagen} alt={pokemon.Nombre} />
      <h1>{pokemon.Nombre}</h1>
      <h2>${pokemon.Precio}</h2>
      <p>{pokemon.Descripcion}</p>
    </div>
  )
}

export default Tarjetas