import { useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Pokemon from "../components/Pokemon";
import PokemonDetail from "../components/PokemonDetail";

function PokemonSeulPage() {

    const { info } = useParams();
    const [pokemon, setPokemon] = useState(null);

    useEffect(() => {
        fetch(`https://pokebuildapi.fr/api/v1/pokemon/${info}`)
            .then(res => res.json())
            .then(data => setPokemon(data));
    }, [info]);

    return (
        <>
            <Header />
            <div style={{ marginTop: "100px" }}>
                {<PokemonDetail pokemon={pokemon} />}
            </div>
        </>
    );
}

export default PokemonSeulPage;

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
  
  const card = {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "10px",
  };
  
  const grid = {
    display: "grid",
    gridTemplateColumns: "repeat(5, 1fr)",
    gap: "10px",
    justifyItems: "center",
  };
  
  const title = {
    fontSize: "28px",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "20px",
  };