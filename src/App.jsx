import Header from "./Components/Header/Header";
import Quiz from "./Components/Quiz/Quiz";
import { QuizProvider } from "./Context/QuizContext";
function App() {
  return (
    <>
      <QuizProvider>
        <Header />
        <main>
          <Quiz />
        </main>
      </QuizProvider>
    </>
  );
}

export default App;
