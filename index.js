const exprss = require('express')
const app = exprss()
const port = 3001

const userMiddleware = require('./midleware/usermidleware')
const router = require('./routeruser/home')


app.listen(port , ()=>{ ` router is running on port ${port}`})


// app.use ('/' ,)
app.use ('/userMiddleware' , userMiddleware)

app.use("/home" , router)


