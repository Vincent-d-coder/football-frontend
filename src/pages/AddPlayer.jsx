import { useState } from "react";
import { createPlayer, searchLocalPlayers } from "../api";
import { useNavigate } from "react-router-dom";

function AddPlayer() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    club: "",
    nationality: "",
    position: "",
    age: "",
    goals: "",
    photo: "",
    bio: ""
  });

  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  // handle form change
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // search players
  async function handleSearch() {
    if (!search.trim()) return;
    const results = await searchLocalPlayers(search);
    setSuggestions(results);
  }

  // fill form when clicking suggestion
  function handleSuggestionClick(player) {
    setForm(player);
    setSuggestions([]);
  }

  // create new player
  async function handleSubmit(e) {
    e.preventDefault();
    await createPlayer(form);
    navigate("/");
  }
  function handleViewPlayer(){
    if (!form.id) {
      alert("Player must have an ID to view details");
      return;
    }
    navigate(`/player/${form.id}`);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Add Player</h1>

      {/* SEARCH BAR */}
      <div style={{ marginBottom: "15px"}}>
        <input
          type="text"
          placeholder="Search existing players..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: "260px", marginRight: "10px" }}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

     
      {suggestions.length > 0 && (
        <div style={{ background: "white", padding: "1px", 
        width: "200px", paddingBottom: "30px", color: "blue"}}>
          {suggestions.map((p) => (
            <div
              key={p.id}
              onClick={() => handleSuggestionClick(p)}
              style={{
                padding: "6px",
                cursor: "pointer",
                borderBottom: "1px solid white"
              }}
            >
              {p.name} — {p.club}
            </div>
          ))}
        </div>
      )}

      {/* FORM */}
      <form onSubmit={handleSubmit} style={{ marginTop: "10px" }}>
        {Object.keys(form).map((key) => (
          <div key={key} style={{ marginBottom: "10px" }}>
            <label>{key}</label>
            <input
              name={key}
              value={form[key]}
              onChange={handleChange}
              style={{ width: "200px" }}
            />
          </div>
        ))}

        <button type="submit">Add Player</button> <br/><br/>
        <button type="button" onClick={handleViewPlayer}>View Player</button>
      </form>
    </div>
  );
}

export default AddPlayer;
