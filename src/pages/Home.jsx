import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <h1>Hi welcome</h1>
      <button onClick={() => navigate("/levels")}>
        Let's test your English skills
      </button>
    </div>
  );
}