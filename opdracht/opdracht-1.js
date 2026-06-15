let player = {
  name: "Bob",
  hp: 50,
  statusEffect: null,
  isAlive: true,
  inventory: ["sword", "shield", "potion"],
  position: [12, 7],
  rank: "gold",
  attack: () => console.log("Attack!"),
  takeDamage: function (amount) {
    this.hp -= amount;
    console.log(`Took ${amount} damage!`);
  },
};

// console.log(`Player name is ${player.name}`);
// player.name = 1;
// console.log(`Player name is now ${player.name}`);

// player.health = 999;
// console.log(`Player has ${player.hp} HP`);
// console.log(`Player has ${player.health} Health`);

// player.takeDamage("fire");
// console.log(`Player has ${player.hp} HP`);

// console.log(
//   `Player inventory is ${player.inventory.map((i) => i.toUpperCase()).join("\n")}`,
// );
// player.inventory = "sword";
// console.log(
//   `Player inventory now is ${player.inventory.map((i) => i.toUpperCase()).join("\n")}`,
// );

// console.log(`${player.isAlive ? "Player is alive" : "Player is dead"}`);
// player.isAlive = "no";
// console.log(`${player.isAlive ? "Player is alive" : "Player is dead"}`);

// console.log(player.level); 

