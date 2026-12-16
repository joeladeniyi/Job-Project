const express = require('express')
const app = express()
const router = express.Router()
const {getallbooks, getsinglebook,createbook, updatebook,deletebook} = require('../controllers/book-controllers')

router.get('/get',  getallbooks)
router.get('/:id', getsinglebook )
router.post('/add',  createbook)
router.put('/update/:id',  updatebook)
router.delete('/delete/:id', deletebook)
 
module.exports = router