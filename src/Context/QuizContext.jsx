import { createContext, useContext, useReducer, useCallback } from "react";
import QUESTIONS from "../Utils/questions";

const QuizContext = createContext(null);

//initial state for the context provider state variable.
const initialState = {
  userAnswers: [],
  currentAnsState: "",
};

//reducer function for the context provider .
function quizReducer(state, action) {
  switch (action.type) {
    case "ANSWERED":
      return {
        ...state,
        userAnswers: [...state.userAnswers, action.answer],
        currentAnsState: "answered",
      };

    case "CORRECT":
      return { ...state, currentAnsState: "correct" };

    case "WRONG":
      return { ...state, currentAnsState: "wrong" };

    case "NEXT":
      return { ...state, currentAnsState: "" };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

export function QuizProvider({ children }) {
  const [userAnswerState, dispatch] = useReducer(quizReducer, initialState);

  //const to know the current active question index length-1 if the user has answered the question.
  const activeQuestionIndex =
    userAnswerState.currentAnsState === ""
      ? userAnswerState.userAnswers.length
      : userAnswerState.userAnswers.length - 1;

  //constant to know if the user QUESTIONS are finished or not.
  const quizIsComplete = activeQuestionIndex === QUESTIONS.length;

  //function to store the user answer when it click an option.
  const selectAnswer = useCallback(
    (answer) => {
      dispatch({ type: "ANSWERED", answer });

      //timer to be executed after a second to know if the choosen answer is correct or not so we can style them respectively.
      setTimeout(() => {
        if (answer === QUESTIONS[activeQuestionIndex].answers[0]) {
          dispatch({ type: "CORRECT" });
        } else {
          dispatch({ type: "WRONG" });
        }

        //timeout to reset the currentAnsState to empty string "" so that it can used for next question.
        setTimeout(() => {
          dispatch({ type: "NEXT" });
        }, 2000);
      }, 1000);
    },
    [activeQuestionIndex],
  );

  //function which get automatically called when an user doesn't answer the question within timelimit.
  const skipAnswer = useCallback(() => {
    selectAnswer(null);
  }, [selectAnswer]);

  //function to reset the quiz.
  const resetQuiz = useCallback(() => {
    dispatch({ type: "RESET" });
  }, []);

  return (
    <QuizContext.Provider
      value={{
        ...userAnswerState,
        activeQuestionIndex,
        quizIsComplete,
        selectAnswer,
        skipAnswer,
        resetQuiz,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

//custom hook for context
export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) {
    throw new Error("useQuiz must be used inside QuizProvider");
  }
  return ctx;
}
