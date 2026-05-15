const sword = {
  name: "Iron Sword",
  damage: 45,
  durability: 100,
  isEquipped: true,
  slot: "weapon",
};

const magicSword = {
  name: "Arcane Blade",
  damage: 60,
  durability: 80,
  isEquipped: false,
  slot: "weapon",
  spellPower: 30,
  mana: 120,
};

function describeItem(item: any): any {
  console.log(`${item.name} does ${item.damage} damage`);
  if ("spellPower" in item) {
    console.log(`It also has ${item.spellPower} spell power`);
  }
}

describeItem(sword);
describeItem(magicSword);

// describeItem("just a string");
// describeItem({ dmg: 45 });
// describeItem();
