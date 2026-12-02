import GetCard from "./components/cards";
import shuffle from "./components/shuffleCard";

import { useEffect, useState } from "react";
const cardsId = [1, 183, 434, 421, 636, 331, 341, 98, 176, 34];

function App() {
  const [fetchedCards, setFetchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [cardClicked, setCardClicked] = useState(new Set());
  const [bestScore, setBestScore] = useState(0);
  const [showGameOver, setGameOver] = useState(false);
  function nextTurn(id) {
    //TODO: do something when it reaches 10
    if (cardClicked.has(id)) {
      setScore(0);
      setCardClicked(new Set());
      setGameOver(false);
    } else {
      const newScore = score + 1;
      setScore(newScore);
      if (newScore > bestScore) setBestScore(newScore);
      if (newScore === 10) setGameOver(true);
      setCardClicked((prev) => new Set(prev).add(id));
    }
    shuffleCards();
  }

  function shuffleCards() {
    setFetchedCards(shuffle(fetchedCards));
  }

  useEffect(() => {
    async function fetchCards() {
      setFetchedCards(await Promise.all(cardsId.map((id) => GetCard(id))));
    }
    fetchCards();
  }, []);

  //TODO : fix crashing on null response
  return (
    <>
      <h1>Memory Game</h1>
      <div className="board">
        <p>
          Get points by clicking on an image but don't click on any more than
          once!
        </p>{" "}
        <p>
          {showGameOver
            ? "My bad haven't wrote logic for this part i'll come back to it some day I promise"
            : ""}
        </p>
        <div>
          <p>Score: {score}</p>
          <p>Best score: {bestScore}</p>{" "}
        </div>
      </div>
      <div className="cardLayout">
        {fetchedCards.map((apiResponse) => (
          <div
            className="card"
            key={apiResponse.digiId}
            onClick={() => nextTurn(apiResponse.digiId)}
          >
            <img src={apiResponse.image} alt={apiResponse.name} />
            <p>{apiResponse.name}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
