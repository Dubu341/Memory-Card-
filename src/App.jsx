import GetCard from "./components/cards";
import shuffle from "./components/shuffleCard";

import { useEffect, useState } from "react";
const cardsId = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function App() {
  const [fetchedCards, setFetchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [cardClicked, setCardClicked] = useState(new Set());
  const [bestScore, setBestScore] = useState(0);

  function nextTurn(id) {
    if (cardClicked.has(id)) {
      setScore(0);
      setCardClicked(new Set());
    } else {
      const newScore = score + 1;
      setScore(newScore);
      if (newScore >= bestScore) setBestScore(newScore);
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
      <p>Score: {score}</p>
      <p>Best score: {bestScore}</p>
      <div className="cardLayout">
        {fetchedCards.map((apiResponse) => (
          <div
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
