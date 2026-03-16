import { useLocation, useNavigate } from "react-router-dom";

export default function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  const score = location.state?.score ?? 0;
  const total = location.state?.total ?? 10;
  const level = location.state?.level ?? "";

  return (
    <div className="result">
      <h1>Quiz Completed</h1>
      <h2>{level.toUpperCase()}</h2>
      <p>Your Score</p>
      <h3>
        {score} / {total}
      </h3>

      <button onClick={() => navigate("/")}>Go Home</button>
    </div>
  );
}