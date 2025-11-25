import React from 'react'
import { Link } from 'react-router-dom';

function PokemonSommaire({ pokemon }) {
  return (
    <section style={card}>
      {pokemon === null ? (
        <p>Apparition !</p>
      ) : (
        <div>
          <article key={pokemon.id}>
            <Link to={`/pokemonSeul/${pokemon.name}`}>
                <p style={nameStyle}>{pokemon.name}</p>
            </Link>
            <img style={image} src={pokemon.image} alt={pokemon.name} />

            <ul style={statsGrid}>
              <li style={statItem}>HP : {pokemon.stats.HP}</li>
              <li style={statItem}>Attaque : {pokemon.stats.attack}</li>
              <li style={statItem}>Attaque spé : {pokemon.stats.special_attack}</li>
              <li style={statItem}>Défense : {pokemon.stats.defense}</li>
              <li style={statItem}>Défense spé : {pokemon.stats.special_defense}</li>
              <li style={statItem}>Vitesse : {pokemon.stats.speed}</li>
            </ul>
          </article>
        </div>
      )}
    </section>
  )
}

export default PokemonSommaire;


// 🎨 Style
const card = {
  backgroundColor: "#A5C4D4",
  borderRadius: "12px",
  padding: "15px",
  width: "230px",
  color: "#000",
  boxShadow: "0px 4px 10px rgba(0,0,0,0.4)",
  transition: "0.25s",
};

const nameStyle = {
  fontWeight: "bold",
  fontSize: "1.1rem",
  marginBottom: "10px",
  textAlign: "center"
};

const image = {
  width: "100%",
  height: "150px",
  objectFit: "contain",
  marginBottom: "10px"
};

const statsGrid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr", // 2 colonnes
  gap: "6px",
  padding: 0,
  listStyle: "none",
};

const statItem = {
  backgroundColor: "rgba(255,255,255,0.45)",
  padding: "5px 8px",
  borderRadius: "6px",
  fontSize: "0.9rem",
};
