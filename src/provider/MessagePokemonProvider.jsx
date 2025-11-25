import {createContext, useState} from "react";

const MessagePokemonContext = createContext({});


export const MessagePokemonProvider = ({children}) => {

    const [MessagePokemon, setMessagePokemon] = useState(null);

    return (
        <MessagePokemon.Provider value={{MessagePokemon, setMessagePokemon}}>
            {children}
        </MessagePokemon.Provider>
    )
}

export default MessagePokemonContext;