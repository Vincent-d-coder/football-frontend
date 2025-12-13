import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPlayer, updatePlayer } from "../api";

function EditPlayer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);

  useEffect(() => {
    getPlayer(id).then(player => setForm(player));
  }, [id]);

  if (!form) return <p>Loading...</p>;

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    updatePlayer(id, form).then(() => navigate(`/player/${id}`));
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Edit Player</h1>

      <form onSubmit={handleSubmit}>
        {Object.keys(form).map(key => (
          <div key={key}>
            <label>{key}</label>
            <input name={key} value={form[key]} onChange={handleChange} />
          </div>
        ))}

        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default EditPlayer;
