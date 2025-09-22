
function userMiddleware(req, res, next) {
  const username = req.headers["username"];
  const password = req.headers["password"];

  if (username === "admin" && password === "1234") {
    next(); 
  } else {
    res.status(401).json({ error: "     Invalid username or password     " });
  }
}
module.exports = userMiddleware
