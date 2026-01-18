import { useQuiz } from "../../Context/QuizContext";
import s from "./Summary.module.css";
import quizCompleteImg from "../../assets/quiz-complete.png";
import QUESTIONS from "../../Utils/questions.js";

const Summary = ({ onRestart }) => {
  //quizIsComplete is a boolean.
  const { quizIsComplete, userAnswers } = useQuiz();
  //calculate the share of correct skipped,wrong answer.
  const skippedAnswer = userAnswers.filter((answer) => answer === null);
  const correctAnswer = userAnswers.filter(
    (answer, index) => answer === QUESTIONS[index].answers[0],
  );
  const skippedAnswerShare = Math.round(
    (skippedAnswer.length / userAnswers.length) * 100,
  );
  const correctAnswerShare = Math.round(
    (correctAnswer.length / userAnswers.length) * 100,
  );
  const wrongAnswerShare = 100 - skippedAnswerShare - correctAnswerShare;

  if (quizIsComplete) {
    return (
      <>
        <div className={s["summary"]}>
          <button type="button" onClick={onRestart}>
            restart
          </button>
          <img
            src={quizCompleteImg}
            alt="an image which Illustrate Quiz it complete"
          />
          <h2>Quiz Completed!</h2>
          <div className={s["summary-stats"]}>
            <div className={s["userAnswerShare"]}>
              <p>
                <span className={s["number"]}>{skippedAnswerShare}%</span>
                <span className={s["text"]}>skipped</span>
              </p>
              <p>
                <span className={s["number"]}>{correctAnswerShare}%</span>
                <span className={s["text"]}>answered correctly</span>
              </p>
              <p>
                <span className={s["number"]}>{wrongAnswerShare}%</span>
                <span className={s["text"]}>answered incorrectly</span>
              </p>
            </div>

            <ol>
              {userAnswers.map((answer, index) => {
                let cssClass = s["user-answer"]; // Start with the base hashed class

                if (answer === null) {
                  cssClass += ` ${s["skipped"]}`; // Add a space and the hashed 'skipped' class
                } else if (answer === QUESTIONS[index].answers[0]) {
                  cssClass += ` ${s["correct"]}`;
                } else {
                  cssClass += ` ${s["wrong"]}`;
                }
                return (
                  <li key={QUESTIONS[index].id}>
                    <h3>{index + 1}</h3>
                    <p className={s["question"]}>{QUESTIONS[index].text}</p>
                    <p className={cssClass}>{answer ?? "skipped"}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </>
    );
  }
};
export default Summary;
