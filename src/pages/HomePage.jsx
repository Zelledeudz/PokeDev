import React from 'react'
import Header from '../components/Header'
import Pokemon from '../components/Pokemon'
import { useState } from 'react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

function HomePage() {

  const [pokemons, setPokemon] = useState([])

  useEffect(() => {
      fetch('https://pokebuildapi.fr/api/v1/random/team')
          .then(res => res.json())
          .then(data => {
              setPokemon(data);
          });

  }, []);

  return (
    <>
      <Header/>
      <div style={container}>
        <h1><Link style={title} to="/pokemons">Votre équipe</Link></h1>
        <div style={grid}>
          {pokemons.map((pokemon) => (
            <div key={pokemon.id}>
              <Pokemon pokemon={pokemon}/>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default HomePage;

const container = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px",
  marginTop: "100px",
  width: "100%",
  minHeight: "calc(100vh - 100px)",
};


const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "20px",
  justifyItems: "center",
};

const title = {
  fontSize: "28px",
  fontWeight: "bold",
  textAlign: "center",
  marginBottom: "20px",
};