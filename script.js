const playerName = "";
const playerClass = "";
const playerBonus = "";
const playerLevel = 0;

const barbarian = {
  name: "barbarian",
  stats: {
    strength: 20,
    agility: 10,
    intellect: 5,
    luck: 10,
  },
  mainStats: {
    hp: 50,
    mana: 10,
    energy: 20,
  },
};
const rogue = {
  name: "rogue",
  stats: {
    strength: 10,
    agility: 15,
    intellect: 5,
    luck: 15,
  },
  mainStats: {
    hp: 25,
    mana: 10,
    energy: 30,
  },
};
const archer = {
  name: "archer",
  stats: {
    strength: 5,
    agility: 20,
    intellect: 10,
    luck: 10,
  },
  mainStats: {
    hp: 20,
    mana: 20,
    energy: 40,
  },
};
const wizzard = {
  name: "wizzard",
  stats: {
    strength: 10,
    agility: 5,
    intellect: 20,
    luck: 10,
  },
  mainStats: {
    hp: 25,
    mana: 40,
    energy: 20,
  },
};

const classList = [barbarian, rogue, archer, wizzard];

const player = [
  { name: playerName, class: playerClass },
  { level: playerLevel },
  {
    equipment: {
      mainHand: "",
      offHand: "",
      body: "",
      head: "",
      legs: "",
      shoes: "",
    },
  },
  {
    inventory: {
      money: "",
      food: "",
      scrolls: "",
      potions: "",
    },
  },
  {
    stats: {
      strength: 0,
      agility: 0,
      intellect: 0,
      luck: 0,
    },
  },
  {
    mainStats: {
      hp: 0,
      mana: 0,
      energy: 0,
    },
  },
];

player[0].name = "Lukatami";
player[0].class = barbarian.name;

console.log(player);
