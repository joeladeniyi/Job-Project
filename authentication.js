require('dotenv').config()
const express = require('express')
app = express()
const connecttodb = require('./authentication/database/db')
const authroute = require('./authentication/routes/auth')
app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use('/api/auth', authroute)
 connecttodb()
app.listen(3000, () => {
  console.log('Authentication app running')
})

app.get('/', (req, res) =>{
  res.send('welcome to auth homepage')
})