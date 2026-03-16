import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { questions } from "../data/questions";

export default function Quiz() {
  const { level } = useParams();
  const navigate = useNavigate();

  const quiz = questions[level];
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = (option) => {
    const newScore =
      option === quiz[current].answer ? score + 1 : score;

    if (current + 1 < quiz.length) {
      setScore(newScore);
      setCurrent(current + 1);
    } else {
      navigate("/result", {
        state: { score: newScore, total: quiz.length, level },
      });
    }
  };

  return (
    <div className="quiz">
      <h2>
        Question {current + 1} of {quiz.length}
      </h2>
      <p className="question">{quiz[current].question}</p>

      <div className="options">
        {quiz[current].options.map((opt, index) => (
          <button key={index} onClick={() => handleAnswer(opt)}>
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}