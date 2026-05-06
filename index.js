import express from "express";

import { getGames } from "./utils.js";

const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/get-age", (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.send({ age: Math.trunc(Math.random() * 100) });
});

app.post("/get-game-offers", (req, res) => {
  const { age } = req.body;

  const games = getGames(age);

  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
  });

  let index = 0;

  const intervalId = setInterval(() => {
    const game = games[index];

    res.write("data: " + JSON.stringify(game) + "\n\n");

    index++;

    if (index === games.length) {
      clearInterval(intervalId);

      res.write("data: [DONE]");
      res.end();
    }
  }, 1000);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
