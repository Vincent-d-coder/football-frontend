import { Link } from "react-router-dom";



function PlayerCard({ player }) {
    return(
        <div style={{
            border: "1px solid red",
      padding: "15px",
      borderRadius: "20px",
      width: "230px",
      
      textAlign: "center",
     
    
      
        }}>
            <img
            src={player.photo}
            alt={player.name}
            style={{ width: "100%", borderRadius: "10px", height: "160px", objectFit: "cover" }}/>

            <h3>{player.name}</h3>
            <p>{player.club}</p>

            <Link to={`/player/${player.id}`} style={{ color: "red"}}>View Details</Link>
        </div>
    );
}
export default PlayerCard;