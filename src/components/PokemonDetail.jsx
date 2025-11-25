import React from 'react';

function PokemonDetail({pokemon}) {
  return (
    <section style={container}>
      {pokemon === null ? (
        <p>Apparition !</p>
      ) : (
        <div style={card}>
          <p style={nameStyle}>{pokemon.name}</p>
          <div key={pokemon.id} style={typesContainer}>
            {pokemon.apiTypes.map((type, index) => (
              <span key={index} style={typeBadge}>
                {type.name}
              </span>
            ))}
          </div>
          <img style={image} src={pokemon.image} alt={pokemon.name} />

          <ul style={statsGrid}>
            <li style={statItem}>HP : {pokemon.stats.HP}</li>
            <li style={statItem}>Attaque : {pokemon.stats.attack}</li>
            <li style={statItem}>Attaque spé : {pokemon.stats.special_attack}</li>
            <li style={statItem}>Défense : {pokemon.stats.defense}</li>
            <li style={statItem}>Défense spé : {pokemon.stats.special_defense}</li>
            <li style={statItem}>Vitesse : {pokemon.stats.speed}</li>
          </ul>
        </div>
      )}
    </section>
  );
}

export default PokemonDetail;

// 🎨 Style
const container = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "20px",
  minHeight: "calc(100vh - 100px)",
};

const card = {
  backgroundColor: "#A5C4D4",
  borderRadius: "16px",
  padding: "25px",
  width: "350px",
  maxWidth: "90vw",
  color: "#000",
  boxShadow: "0px 6px 15px rgba(0,0,0,0.3)",
  transition: "0.25s",
  textAlign: "center",
};

const nameStyle = {
  fontWeight: "bold",
  fontSize: "1.5rem",
  marginBottom: "15px",
};

const typesContainer = {
  display: "flex",
  justifyContent: "center",
  gap: "10px",
  marginBottom: "15px",
};

const typeBadge = {
  backgroundColor: "rgba(255,255,255,0.7)",
  padding: "5px 12px",
  borderRadius: "12px",
  fontSize: "0.9rem",
  fontWeight: "bold",
  color: "#555",
};

const image = {
  width: "200px",
  height: "200px",
  objectFit: "contain",
  margin: "0 auto 15px",
  display: "block",
};

const statsGrid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "8px",
  padding: 0,
  listStyle: "none",
  marginTop: "10px",
};

const statItem = {
  backgroundColor: "rgba(255,255,255,0.5)",
  padding: "8px 12px",
  borderRadius: "8px",
  fontSize: "0.95rem",
};
