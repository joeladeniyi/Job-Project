const mongoose = require('mongoose')

const Userschema = new mongoose.Schema({
username : {
    type : String,
    required : true,
    unique : true,
    trim : true,
    
},
email : {
    type : String,
    required : true,
    trim : true,
     unique : true,
     lowercase : true
}, 
password: {
    type : String,
    required : [true, 'password is required'],
    
},

role :{
    type : String,
    enum : ['user', 'admin'],
    default : 'user'
},


}, {timestamps :true})
module.exports = mongoose.model("User", Userschema)