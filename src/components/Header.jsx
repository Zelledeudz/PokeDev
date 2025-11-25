import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {

    const [search, setSearch] = useState("");

    return (
        <header style={headerStyle}>
            <img
                src="https://pngimg.com/uploads/pokeball/pokeball_PNG25.png"
                alt="Logo"
                style={logo}
            />

            <nav style={navStyle}>
                <ul style={liste}>
                    <li><Link style={linkStyle} to="/">Accueil</Link></li>
                    <li><Link style={linkStyle} to="/pokemons">Liste des pokémons</Link></li>
                    <li><Link style={linkStyle} to="/random">Pokémon aléatoire</Link></li>
                </ul>
            </nav>

            <div style={searchContainer}>
                <input id='search-bar' style={searchInput} type="search" placeholder="Chercher un pokémon..."  onChange={(e) => setSearch(e.target.value)} />
                <Link to={`/pokemonSeul/${search}`} style={linkstyle}>Recherche</Link>
            </div>
        </header>
    );
};

export default Header;

const linkstyle = {
    padding: "8px 15px",
    background: "#4B5FD2",
    borderRadius: "8px",
    color: "white",
    textDecoration: "none",
    marginLeft: "10px",
    cursor: "pointer"
}


const headerStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    background: 'rgba(60, 70, 150, 0.55)',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0.5em 1.5em',
    height: '80px',
    zIndex: 1000,
};

const logo = {
    width: '70px',
    height: '70px',
};

const navStyle = {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
};

const liste = {
    display: 'flex',
    alignItems: 'center',
    listStyle: 'none',
    gap: '2em',
    margin: 0,
    padding: 0,
};

const linkStyle = {
    color: 'white',
    fontSize: '1.1rem',
    textDecoration: 'none',
    fontWeight: '600',
    letterSpacing: '0.5px',
    transition: '0.3s',
};

Object.assign(linkStyle, {
    ':hover': {
        color: '#FFD966',
    }
});

const searchContainer = {
    display: 'flex',
    alignItems: 'center',
    marginRight: '1.5em',
};


const searchInput = {
    padding: '0.5em 1em',
    fontSize: '1rem',
    borderRadius: '20px',
    border: 'none',
    outline: 'none',
    background: 'rgba(255,255,255,0.8)',
    boxShadow: '0px 0px 5px rgba(255,255,255,0.4)',
};

