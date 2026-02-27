// Part 1
async function getData() {
  const url = "https://dogapi.dog/api/v2/breeds";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result);
  }

    catch (error) {
    console.error(error.message);
  }
}


// Part 3
async function getBreedDetails(breedId) {
  const url = `https://dogapi.dog/api/v2/breeds/${breedId}`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Breed not found (Status: ${response.status})`);
    }
    const result = await response.json();   
    // The specific breed object is located at result.data
    const breed = result.data;
    displayBreedInfo(breed);
  } catch (error) {
    console.error("Error fetching breed details:", error);
  }
}
function displayBreedInfo(breed) {
  // Extracting the name and description from the API structure
  const { name, description } = breed.attributes;
  
  console.log("--- Breed Details ---");
  console.log("Name:", name);
  console.log("Description:", description);
}


// Part 5
async function getFacts() {
  const url = "https://dogapi.dog/api/v2/facts";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result.data);
  }

    catch (error) {
    console.error(error.message);
  }
}

async function getGroups() {
  const url = "https://dogapi.dog/api/v2/groups";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result.data);
  }

    catch (error) {
    console.error(error.message);
  }
}
console.log(getGroups())