 
 const router = require('express').Router()
let games = [
  { id: 1, title: "Football", genre: "Sports", rating: 8.5 },
  { id: 2, title: "Call of Duty", genre: "Action", rating: 9.0 },
  { id: 3, title: "Minecraft", genre: "Adventure", rating: 9.5 }];

  
 router.get("/games/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const game = games.find(g => g.id === id);

  if (!game) {
    return res.status(404).json({ error: "Game not found" });
  }
  res.json(game);
});



router.get('/games' , (req,res)=>{ 

  res.json(games)
})



router.post("/games", (req, res) => {
  const { title, genre, rating } = req.body;

  if (!title || !genre || !rating) {
    return res.status(400).json({ error: "Missing fields" });
  }

  const newGame = {
    id: games.length ? games[games.length - 1].id + 1 : 1,
    title,
    genre,
    rating
  };

  games.push(newGame);
  res.status(201).json(newGame);
});




 
module.exports = router