import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/Header';
import PokemonDetail from '../components/PokemonDetail';
import { MessagePokemonProvider } from '../provider/MessagePokemonProvider';

function FightPage() {
  const { type } = useParams();
  const [playerPokemon, setPlayerPokemon] = useState(null);
  const [enemyPokemon, setEnemyPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState(null); // Pour stocker le résultat du combat

  const typeEnnemi = ['Normal','Combat','Vol','Poison','Sol','Roche','Insecte','Spectre','Acier','Feu','Eau','Plante','Psy','Glace','Dragon','Fée'];

  useEffect(() => {
    fetch(`https://pokebuildapi.fr/api/v1/pokemon/type/${type}`)
      .then(res => res.json())
      .then(data => {
        if (data.length > 0) {
          const playerIndex = Math.floor(Math.random() * data.length);
          setPlayerPokemon(data[playerIndex]);
          // setMessagePokemon("Le pokemon que vous avez choisis est : ")
          setLoading(false);
        }
      });
  }, [type]);

  useEffect(() => {
    const randomType = typeEnnemi[Math.floor(Math.random() * typeEnnemi.length)];
    fetch(`https://pokebuildapi.fr/api/v1/pokemon/type/${randomType}`)
      .then(res => res.json())
      .then(data => {
        if (data.length > 0) {
          const enemyIndex = Math.floor(Math.random() * data.length);
          setEnemyPokemon(data[enemyIndex]);
          // setMessagePokemon("Un "+" sauvage est apparu !")
          setLoading(false);
        }
      });
  }, []);

  const combat = () => {
    if (!playerPokemon || !enemyPokemon) return;

    const playerAttack = playerPokemon.stats.attack;
    const enemyDefense = enemyPokemon.stats.defense;

    if (playerAttack > enemyDefense) {
      setTimeout(() => {
        alert('Victoire ! 🎉');
        window.location.reload();
      }, 3000);
    } else if (playerAttack < enemyDefense) {
      setTimeout(() => {
        alert('Défaite... 😢');
        window.location.reload();
      }, 3000);
    } else {
      setTimeout(() => {
        alert('Égalité 🤝');
        window.location.reload();
      }, 3000);
    }
  };

  if (loading) {
    return (
      <div>
        <h1>Chargement des Pokémon...</h1>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <div style={fightContainer}>
        {/* Pokémon du joueur */}
        <div style={pokemonCard}>
          {playerPokemon && <PokemonDetail pokemon={playerPokemon} />} {/* Si la partie de gauche est vraie, celle de droite se return*/}
        </div>

        {/* Texte VERSUS */}
        <div style={versusText}>
          <h2>VERSUS</h2>
          <button onClick={combat}>Combat !</button>
          {result && <p>{result}</p>}
        </div>

        {/* Pokémon ennemi */}
        <div style={pokemonCard}>
          {enemyPokemon && <PokemonDetail pokemon={enemyPokemon} />} {/* Si la partie de gauche est vraie, celle de droite se return*/}

        </div>
      </div>
    </div>
  );
}

export default FightPage;

/* ---------- STYLES ---------- */
const fightContainer = {
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  gap: "40px",
  marginTop: "50px",
};

const pokemonCard = {
  flex: "1",
  display: "flex",
  justifyContent: "center",
};

const versusText = {
  fontSize: "32px",
  fontWeight: "bold",
  color: "#d62828",
};
