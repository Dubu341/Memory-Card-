async function GetCard(id) {
  try {
    const response = await fetch(`https://digi-api.com/api/v1/digimon/${id}`);
    if (!response.ok) {
      console.log(`Request failed: ${response.status}`);
      return null;
    }
    const data = await response.json();
    const digiId = data.id;
    const name = data.name;
    const image = data.images[0].href;

    return { digiId, name, image };
  } catch (error) {
    console.error(error);
  }
}

export default GetCard;
