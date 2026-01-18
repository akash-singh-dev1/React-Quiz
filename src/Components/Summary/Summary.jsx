import { useQuiz } from "../../Context/QuizContext";
import s from "./Summary.module.css";
import quizCompleteImg from "../../assets/quiz-complete.png";

const Summary = () => {
  //quizIsComplete is a boolean.
  const { quizIsComplete } = useQuiz();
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
};
export default Summary;
