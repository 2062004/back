const exprss = require('express')
const app = exprss()
const port = 3001

const userMiddleware = require('./midleware/usermidleware')
const router2 = require('./routeruser/home2')


app.listen(port , ()=>{ ` router is running on port ${port}`})


// app.use ('/' ,)
app.use ('/userMiddleware' , userMiddleware)

app.use( router2)
