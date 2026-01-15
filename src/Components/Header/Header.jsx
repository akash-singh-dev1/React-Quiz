import s from "./Header.module.css";
import quizLogo from "../../assets/quiz-logo.png";
const Header = () => {
  return (
    <>
      <header className={s["Quiz-Header"]}>
        <img src={quizLogo} alt="an image which represent quiz" />
        <h1>ReactQuiz</h1>
      </header>
    </>
  );
};
export default Header;
