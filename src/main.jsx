import { StrictMode} from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter , RouterProvider } from 'react-router-dom'
import './index.css'
import HomePage from './pages/HomePage.jsx'
import ListePokemonPage from './pages/ListePokemonPage.jsx'
import RandomPokemonPage from './pages/RandomPokemonPage.jsx'
import PokemonSeulPage from './pages/PokemonSeulPage.jsx'


let router = createBrowserRouter( [

  {
    path: "/",
    Component: HomePage
  },

  {
    path: "/pokemons",
    Component: ListePokemonPage
  },
  
  {
    path: "/random",
    Component: RandomPokemonPage
  },

  {
    path: "/pokemonSeul/:info",
    Component: PokemonSeulPage
  }
]

)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
