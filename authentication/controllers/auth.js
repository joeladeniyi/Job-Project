const User = require('../models/user')
const bcrypt = require('bcrypt')
const register = async (req,res)=>{
try {
    const {username, email,password,role}= req.body
    //check for existing user
     const checkexistinguser = await User.findOne({$or : [{username}, {email}]})
    if(checkexistinguser){
       return res.status(404).json({
            success:false,
            msg : 'user already exist'
        })
    }
    //hash password
    const salt = await bcrypt.genSalt(10)
    const hashedpassword = await bcrypt.hash(password, salt)
    // create user
    const newuser = await User.create({
        username,
        email,
        password : hashedpassword,
        role : role || 'user'
    })
    if(newuser){
        res.status(201).json({ 
            success: true,
            msg : "new user created",
            data : newuser
        })
    }else{
        res.status(400).json({
            success: false,
            msg : "Unable to create User",
        
        })
    }
    //  res.send('register page')
} catch (error) {
   console.log(error)
   res.status(404).json({
    success: false,
    msg : "unable to register"
   }) 
}
}

const login = async (req,res)=>{
try {
  const {username, password} = req.body
  //check if user exist
  const user = await User.findOne({username})
     if(!user){
        res.status(400).json({
            success :false,
            msg : 'user does not exist'
        })
     }
     const ismatchedpassword = await bcrypt.compare(password, user.password)
     if(!ismatchedpassword){
        res.status(400).json({
            success :false,
            msg : 'invalid password'
        })
        
     }
} catch (error) {
   console.log(error)
   res.status(404).json({
    success: false,
    msg : "unable to login"
   }) 
}
}

module.exports = {register, login}