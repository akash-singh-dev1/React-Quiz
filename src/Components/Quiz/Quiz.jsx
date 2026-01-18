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
  //
  const {
    userAnswers,
    currentAnsState,
    activeQuestionIndex,
    quizIsComplete,
    selectAnswer,
    skipAnswer,
  } = useQuiz();

  //conditionally check which component to show based on quiz is complete or not .
  if (quizIsComplete) {
    return <Summary />;
  }

  return (
    <>
      {!gameStarted ? (
        <div className={s["quiz"]}>
          <button type="button" onClick={() => setGameStarted(true)}>
            let's start the Quiz
          </button>
        </div>
      ) : (
        <div className={s["quiz"]}>
          <div className={s["question"]}>
            <QuestionTimer
              key={`timer-${activeQuestionIndex}`}
              timeout={10000}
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
