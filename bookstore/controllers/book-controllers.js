const Book = require('../models/book')
const express = require('express')
const app = express()

const getallbooks = async (req, res) =>{

   try {
      const allbooks = await Book.find({})
      if(allbooks.length > 1){
         res.status(200).json({
            sucess: true,
            msg : 'books fetched successfully',
            data: allbooks
         })
      }else{
         res.status(404).json({
            sucess : false,
            msg : 'No book found in collection'
         })
      }
   } catch (error) {
      console.log(error)
      res.status(500).json({
         success: false,
         msg : 'Something went wwrong!'
      })
   }
      
}

const getsinglebook = async (req, res) =>{
   try {
       const bookid = req.params.bookid
   const getbookbyid = await Book.findById(bookid)
   if(!getbookbyid){
      res.status(404).json({
         success : false,
         msg : 'No book with the id'
      })
   }else{
      res.status(200).json({
         success: true,
         data : getbookbyid
      })
   }
   } catch (error) {
      console.log(error)
      res.status(500).json({
         success: false,
         msg : 'Something went wwrong!'
      })
   }
  
}

const createbook = async (req, res) =>{
 try {
    console.log('route hited')
    const bookformdata = req.body
    const newbook = await Book.create(bookformdata)
    if(bookformdata){
        res.status(201).json({sucess : true, 
            msg : 'book created succesfully', 
            data : bookformdata})
    }
 } catch (error) {
    console.log(error)
      res.status(500).json({
         success: false,
         msg : 'Something went wwrong!'
      })
 }
}

const updatebook = async (req, res) =>{
   try {
      const bookid = req.params.bookid
    const newbookdata = req.body
   const updatedbook = await Book.findByIdAndUpdate(bookid, newbookdata,
      {new : true}
   )
   if(!updatedbook){
      res.status(404).json({
         success : false,
         msg : 'No book with the id'
      })
   }else{
      res.status(200).json({
         success: true,
          msg : 'book updated successfully',
         data : updatedbook
      })
   }
   } catch (error) {
      console.log(error)
      res.status(500).json({
         success: false,
         msg : 'Something went wwrong!'
      })
   }
   
}

const deletebook = async (req, res) =>{
   try {
      const bookid = req.params.bookid
   const deletedbook = await Book.findByIdAndDelete(bookid)
   if(!deletedbook){
      res.status(404).json({
         success : false,
         msg : 'No book with the id'
      })
   }else{
      res.status(200).json({
         success: true,
         msg : 'book deleted successfully',
         data : deletedbook
      })
   }
   } catch (error) {
      console.log(error)
      res.status(500).json({
         success: false,
         msg : 'Something went wwrong!'
      })
   }
    
}

module.exports = {getallbooks, getsinglebook,createbook, updatebook,deletebook}