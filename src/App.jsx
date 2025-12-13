import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
//import PlayersList from "./pages/PlayersList.jsx";
import PlayerDetails from "./pages/PlayerDetails.jsx";
import AddPlayer from "./pages/AddPlayer.jsx";
import EditPlayer from "./pages/EditPlayer.jsx";
import PlayersList from "./pages/PlayersList.jsx";
import "./App.css";

function App() {
  return (
    <Router>
      <nav style={{ padding: "20px", background: "#222", color: "white" }}>
        <Link to="/" style={{ marginRight: "20px", color: "white" }}>
          Players
        </Link>
        <Link to="/add" style={{ color: "white" }}>Add Player</Link>
      </nav>

      <Routes>
        <Route path="/" element={<PlayersList />} />
        <Route path="/player/:id" element={<PlayerDetails />} />
        <Route path="/add" element={<AddPlayer />} />
        <Route path="/edit/:id" element={<EditPlayer />} />
      </Routes>
    </Router>
  );
}

export default App;
