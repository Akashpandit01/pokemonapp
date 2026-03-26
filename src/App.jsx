import React from "react";



import { usePokemon } from "../hooks/usePokemon";
import PokemonCard from "../components/PokemonCard";
import { pokemons } from "../data/pokemons";
import "./app.css"

const App = () => {
  const {
    pokemon,
    index,
    next,
    prev,
    selectPokemon,
    isFirst,
    isLast,
  } = usePokemon(pokemons);


  return (
    <div style={{ width: "300px", margin: "auto", textAlign: "center" }}>
      
      {/* Dropdown */}
      <select
        value={index}
        onChange={(e) => selectPokemon(Number(e.target.value))}
      >
        {pokemons.map((p, i) => (
          <option key={i} value={i}>
            {p.name}
          </option>
        ))}
      </select>

      {/* Card */}
      <PokemonCard pokemon={pokemon} />

      {/* Buttons */}
      <button onClick={prev} disabled={isFirst}>
        Prev
      </button>

      <button onClick={next} disabled={isLast}>
        Next
      </button>
    </div>
  );
};

export default App;