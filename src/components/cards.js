async function getCard(id) {
  try {
    const response = await fetch(`https://digi-api.com/api/v1/digimon/${id}`);
    if (!response.ok) {
      console.log(`Request failed: ${response.status}`);
      return;
    }
    const data = await response.json();
    const name = data.name;
    const image = data.images[0].href;
    console.log(name, image);
  } catch (error) {
    console.error(error);
  }
}
