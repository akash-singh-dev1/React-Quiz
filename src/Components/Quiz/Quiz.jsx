import s from "./Quiz.module.css";
import { useCallback, useState } from "react";
import QUESTIONS from "../../Utils/questions.js";
import quizCompleteImg from "../../assets/quiz-complete.png";
import QuestionTimer from "../QuestionTimer/QuestionTimer.jsx";
const Quiz = () => {
  // state for user response of question.
  const [userAnswers, setUserAnswers] = useState([]);
  //const to know the current active question index so that we don't need to add a state variable.
  const activeQuestionIndex = userAnswers.length;
  //function to store the user answer when it click an option.
  const handleSelectAnswer = useCallback((selectedAnswer) => {
    setUserAnswers((prevUserAnswer) => [...prevUserAnswer, selectedAnswer]);
  }, []);
  //function which get automatically called when an user doesn't answer the question within timelimit.
  const handleSkipAnswer = useCallback(
    () => handleSelectAnswer(null),
    [handleSelectAnswer]
  );
  //constant to know if the user QUESTIONS are finished or not.
  const quizIsComplete = QUESTIONS.length === activeQuestionIndex;

  //conditionally check which component to show based on quiz is complete or not .
  if (quizIsComplete) {
    return (
      <>
        <div className={s["summary"]}>
          <img
            src={quizCompleteImg}
            alt="an image which Illustrate Quiz it complete"
          />
          <h2>Quiz Completed!</h2>
        </div>
      </>
    );
  }
  // code to shuffle the answer option for a question.
  const shuffledAnswers = QUESTIONS[activeQuestionIndex].answers.toSorted(
    (a, b) => Math.random() - 0.5
  );
  return (
    <>
      <div className={s["quiz"]}>
        <div className={s["question"]}>
          <QuestionTimer
            timeout={10000}
            onTimeout={handleSkipAnswer}
            key={activeQuestionIndex}
          />
          <h2>
            {QUESTIONS[activeQuestionIndex].text || "No Active Questions"}
          </h2>
          <ul className={s["answers"]}>
            {shuffledAnswers.map((answer) => (
              <li key={answer} className={s["answer"]}>
                <button
                  onClick={() => handleSelectAnswer(answer)}
                  type="button"
                >
                  {answer}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default Quiz;
