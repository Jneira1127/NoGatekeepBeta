import "./App.css";
import react, { useState } from "react";
import Explanation from "./Components/Explanation";
import Quotes from "./Components/Quotes";
import ButtonAndAuthor from "./Components/ButtonAndAuthor";
import style from "./Components/StyleContainer.module.css";
import inspire from "./Components/QuotesNExpalin";

function App() {
  //states
  const [index, setIndex] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  //variables
  const generateNewQuote = () => {
    if (!hasStarted) {
      setHasStarted(true);
    }
    const newIndex = Math.floor(Math.random() * inspire.length);

    /*I am going to be drilling down this variable so that way I don't need to set a random variable in different components and only do it in one.
    After I select a random index, I am going to use context to send it back to the app.js file and put the state variable in ButtonAndAuthor.js and
    Explanation.js so they know which index to access*/
    setIndex(newIndex);
  };

  //quote variables
  const currentQuote = inspire[index].quote;
  const currentExplanation = inspire[index].explain;
  const currentAuthor = inspire[index].author;

  //starting to hide the button on the first click
  const containerClassName = `quoteContainer ${
    hasStarted ? "active" : "initial"
  }`;

  return (
    <div className="App">
      <header className="App-header">
        <div className={containerClassName}>
          <Quotes quote={currentQuote}></Quotes>
          <ButtonAndAuthor
            author={currentAuthor}
            generateNewQuote={generateNewQuote}
          ></ButtonAndAuthor>
          <Explanation explain={currentExplanation}></Explanation>
        </div>
      </header>
    </div>
  );
}

export default App;
