import React from 'react'
import Header from '../components/Header'
import { useState } from 'react';
import { useEffect } from 'react';
import Pokemon from '../components/Pokemon';
import PokemonSommaire from '../components/PokemonSommaire';

function ListePokemonPage() {
  const [pokemonsByGeneration, setPokemonsByGeneration] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const generations = [1, 2, 3, 4, 5, 6, 7, 8];
    
    const fetchPromises = generations.map(gen => 
      fetch(`https://pokebuildapi.fr/api/v1/pokemon/generation/${gen}`)
        .then(res => res.json())
        .then(data => {
          return { generation: gen, pokemons: data };
        })
        .catch(error => {
          console.error(`Erreur lors du chargement de la génération ${gen}:`, error);
          return { generation: gen, pokemons: [] };
        })
    );  

    Promise.all(fetchPromises)
      .then(allData => {
        setPokemonsByGeneration(allData);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div style={container}>
        <h1 style={title}>Chargement des Pokémon...</h1>
      </div>
    );
  }

  return (
    <>
    <Header/>
    <div style={container}>
      <h1 style={title}>Liste des Pokémon</h1>
      
      {pokemonsByGeneration.map((genData) => (
        <div key={genData.generation} style={generationSection}>
          <h2 style={generationTitle}>Génération {genData.generation}</h2>
          <div style={grid}>
            {genData.pokemons.map((pokemon) => (
              <PokemonSommaire key={pokemon.id} pokemon={pokemon} />
            ))}
          </div>
        </div>
      ))}
    </div>
    </>
  );

}

export default ListePokemonPage

const container = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px",
  marginTop: "90px",
  width: "100%",
  minHeight: "calc(100vh - 100px)",
};

const generationSection = {
  width: "100%",
  maxWidth: "1200px",
  marginBottom: "40px",
};

const generationTitle = {
  color: "white",
  fontSize: "24px",
  fontWeight: "bold",
  marginBottom: "20px",
  borderBottom: "3px solid #FF6B6B",
  paddingBottom: "10px",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(5, 1fr)",
  gap: "20px",
  justifyItems: "center",
  marginBottom: "20px",
};

const title = {
  color: "white",
  fontSize: "28px",
  fontWeight: "bold",
  textAlign: "center",
  marginBottom: "30px",
};