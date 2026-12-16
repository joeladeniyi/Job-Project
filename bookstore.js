
const express  = require('express')
require('dotenv').config()
const app = express()
const connecttodb = require('./bookstore/database/db')
const bookRoutes = require ('./bookstore/routes/book-routes.js')

 connecttodb()

app.use(express.json())
 app.use(express.urlencoded({extended:true}))
 app.use('/api/books', bookRoutes)
 
const PORT = process.env.PORT || 5000
app.listen(PORT, ()=>{
console.log(`App listening on port ${PORT} `)
})
app.get('/testing', (req,res) =>{ 
  res.send('Welcome to Testing Page')
})
   