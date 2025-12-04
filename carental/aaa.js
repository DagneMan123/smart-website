function rollDice() {
  // Get the number of dice from the input
  const numofDice = document.getElementById("numofDice").value;
  const diceResult = document.getElementById("diceResult");
  const diceImages = document.getElementById("diceImages");

  // Clear previous results
  diceResult.textContent = "";
  diceImages.innerHTML = "";

  // Arrays to store dice values and images
  const values = [];
  const images = [];

  // Roll the dice
  for (let i = 0; i < numofDice; i++) {
      const value = Math.floor(Math.random() * 6) + 1; // Random number between 1 and 6
      values.push(value);
      images.push(`<img src="images/${value}.png" alt="Dice ${value}">`);
  }

  // Display the results
  diceResult.textContent = `Dice: ${values.join(", ")}`;
  diceImages.innerHTML = images.join("");
}