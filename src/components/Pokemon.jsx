import React from 'react'
function Pokemon({pokemon}) {
  return (
    <section style={card}>
        {pokemon === null ? (
            <p>Apparition !</p>
        ) : (
            <div>
                <article key={pokemon.id}>
                    <p>Nom : {pokemon.name}</p>
                    <img style={image} src={pokemon.image} alt="" />
                </article>
            </div>
        )}
    </section>
  )
}
export default Pokemon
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
  
  const image = {
    width: "100%",
    height: "150px",
    objectFit: "contain",
    marginBottom: "10px"
  };