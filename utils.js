export const games = [
  {
    coins: 1000,
    price: {
      "5_above": 1,
      "10_above": 2,
      "18_above": 5,
    },
  },
  {
    coins: 5000,
    price: {
      "5_above": 5,
      "10_above": 10,
      "18_above": 25,
    },
  },
  {
    coins: 10000,
    price: {
      "5_above": 10,
      "10_above": 20,
      "18_above": 50,
    },
  },
];

const getKey = (age) => {
  if (age >= 18) {
    return "18_above";
  }

  if (age >= 10) {
    return "10_above";
  }

  if (age >= 5) {
    return "5_above";
  }
};

export const getGames = (age) => {
  const key = getKey(age);

  return games.map((g) => {
    return {
      coins: g.coins,
      price: g.price[key],
    };
  });
};
