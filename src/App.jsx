import GetCard from "./components/cards";
import shuffle from "./components/shuffleCard";

import { useEffect, useState } from "react";
const cardsId = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function App() {
  const [fetchedCards, setFechedCards] = useState([]);

  function shuffleCards() {
    setFechedCards(shuffle(fetchedCards));
  }

  useEffect(() => {
    async function fetchCards() {
      setFechedCards(await Promise.all(cardsId.map((id) => GetCard(id))));
    }
    fetchCards();
  }, []);

  return fetchedCards.map((apiResponse) => (
    <div key={apiResponse.digiId} onClick={shuffleCards}>
      <img src={apiResponse.image} alt={apiResponse.name} />
      <p>{apiResponse.name}</p>
    </div>
  ));
}

export default App;
