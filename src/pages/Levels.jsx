import { useNavigate } from "react-router-dom";

export default function Levels() {
  const navigate = useNavigate();

  return (
    <div className="levels">
      <h2>Select a Level</h2>

      <div className="level-container">
        <div className="level-card" onClick={() => navigate("/quiz/level1")}>
          Level 1
        </div>
        <div className="level-card" onClick={() => navigate("/quiz/level2")}>
          Level 2
        </div>
        <div className="level-card" onClick={() => navigate("/quiz/level3")}>
          Level 3
        </div>
      </div>
    </div>
  );
}