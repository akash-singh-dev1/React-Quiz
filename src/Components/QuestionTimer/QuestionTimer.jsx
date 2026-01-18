import { useState, useEffect } from "react";
import s from "./QuestionTimer.module.css";
import { useQuiz } from "../../Context/QuizContext";

const QuestionTimer = ({ timeout }) => {
  //using context.
  const { skipAnswer, currentAnsState } = useQuiz();
  //state for progress bar.
  const [remainingTime, setRemainingTime] = useState(timeout);

  //interval for progress bar.
  useEffect(() => {
    // console.log(" new interval started");
    if (currentAnsState !== "") return;
    const intervalId = setInterval(() => {
      setRemainingTime((prevProgress) => prevProgress - 5);
    }, 5);
    return () => {
      clearInterval(intervalId);
    };
  }, []);

  //Effect to move question forward if not answer it change the userAnswer array entry to null.
  useEffect(() => {
    // console.log("new timeout started");
    if (currentAnsState !== "") return;

    const timeoutId = setTimeout(skipAnswer, timeout);
    return () => {
      clearTimeout(timeoutId);
    };
  }, [timeout, skipAnswer, currentAnsState]); //setRemainingTime is a stable function so it is not in dependency.

  return (
    <progress
      max={timeout}
      value={remainingTime}
      className={s["question-time"]}
    ></progress>
  );
};
export default QuestionTimer;
