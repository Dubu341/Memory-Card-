import GetCard from "./cards.js";

function shuffle(array) {
  const temp = [...array];
  for (let i = temp.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [temp[i], temp[j]] = [temp[j], temp[i]];
  }
  return temp;
}
const cardId = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const shuffleCardId = shuffle(cardId);
console.log(shuffleCardId);
const apiResponses = await Promise.all(shuffleCardId.map((id) => GetCard(id)));
// console.log(ApiResponse[0].digiId); it works!!
console.log(apiResponses[0]);
export default apiResponses;
