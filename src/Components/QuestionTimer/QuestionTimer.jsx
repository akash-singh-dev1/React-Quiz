import { useState } from "react";
import s from "./QuestionTimer.module.css";
import { useEffect } from "react";
const QuestionTimer = ({ timeout, onTimeout }) => {
  //state for progress bar.
  const [remainingTime, setRemainingTime] = useState(timeout);
  //interval for progress bar only run on mount.
  useEffect(() => {
    console.log(" new interval started");
    const intervalId = setInterval(() => {
      setRemainingTime((prevProgress) => prevProgress - 5);
    }, 5);
    return () => {
      clearInterval(intervalId);
    };
  }, []);

  //Effect to move question forward if not answer.
  useEffect(() => {
    console.log("new timeout started");
    const timeoutId = setTimeout(onTimeout, timeout);
    return () => {
      clearTimeout(timeoutId);
    };
  }, [timeout, onTimeout]); //setRemainingTime is a stable function so it is not in dependency.

  return (
    <progress
      max={timeout}
      value={remainingTime}
      className={s["question-time"]}
    ></progress>
  );
};
export default QuestionTimer;
