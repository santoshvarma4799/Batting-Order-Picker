document.addEventListener("DOMContentLoaded", function () {
  // ✅ 1. Declare players and all DOM elements at the top
  let players = JSON.parse(localStorage.getItem("cricketPlayers")) || [];

  const addPlayerBtn = document.getElementById("addPlayer");
  const generateBtn = document.getElementById("generate");
  const resetBtn = document.getElementById("resetData");  // ← Added here
  const orderDiv = document.getElementById("order");
  const playerCountSpan = document.getElementById("playerCount");

  // ✅ 2. Update player count
  function updatePlayerCount() {
    playerCountSpan.textContent = players.length;
  }

  // ✅ 3. Save players
  function savePlayers() {
    localStorage.setItem("cricketPlayers", JSON.stringify(players));
  }

  // ✅ 4. Add Player
  addPlayerBtn.addEventListener("click", function () {
    let name = prompt("Enter player name (or leave empty to stop):");

    if (name === null) return; // Cancelled

    name = name.trim();

    if (name === "") {
      if (players.length > 0) {
        const confirm = confirmIfDone();
        if (confirm) return;
      } else {
        alert("No name entered and no players added yet.");
      }
      return;
    }

    if (players.includes(name)) {
      alert(`${name} is already added!`);
    } else {
      players.push(name);
      savePlayers();
      updatePlayerCount();
      alert(`${name} added! 🎉`);
    }
  });

  // ✅ 5. Confirm if done
  function confirmIfDone() {
    return window.confirm(
      "Name is empty. Do you want to stop adding and generate order now?\n\n" +
      "Tap 'OK' to stop adding. Tap 'Cancel' to continue."
    );
  }

  // ✅ 6. Generate Batting Order
  generateBtn.addEventListener("click", function () {
    if (players.length === 0) {
      alert("No players added yet! Tap '+' to add players.");
      return;
    }

    const shuffled = shuffleArray([...players]);
    displayOrder(shuffled);
    localStorage.setItem("cricketOrder", JSON.stringify(shuffled));
    orderDiv.scrollIntoView({ behavior: "smooth" });
  });

  // ✅ 7. Reset All Data — MOVED INSIDE DOMContentLoaded
  resetBtn.addEventListener("click", function () {
    const confirm = window.confirm(
      "Are you sure you want to delete all players and batting order history?"
    );
    if (confirm) {
      localStorage.removeItem("cricketPlayers");
      localStorage.removeItem("cricketOrder");

      // ✅ Reset in-memory array
      players = [];

      // ✅ Update UI
      updatePlayerCount();
      orderDiv.classList.remove("show");
      orderDiv.innerHTML = "";

      alert("✅ All data reset! Start fresh.");
    }
  });

  // ✅ 8. Display Order
  function displayOrder(playerList) {
    orderDiv.innerHTML = `
      <h2>🎯 Batting Order</h2>
      <ol>
        ${playerList.map((name, index) => `
          <li> ${name}</li>
        `).join("")}
      </ol>
      <p style="margin-top: 1rem; font-size: 0.9rem; color: #7f8c8d;">
        Share phone to show order. Tap to reshuffle anytime!
      </p>
    `;
    setTimeout(() => orderDiv.classList.add("show"), 10);
  }

  // ✅ 9. Shuffle Function
  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  // ✅ 10. Restore last batting order
  const lastOrder = localStorage.getItem("cricketOrder");
  if (lastOrder && players.length > 0) {
    try {
      const parsed = JSON.parse(lastOrder);
      displayOrder(parsed);
      setTimeout(() => orderDiv.classList.add("show"), 100);
    } catch (e) {
      console.warn("Failed to load last order:", e);
    }
  }

  // ✅ 11. Initial UI update
  updatePlayerCount();
});