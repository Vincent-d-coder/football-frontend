import { useEffect, useState } from "react";
import { useNavigate, Link, useParams } from "react-router-dom";
import { getPlayer, deletePlayer } from "../api";

function PlayerDetails() {
  const { id } = useParams();              // read id from URL
  const navigate = useNavigate();
  const [player, setPlayer] = useState(null);

  useEffect(() => {
    getPlayer(id).then(setPlayer);
  }, [id]);

  if (!player) return <p>Loading...</p>;

  const handleDelete = async () => {
    await deletePlayer(player.id);
    navigate("/");
  };

  return (
    <div style={{ padding: "20px" }}>
      <img
        src={player.photo}
        alt={player.name}
        style={{ width: "250px", borderRadius: "10px"}}
      />

      <h2>{player.name}</h2>
      <p><b>Club:</b> {player.club}</p>
      <p><b>Nationality:</b> {player.nationality}</p>
      <p><b>Age:</b> {player.age}</p>
      <p><b>Goals:</b> {player.goals}</p>
      <p>{player.bio}</p>

      <Link to={`/edit/${player.id}`}>Edit</Link>

      <button
        onClick={handleDelete}
        style={{
          marginLeft: "20px",
          color: "white",
          background: "red",
          padding: "8px 15px",
          borderRadius: "5px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Delete
      </button>
    </div>
  );
}

export default PlayerDetails;
