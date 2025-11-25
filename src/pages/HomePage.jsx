import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Pokemon from '../components/Pokemon';
import { Link } from 'react-router-dom';

function HomePage() {

  const [pokemons, setPokemon] = useState([]);
  const [pokemonType, setPokemonType] = useState(""); 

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
      <div style={pageLayout}>
        
        {/* ---- Colonne gauche : équipe ---- */}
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

        {/* ---- Colonne droite : formulaire ---- */}
        <div style={formContainer}>
          <h2>Choisir un type de Pokémon pour combattre</h2>

          <form style={formStyle} onSubmit={(e) => e.preventDefault()}>
            <select 
              value={pokemonType} 
              onChange={(e) => setPokemonType(e.target.value)}
              style={selectStyle}
              required
            >
              <option value="">-- Sélectionnez un type --</option>
              <option value="Feu">Feu</option>
              <option value="Eau">Eau</option>
              <option value="Plante">Plante</option>
              <option value="Électrik">Électrik</option>
              <option value="Glace">Glace</option>
              <option value="Combat">Combat</option>
              <option value="Psy">Psy</option>
              <option value="Roche">Roche</option>
              <option value="Sol">Sol</option>
              <option value="Vol">Vol</option>
              <option value="Spectre">Spectre</option>
              <option value="Dragon">Dragon</option>
            </select>

            {/* Link dynamique vers /combattre/:type */}
            {pokemonType && (
              <Link 
                to={`/combattre/${pokemonType}`} 
                style={{ textDecoration: "none" }}
              >
                <button type="button" style={buttonStyle}>
                  Valider
                </button>
              </Link>
            )}
          </form>
        </div>

      </div>
    </>
  );
}

export default HomePage;


/* ---------- STYLES ---------- */

const pageLayout = {
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "20px",
  marginTop: "100px",
  width: "100%",
};

const container = {
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  width: "65%",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "20px",
};

const title = {
  fontSize: "28px",
  fontWeight: "bold",
  textAlign: "left",
  marginBottom: "20px",
};

/* ---- Formulaire ---- */

const formContainer = {
  color: "black",
  width: "28%",
  padding: "20px",
  border: "2px solid #ccc",
  borderRadius: "10px",
  backgroundColor: "#f7f7f7",

  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
};  

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const selectStyle = {
  padding: "10px",
  fontSize: "16px",
};

const buttonStyle = {
  padding: "12px",
  backgroundColor: "#d62828",
  color: "white",
  border: "none",
  borderRadius: "5px",
  fontSize: "16px",
  cursor: "pointer",
};
