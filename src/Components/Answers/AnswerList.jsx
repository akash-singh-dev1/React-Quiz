import { useRef } from "react";
import s from "./AnswerList.module.css";
import { useQuiz } from "../../Context/QuizContext";
import QUESTIONS from "../../Utils/questions.js";
const AnswerList = () => {
  //using context.
  const {
    userAnswers,
    currentAnsState,
    activeQuestionIndex,
    quizIsComplete,
    selectAnswer,
    skipAnswer,
  } = useQuiz();

  //contant to know the selected answer
  const selectedAnswer = userAnswers[userAnswers.length - 1];
  //ref to store shuffled answers.
  const shuffledAnswers = useRef();

  // code to shuffle the answer option for a question.
  if (!shuffledAnswers.current) {
    shuffledAnswers.current = QUESTIONS[activeQuestionIndex].answers.toSorted(
      (a, b) => Math.random() - 0.5,
    );
  }

  return (
    <>
      <ul className={s["answers"]}>
        {shuffledAnswers.current.map((answer) => {
          {
            /* code to derive conditionally the css class after user select the answer. */
          }
          const isSelected = selectedAnswer === answer;
          let cssClasses = "";
          if (currentAnsState === "answered" && isSelected) {
            cssClasses = "selected";
          }

          if (
            (currentAnsState === "correct" || currentAnsState === "wrong") &&
            isSelected
          ) {
            cssClasses = currentAnsState;
          }

          return (
            <li key={answer} className={s["answer"]}>
              <button
                onClick={() => selectAnswer(answer)}
                type="button"
                className={s[cssClasses]}
                disabled={currentAnsState !== ""}
              >
                {answer}
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
};
export default AnswerList;
