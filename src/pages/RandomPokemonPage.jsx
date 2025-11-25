import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import PokemonDetail from '../components/PokemonDetail';

function RandomPokemonPage() {

  const [pokemons, setPokemon] = useState(null)

  useEffect(() => {
      fetch('https://pokebuildapi.fr/api/v1/random/team')
          .then(res => res.json())
          .then(data => {
              setPokemon(data[0]);
          });

  }, []);

  return (
    <>
        <Header />
        <div style={{ marginTop: "100px" }}>
            {<PokemonDetail pokemon={pokemons} />}
        </div>
    </>
);
}

export default RandomPokemonPage
