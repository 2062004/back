
 const router2 = require('express').Router()
let family = [
  { name: 'asia' , age: 21 , favSport: "Adventure" },
  { name: 'aseel' , age: 19 , favSport: "Action" },
  { name:  'iyad' , age: 13 , favSport: "Sport"}];

  
 router2.get("/family/:name", (req, res) => {
  const name = req.params.name
  const family = family.find(g => g.name === name);

  if (!game) {
    return res.status(404).json({ error: "    person not found    " });
  }
  res.json(family);
});
 
module.exports = router2