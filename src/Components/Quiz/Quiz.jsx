import s from "./Quiz.module.css";
import QUESTIONS from "../../Utils/questions.js";
import QuestionTimer from "../QuestionTimer/QuestionTimer.jsx";
import AnswerList from "../Answers/AnswerList.jsx";
import { useQuiz } from "../../Context/QuizContext.jsx";
import Summary from "../Summary/Summary.jsx";
import { useState } from "react";

const Quiz = () => {
  //state to know if game started for not.
  const [gameStarted, setGameStarted] = useState(false);
  //state to choose the level.
  const [gameLevel, setGamelevel] = useState({
    timeout: 0,
  });

  const {
    userAnswers,
    currentAnsState,
    activeQuestionIndex,
    quizIsComplete,
    selectAnswer,
    skipAnswer,
    resetQuiz,
  } = useQuiz();

  //handle game.
  const handleGame = (timeout) => {
    setGameStarted(true);
    setGamelevel(() => {
      return { timeout: timeout };
    });
  };

  //handle restart.
  const handleRestart = () => {
    resetQuiz();
    setGameStarted(false);
  };

  //conditionally check which component to show based on quiz is complete or not .
  if (quizIsComplete) {
    return <Summary onRestart={handleRestart} />;
  }

  return (
    <>
      {!gameStarted ? (
        <div className={s["quiz"]}>
          <p>choose the level</p>
          <div className={s["quizLevelButton"]}>
            <button
              type="button"
              onClick={() => {
                handleGame(20000);
              }}
            >
              easy time:20 sec
            </button>
            <button
              type="button"
              onClick={() => {
                handleGame(15000);
              }}
            >
              medium time:15 sec
            </button>
            <button
              type="button"
              onClick={() => {
                handleGame(10000);
              }}
            >
              hard time:10 sec
            </button>
          </div>
        </div>
      ) : (
        <div className={s["quiz"]}>
          <button type="button" onClick={handleRestart}>
            restart
          </button>
          <div className={s["question"]}>
            <QuestionTimer
              key={`timer-${activeQuestionIndex}`}
              timeout={gameLevel.timeout}
            />
            <h2>{QUESTIONS[activeQuestionIndex]?.text}</h2>
            <AnswerList key={`answers-${activeQuestionIndex}`} />
          </div>
        </div>
      )}
    </>
  );
};

export default Quiz;
