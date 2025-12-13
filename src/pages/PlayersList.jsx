import { useEffect, useState } from "react";
import PlayerCard from "../components/PlayerCard.jsx";
import { getPlayers } from "../api";


function PlayersList(){
    const [players, setplayers] = useState([]);
    //state to store all players from backend

    useEffect(() => {
        getPlayers().then(setplayers);
    }, []); 
    //.then(setPlayers) is shorthand for .then((data) => setPlayers(data))
    // this should run once
    //stores players in state and react re-renders the list 
    return(
        <div style={{ padding: "20px" }}>
            <h1>BALLERS FC</h1>

            <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            
            
            }}>
                {players.map(player => (
                    <PlayerCard key={player.id} player={player} />
                ))}
            </div>
        </div>
        
    )
}
export default PlayersList