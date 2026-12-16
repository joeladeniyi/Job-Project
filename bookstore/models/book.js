const mongoose = require('mongoose')

const Bookschema = new mongoose.Schema({
title : {
    type : String,
    required : [true, 'book title is required'],
    trim : true,
    maxLength : [100, 'book title cannot be mmore than 100 characters']
},
author : {
    type : String,
    required : [true, 'book author is required'],
    trim : true,
    maxLength : [100, 'book title cannot be mmore than 100 characters']
}, 
year: {
    type : Number,
    required : [true, 'book year is required'],
    // min: [1000, 'book year cannot be less than 1000'],
    // max : [new Date().getFullYear, 'book year cannot be mmore current year']
},
createdAT : {
    type : Date,
    default : Date.now
}

})
module.exports = mongoose.model("Book", Bookschema)